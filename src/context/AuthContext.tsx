'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, DeviceSession, YearLevel } from '@/lib/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

interface LoginResult {
  success: boolean;
  role?: 'admin' | 'student';
  error?: string;
  errorEn?: string;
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
  isLoading: boolean;
  rateLimitState: { isBlocked: boolean; remainingSeconds: number };
  login: (email: string, password: string, overrideDevice?: boolean, totpCode?: string) => Promise<LoginResult>;
  loginWithSession: (token: string, userProfile: UserProfile) => void;
  loginAsGuest: () => void;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  refreshSession: () => Promise<void>;
  revokeDevice: (deviceId: string) => Promise<void>;
  currentDeviceId: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to set client-side auth cookies readable by Next.js Server Components and Middleware
export function setClientAuthCookies(token: string, maxAgeSeconds = 72 * 3600) {
  if (typeof document === 'undefined') return;
  const isSecure = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const secureFlag = isSecure ? '; Secure' : '';
  const cookieOptions = `; path=/; max-age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
  document.cookie = `sb-access-token=${token}${cookieOptions}`;
  document.cookie = `med_auth_token=${token}${cookieOptions}`;
  document.cookie = `med_token=${token}${cookieOptions}`;
  document.cookie = `med_session=${token}${cookieOptions}`;
}

// Helper to clear client-side auth cookies on logout
export function clearClientAuthCookies() {
  if (typeof document === 'undefined') return;
  const expired = '; path=/; max-age=0; SameSite=Lax';
  document.cookie = `sb-access-token=${expired}`;
  document.cookie = `med_auth_token=${expired}`;
  document.cookie = `med_token=${expired}`;
  document.cookie = `med_session=${expired}`;
}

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

  const syncUserProfile = useCallback(async (authUser: { id: string; email?: string; user_metadata?: any; created_at?: string; last_sign_in_at?: string }) => {
    try {
      if (isSupabaseConfigured && supabase) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle();

        if (profile) {
          const profileUser: UserProfile = {
            id: authUser.id,
            email: authUser.email || profile.email || '',
            name: profile.full_name || profile.name || authUser.user_metadata?.full_name || 'طالب',
            role: (profile.role as 'student' | 'admin') || 'student',
            facultyType:
              profile.faculty_type === 'applied_health_lotus'
                ? 'applied_health_lotus'
                : 'medicine',
            departmentId: profile.department_id || undefined,
            yearLevel: (profile.year_level as YearLevel) || 1,
            university: profile.university || 'كلية الطب البشري',
            studentIdNumber: profile.student_id_number || undefined,
            studentIdCardPath: profile.student_id_card_path || undefined,
            verificationStatus: profile.verification_status || 'unverified',
            verificationRejectionReason: profile.verification_rejection_reason || undefined,
            verifiedAt: profile.verified_at || undefined,
            createdAt: profile.created_at || authUser.created_at || new Date().toISOString(),
            lastLoginDate: authUser.last_sign_in_at || new Date().toISOString(),
            streak: profile.streak_count || profile.daily_streak || 0,
            isSuspended: profile.status === 'banned' || Boolean(profile.is_suspended),
            suspensionReason: profile.suspension_reason || undefined,
            phone: profile.phone || undefined,
            studyGoal: profile.study_goal || undefined,
            onboardingCompleted: Boolean(profile.onboarding_completed),
          };
          setUser(profileUser);
          return profileUser;
        }
      }
    } catch (e) {
      console.warn('Could not fetch profile from Supabase:', e);
    }
    return null;
  }, []);

  const revalidateServerSession = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      }
    } catch {
    } finally {
      setMounted(true);
    }
  }, []);

  // Primary Auth Listener: Supabase Auth
  useEffect(() => {
    const id = getOrCreateDeviceId();
    setCurrentDeviceId(id);

    let authSubscription: { unsubscribe: () => void } | null = null;

    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then((res: any) => {
        const session = res?.data?.session;
        if (session?.user) {
          if (session.access_token) {
            setClientAuthCookies(session.access_token);
          }
          syncUserProfile(session.user).then(() => setMounted(true));
        } else {
          revalidateServerSession();
        }
      });

      const { data } = supabase.auth.onAuthStateChange(async (event: any, session: any) => {
        if (session?.user) {
          if (session.access_token) {
            setClientAuthCookies(session.access_token);
          }
          // Do not re-fetch profile on background token refreshes to avoid full app re-renders!
          if (event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION') {
            return;
          }
          await syncUserProfile(session.user);
        } else if (event === 'SIGNED_OUT') {
          clearClientAuthCookies();
          setUser(null);
        }
      });
      authSubscription = data?.subscription || null;
    } else {
      revalidateServerSession();
    }

    return () => {
      if (authSubscription) authSubscription.unsubscribe();
    };
  }, [syncUserProfile, revalidateServerSession]);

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

  // Supabase Auth + Server Login
  const login = useCallback(
    async (email: string, password: string, overrideDevice = false, totpCode?: string): Promise<LoginResult> => {
      const devId = getOrCreateDeviceId();
      const devName = detectDeviceName();

      // 1. Try Supabase Auth directly first
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: sbData, error: sbError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (!sbError && sbData?.session?.user) {
            if (sbData.session.access_token) {
              setClientAuthCookies(sbData.session.access_token);
            }
            // Check if profile exists and role
            const userProfile = await syncUserProfile(sbData.session.user);

            // Also notify backend to track device session & cookie
            await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                email,
                password,
                accessToken: sbData.session.access_token,
                deviceId: devId,
                deviceName: devName,
                overrideDevice,
                totpCode,
              }),
            }).catch(() => {});

            setRateLimitState({ isBlocked: false, remainingSeconds: 0 });
            return {
              success: true,
              role: userProfile?.role || sbData.session.user.app_metadata?.role || sbData.session.user.user_metadata?.role || 'student',
            };
          }
        } catch {
          // If Supabase direct login had an issue, fallback to server route
        }
      }

      // 2. Server-Side Authentication fallback (Handles TOTP, Admin initial account, device constraints)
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

        // TOTP 2FA Verification Needed
        if (data.requiresTotp) {
          return {
            success: false,
            requiresTotp: true,
            error: data.error,
            message: data.message || 'رمز التحقق الثنائي (TOTP) مطلوب للمسؤول.',
          };
        }

        // Rate Limit 429
        if (res.status === 429) {
          const seconds = data.retryAfterSeconds || 900;
          setRateLimitState({ isBlocked: true, remainingSeconds: seconds });
          return {
            success: false,
            error: `rate_limited:${seconds}`,
          };
        }

        // Single Device Replacement Confirmation Needed (409)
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

        // Switch Limit Exceeded (403)
        if (data.switchLimitExceeded) {
          return {
            success: false,
            switchLimitExceeded: true,
            error: data.error || 'تجاوزت الحد المسموح لتبديل الأجهزة هذا الشهر. تواصل مع الدعم الفني.',
          };
        }

        // Other auth error
        if (!res.ok || !data.success) {
          return {
            success: false,
            error: data.error || 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يجب إنشاء حساب أولاً.',
            errorEn: data.errorEn || 'Invalid email or password. Please register an account first.',
          };
        }

        if (data.token) {
          setClientAuthCookies(data.token);
        }

        setRateLimitState({ isBlocked: false, remainingSeconds: 0 });
        setUser(data.user);
        return { success: true, role: data.user?.role || 'student' };
      } catch {
        return {
          success: false,
          error: 'فشل الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.',
        };
      }
    },
    [syncUserProfile]
  );

  const loginWithSession = useCallback((token: string, userProfile: UserProfile) => {
    setClientAuthCookies(token);
    setUser(userProfile);
  }, []);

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
      clearClientAuthCookies();
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
      }
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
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
      fetch('/api/stats/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => {});
      return updated;
    });
  }, []);

  const isAdmin = Boolean(user?.role === 'admin');

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isAdmin,
        isLoading: !mounted,
        rateLimitState,
        login,
        loginWithSession,
        loginAsGuest,
        logout,
        updateProfile,
        refreshSession: revalidateServerSession,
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
