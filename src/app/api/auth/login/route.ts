import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import {
  extractClientIp,
  checkRateLimitDistributed,
  resetRateLimitDistributed,
} from '@/lib/server/rate-limit';
import { createToken, setAuthCookie, validateAdminPasswordComplexity, isConfiguredAdminEmail } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import {
  verifyTotp,
  verifyTotpWithReplayProtection,
  verifyAndConsumeRecoveryCode,
  checkTotpRateLimit,
  resetTotpRateLimit,
} from '@/lib/server/totp';

export async function POST(request: NextRequest) {
  try {
    const ip = extractClientIp(request);
    const userAgent = request.headers.get('user-agent') || 'Browser';
    const body = await request.json();
    const { email, password, accessToken, deviceId, deviceName, overrideDevice, totpCode } = body;

    // Direct token session establishment (Sets HTTP cookies for Supabase-authenticated sessions)
    if (accessToken) {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        const { data: { user: sbUser }, error: sbErr } = await supabaseAdmin.auth.getUser(accessToken);
        if (sbUser && !sbErr) {
          const profile = await db.profiles.findById(sbUser.id);
          const effectiveRole =
            isConfiguredAdminEmail(sbUser.email) || profile?.role === 'admin'
              ? 'admin'
              : (profile?.role || 'student');

          if (effectiveRole === 'admin' && (profile as any)?.totpEnabled) {
            const cleanSbEmail = (sbUser.email || '').toLowerCase().trim();
            const submittedTotp = String(totpCode || body.totp || body.recoveryCode || '').trim();
            if (!submittedTotp) {
              return NextResponse.json(
                {
                  requiresTotp: true,
                  message: 'رمز التحقق الثنائي (TOTP) مطلوب لتسجيل دخول المسؤول.',
                },
                { status: 200 }
              );
            }

            const totpRateCheck = checkTotpRateLimit(cleanSbEmail, ip);
            if (!totpRateCheck.allowed) {
              return NextResponse.json(
                {
                  error: totpRateCheck.error,
                  blocked: true,
                  retryAfterSeconds: totpRateCheck.retryAfterSeconds,
                },
                { status: 429 }
              );
            }

            const totpSecret = (profile as any)?.totpSecret || process.env.ADMIN_TOTP_SECRET;
            let authSuccess = false;
            const recoveryCodeHashes = (profile as any)?.recoveryCodeHashes || [];
            if (/^[A-Za-z0-9]{4}-[A-Za-z0-9]{4}$/.test(submittedTotp) && recoveryCodeHashes.length > 0) {
              const recoveryResult = verifyAndConsumeRecoveryCode(submittedTotp, recoveryCodeHashes);
              if (recoveryResult.valid) {
                authSuccess = true;
                await db.profiles.update(sbUser.id, {
                  recoveryCodeHashes: recoveryResult.remainingHashes,
                } as any);
              }
            }

            if (!authSuccess) {
              const replayCheck = verifyTotpWithReplayProtection(
                submittedTotp,
                totpSecret,
                (profile as any)?.lastTotpStep || 0
              );
              if (replayCheck.valid && replayCheck.timeStep) {
                authSuccess = true;
                await db.profiles.update(sbUser.id, {
                  lastTotpStep: replayCheck.timeStep,
                } as any);
              } else if (replayCheck.error === 'TOKEN_ALREADY_USED') {
                return NextResponse.json(
                  {
                    error: 'تم استخدام هذا الرمز بالفعل. يرجى الانتظار 30 ثانية لتوليد رمز جديد.',
                    requiresTotp: true,
                  },
                  { status: 401 }
                );
              }
            }

            if (!authSuccess) {
              return NextResponse.json(
                {
                  error: 'رمز التحقق الثنائي (أو رمز الاسترداد) غير صالح أو منتهي الصلاحية',
                  requiresTotp: true,
                },
                { status: 401 }
              );
            }

            resetTotpRateLimit(cleanSbEmail, ip);
          }

          const activeDeviceId = deviceId || `dev_${Math.random().toString(36).substring(2, 10)}`;
          const activeDeviceName = deviceName || 'متصفح الطالب الحالي';

          const deviceResult = await db.devices.registerDevice(
            sbUser.id,
            activeDeviceId,
            activeDeviceName,
            ip,
            userAgent,
            Boolean(overrideDevice),
            effectiveRole
          );

          const response = NextResponse.json({
            success: true,
            token: accessToken,
            user: {
              id: sbUser.id,
              name: profile?.name || sbUser.user_metadata?.full_name || 'مستخدم',
              email: sbUser.email,
              role: effectiveRole,
              isAdmin: effectiveRole === 'admin',
              facultyType: profile?.facultyType || 'medicine',
              departmentId: profile?.departmentId,
              yearLevel: profile?.yearLevel || 1,
              university: profile?.university,
              studentIdNumber: profile?.studentIdNumber,
              studentIdCardPath: profile?.studentIdCardPath,
              verificationStatus: profile?.verificationStatus || 'unverified',
              verificationRejectionReason: profile?.verificationRejectionReason,
              verifiedAt: profile?.verifiedAt,
              streak: profile?.streak || 0,
              activeDevices: deviceResult.activeDevices,
            },
          });

          setAuthCookie(response, accessToken);
          return response;
        }
      }
    }

    if (!email || !password) {
      return NextResponse.json(
        { error: 'يرجى تقديم البريد الإلكتروني وكلمة المرور' },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const rateLimitKey = `login:ip-email:${ip}:${cleanEmail}`;
    const emailRateLimitKey = `login:email:${cleanEmail}`;

    // 1. Distributed Rate Limiting Check (IP+Email: 5/15m, Email: 10/15m)
    const [rateCheck, emailRateCheck] = await Promise.all([
      checkRateLimitDistributed(rateLimitKey, 5, 15 * 60 * 1000),
      checkRateLimitDistributed(emailRateLimitKey, 10, 15 * 60 * 1000),
    ]);
    if (!rateCheck.allowed || !emailRateCheck.allowed) {
      const retryAfter = Math.max(rateCheck.retryAfterSeconds, emailRateCheck.retryAfterSeconds);
      return NextResponse.json(
        {
          error: `تم تجاوز عدد المحاولات المسموح بها. الحساب محظور مؤقتاً لمدة ${Math.ceil(
            retryAfter / 60
          )} دقيقة.`,
          blocked: true,
          retryAfterSeconds: retryAfter,
        },
        { status: 429 }
      );
    }

    // 2. Real Database User & Cryptographic Hash Verification (Zero hardcoded credentials)
    let user = await db.profiles.verifyPassword(cleanEmail, password);

    if (!user) {
      // Initial admin setup if matching INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD
      const initialAdminEmail = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
      if (initialAdminEmail && cleanEmail === initialAdminEmail) {
        const expectedAdminPass = process.env.INITIAL_ADMIN_PASSWORD;
        if (expectedAdminPass && password === expectedAdminPass) {
          const passValidation = validateAdminPasswordComplexity(expectedAdminPass);
          if (!passValidation.isValid) {
            return NextResponse.json(
              { error: `كلمة مرور المدير المحددة ضعيفة: ${passValidation.message}` },
              { status: 400 }
            );
          }

          user = await db.profiles.create({
            name: 'مدير المنصة الرئيسي',
            email: initialAdminEmail,
            role: 'admin',
            yearLevel: 6,
            university: 'طب قصر العيني - جامعة القاهرة',
            streak: 30,
            password: expectedAdminPass,
            mustChangePassword: true,
            createdAt: new Date().toISOString(),
            lastLoginDate: new Date().toISOString(),
          });
        } else {
          return NextResponse.json(
            {
              success: false,
              error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يجب إنشاء حساب أولاً.',
              errorEn: 'Invalid email or password. Please register an account first.',
              remainingAttempts: rateCheck.remaining,
            },
            { status: 401 }
          );
        }
      } else {
        // STRICT AUTH REJECTION: No mock accounts or auto-provisioning!
        return NextResponse.json(
          {
            success: false,
            error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يجب إنشاء حساب أولاً.',
            errorEn: 'Invalid email or password. Please register an account first.',
            remainingAttempts: rateCheck.remaining,
          },
          { status: 401 }
        );
      }
    }

    if (isConfiguredAdminEmail(cleanEmail) && user) {
      user.role = 'admin';
    }

    // 2.5 Admin Multi-Factor Authentication (Only if explicitly enabled on user profile)
    if (user.role === 'admin' && (user as any).totpEnabled) {
      const totpSecret =
        (user as any).totpSecret || process.env.ADMIN_TOTP_SECRET;
      const totpCode = (body.totpCode || body.totp || body.recoveryCode || '').trim();

      if (!totpCode) {
        return NextResponse.json(
          {
            requiresTotp: true,
            message: 'رمز التحقق الثنائي (TOTP) مطلوب لتسجيل دخول المسؤول.',
          },
          { status: 200 }
        );
      }

      // Check Dual Lockout (IP + Account compound key to prevent denial-of-service on legitimate admin)
      const totpRateCheck = checkTotpRateLimit(cleanEmail, ip);
      if (!totpRateCheck.allowed) {
        return NextResponse.json(
          {
            error: totpRateCheck.error,
            blocked: true,
            retryAfterSeconds: totpRateCheck.retryAfterSeconds,
          },
          { status: 429 }
        );
      }

      let authSuccess = false;

      // Check single-use recovery code if format matches (XXXX-XXXX)
      const recoveryCodeHashes = (user as any).recoveryCodeHashes || [];
      if (/^[A-Za-z0-9]{4}-[A-Za-z0-9]{4}$/.test(totpCode) && recoveryCodeHashes.length > 0) {
        const recoveryResult = verifyAndConsumeRecoveryCode(totpCode, recoveryCodeHashes);
        if (recoveryResult.valid) {
          authSuccess = true;
          await db.profiles.update(user.id, {
            recoveryCodeHashes: recoveryResult.remainingHashes,
          } as any);
        }
      }

      // If not a recovery code, verify TOTP with strict replay attack protection
      if (!authSuccess) {
        const replayCheck = verifyTotpWithReplayProtection(
          totpCode,
          totpSecret,
          (user as any).lastTotpStep || 0
        );

        if (replayCheck.valid && replayCheck.timeStep) {
          authSuccess = true;
          await db.profiles.update(user.id, {
            lastTotpStep: replayCheck.timeStep,
          } as any);
        } else if (replayCheck.error === 'TOKEN_ALREADY_USED') {
          return NextResponse.json(
            {
              error: 'تم استخدام هذا الرمز بالفعل. يرجى الانتظار 30 ثانية لتوليد رمز جديد.',
              requiresTotp: true,
            },
            { status: 401 }
          );
        }
      }

      if (!authSuccess) {
        return NextResponse.json(
          {
            error: 'رمز التحقق الثنائي (أو رمز الاسترداد) غير صالح أو منتهي الصلاحية',
            requiresTotp: true,
          },
          { status: 401 }
        );
      }

      // Clear TOTP rate limit on successful authentication
      resetTotpRateLimit(cleanEmail, ip);
    }

    // 3. Clear rate limit on successful authentication
    await Promise.all([
      resetRateLimitDistributed(rateLimitKey),
      resetRateLimitDistributed(emailRateLimitKey),
    ]);

    // 4. Single Active Device Management (MAX_ACTIVE_DEVICES = 1)
    const activeDeviceId = deviceId || `dev_${Math.random().toString(36).substring(2, 10)}`;
    const activeDeviceName = deviceName || 'متصفح الطالب الحالي';

    const deviceResult = await db.devices.registerDevice(
      user.id,
      activeDeviceId,
      activeDeviceName,
      ip,
      userAgent,
      Boolean(overrideDevice),
      user.role
    );

    // If replacement confirmation is required (Phase C2)
    if (deviceResult.requiresReplacementConfirmation) {
      return NextResponse.json(
        {
          requiresDeviceReplacement: true,
          currentActiveDevice: deviceResult.currentActiveDevice,
          activeDevices: deviceResult.activeDevices,
          message:
            deviceResult.message ||
            `لديك جلسة نشطة حالياً على ${deviceResult.currentActiveDevice?.deviceName}. هل تريد تسجيل الخروج منه والمتابعة من هذا الجهاز؟`,
          userId: user.id,
        },
        { status: 409 }
      );
    }

    // If switch limit is exceeded (Phase C3)
    if (deviceResult.switchLimitExceeded) {
      return NextResponse.json(
        {
          switchLimitExceeded: true,
          error:
            deviceResult.message ||
            'تجاوزت الحد المسموح لتبديل الأجهزة هذا الشهر (3 مرات خلال 30 يوماً). تواصل مع الدعم الفني لإعادة التعيين.',
          activeDevices: deviceResult.activeDevices,
        },
        { status: 403 }
      );
    }

    if (!deviceResult.allowed) {
      return NextResponse.json(
        {
          error: 'device_limit_exceeded',
          message: 'لا يمكن تسجيل الدخول من هذا الجهاز حالياً.',
          activeDevices: deviceResult.activeDevices,
          userId: user.id,
        },
        { status: 403 }
      );
    }

    // 5. Update user last login
    await db.profiles.update(user.id, { lastLoginDate: new Date().toISOString() });

    // 6. Generate secure signed server session token
    const userRole = (isConfiguredAdminEmail(user.email) || user.role === 'admin') ? 'admin' : (user.role || 'student');
    const token = createToken({
      userId: user.id,
      email: user.email,
      role: userRole,
      deviceId: activeDeviceId,
    });

    const response = NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: userRole,
        isAdmin: userRole === 'admin',
        facultyType: user.facultyType || 'medicine',
        departmentId: user.departmentId,
        yearLevel: user.yearLevel,
        university: user.university,
        studentIdNumber: user.studentIdNumber,
        studentIdCardPath: user.studentIdCardPath,
        verificationStatus: user.verificationStatus || 'unverified',
        verificationRejectionReason: user.verificationRejectionReason,
        verifiedAt: user.verifiedAt,
        streak: user.streak,
        mustChangePassword: user.mustChangePassword,
        activeDevices: deviceResult.activeDevices,
      },
    });

    // Set secure HTTP-only cookie (Phase B1)
    setAuthCookie(response, token);

    return response;
  } catch (err: any) {
    console.error('Login error:', err);
    return NextResponse.json({ error: 'حدث خطأ غير متوقع أثناء تسجيل الدخول' }, { status: 500 });
  }
}
