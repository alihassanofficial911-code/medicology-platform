'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, DeviceSession } from '@/lib/types';

interface LoginResult {
  success: boolean;
  error?: string;
  deviceLimitExceeded?: boolean;
  requiresReplacement?: boolean;
  switchLimitExceeded?: boolean;
  requiresTotp?: boolean;
  currentActiveDevice?: DeviceSession;
  activeDevices?: DeviceSession[];
  message?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  rateLimitState: { isBlocked: boolean; remainingSeconds: number };
  login: (email: string, password: string, overrideDevice?: boolean, totpCode?: string) => Promise<LoginResult>;
  loginAsGuest: () => void;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  revokeDevice: (deviceId: string) => Promise<void>;
  currentDeviceId: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to get or generate persistent device identifier
function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') return 'server_device';
  try {
    let id = localStorage.getItem('med_device_id');
    if (!id) {
      id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('med_device_id', id);
    }
    return id;
  } catch {
    return 'temp_device_' + Date.now();
  }
}

// Helper to detect device name & OS
function detectDeviceName(): string {
  if (typeof window === 'undefined') return 'Unknown Device';
  const ua = navigator.userAgent;
  let os = 'Unknown OS';
  if (/Windows/i.test(ua)) os = 'Windows PC';
  else if (/Macintosh|Mac OS/i.test(ua)) os = 'Mac';
  else if (/iPhone/i.test(ua)) os = 'iPhone';
  else if (/iPad/i.test(ua)) os = 'iPad';
  else if (/Android/i.test(ua)) os = 'Android Mobile';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Chrome|CriOS/i.test(ua) && !/Edg/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Firefox/i.test(ua)) browser = 'Firefox';
  else if (/Edg/i.test(ua)) browser = 'Edge';

  return `${os} (${browser})`;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mounted, setMounted] = useState(false);
  const [currentDeviceId, setCurrentDeviceId] = useState<string>('');
  const [rateLimitState, setRateLimitState] = useState<{ isBlocked: boolean; remainingSeconds: number }>({
    isBlocked: false,
    remainingSeconds: 0,
  });

  // Revalidate session from server API on mount
  useEffect(() => {
    const id = getOrCreateDeviceId();
    setCurrentDeviceId(id);

    const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;

    fetch('/api/auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        } else {
          // Check local cached profile fallback
          try {
            const cached = localStorage.getItem('user');
            if (cached) setUser(JSON.parse(cached));
          } catch {}
        }
      })
      .catch(() => {
        try {
          const cached = localStorage.getItem('user');
          if (cached) setUser(JSON.parse(cached));
        } catch {}
      })
      .finally(() => {
        setMounted(true);
      });
  }, []);

  // Persist user cache
  useEffect(() => {
    if (!mounted) return;
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('med_token');
    }
  }, [user, mounted]);

  // Rate limit countdown timer
  useEffect(() => {
    if (!rateLimitState.isBlocked || rateLimitState.remainingSeconds <= 0) return;
    const timer = setInterval(() => {
      setRateLimitState((prev) => {
        if (prev.remainingSeconds <= 1) {
          return { isBlocked: false, remainingSeconds: 0 };
        }
        return { isBlocked: true, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [rateLimitState]);

  // Real Server-Side Login
  const login = useCallback(
    async (email: string, password: string, overrideDevice = false, totpCode?: string): Promise<LoginResult> => {
      const devId = getOrCreateDeviceId();
      const devName = detectDeviceName();

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            password,
            deviceId: devId,
            deviceName: devName,
            overrideDevice,
            totpCode,
          }),
        });

        const data = await res.json();

        // 0. TOTP 2FA Verification Needed
        if (data.requiresTotp) {
          return {
            success: false,
            requiresTotp: true,
            error: data.error,
            message: data.message || 'رمز التحقق الثنائي (TOTP) مطلوب للمسؤول.',
          };
        }

        // 1. Rate Limit 429
        if (res.status === 429) {
          const seconds = data.retryAfterSeconds || 900;
          setRateLimitState({ isBlocked: true, remainingSeconds: seconds });
          return {
            success: false,
            error: `rate_limited:${seconds}`,
          };
        }

        // 2. Single Device Replacement Confirmation Needed (409)
        if (res.status === 409 || data.requiresDeviceReplacement) {
          return {
            success: false,
            requiresReplacement: true,
            currentActiveDevice: data.currentActiveDevice,
            activeDevices: data.activeDevices || [],
            message: data.message,
            error: 'device_replacement_required',
          };
        }

        // 3. Switch Limit Exceeded (403)
        if (data.switchLimitExceeded) {
          return {
            success: false,
            switchLimitExceeded: true,
            error: data.error || 'تجاوزت الحد المسموح لتبديل الأجهزة هذا الشهر (3 مرات خلال 30 يوماً). تواصل مع الدعم الفني لإعادة التعيين.',
          };
        }

        // 4. Device Limit Exceeded (Legacy 403)
        if (res.status === 403 && data.error === 'device_limit_exceeded') {
          return {
            success: false,
            deviceLimitExceeded: true,
            activeDevices: data.activeDevices || [],
            error: 'device_limit_exceeded',
          };
        }

        // 5. Other auth error
        if (!res.ok || !data.success) {
          return {
            success: false,
            error: data.error || 'invalid_credentials',
          };
        }

        // 4. Successful server authentication
        setRateLimitState({ isBlocked: false, remainingSeconds: 0 });
        if (data.token) {
          localStorage.setItem('med_token', data.token);
        }

        setUser(data.user);
        return { success: true };
      } catch (err) {
        return {
          success: false,
          error: 'فشل الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.',
        };
      }
    },
    []
  );

  const loginAsGuest = useCallback(() => {
    const devId = getOrCreateDeviceId();
    const guestUser: UserProfile = {
      id: 'guest_' + Date.now().toString(36),
      name: 'طالب زائر (تجربة مجانية)',
      email: 'guest@medbank.eg',
      role: 'student',
      yearLevel: 1,
      university: 'كلية الطب البشري',
      createdAt: new Date().toISOString(),
      lastLoginDate: new Date().toISOString(),
      streak: 0,
      activeDevices: [
        {
          deviceId: devId,
          deviceName: detectDeviceName(),
          lastActive: new Date().toISOString(),
          isCurrent: true,
        },
      ],
    };
    setUser(guestUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    localStorage.removeItem('med_token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const revokeDevice = useCallback(
    async (deviceIdToRevoke: string) => {
      if (!user) return;
      try {
        const res = await fetch('/api/auth/revoke-device', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, deviceId: deviceIdToRevoke }),
        });
        const data = await res.json();
        if (data.success && data.activeDevices) {
          setUser((prev) => (prev ? { ...prev, activeDevices: data.activeDevices } : null));
        }
      } catch {}
    },
    [user]
  );

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...data };
      // Also sync to server in background
      const token = localStorage.getItem('med_token');
      fetch('/api/stats/progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify(data),
      }).catch(() => {});
      return updated;
    });
  }, []);

  const isAdmin = Boolean(user?.role === 'admin' || user?.isAdmin);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isAdmin,
        rateLimitState,
        login,
        loginAsGuest,
        logout,
        updateProfile,
        revokeDevice,
        currentDeviceId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
