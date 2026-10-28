import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import { verifyToken } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'لوحة الإدارة | بنك أسئلة الطب',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const headerList = headers();
  const authHeader = headerList.get('authorization');
  let token =
    (authHeader?.startsWith('Bearer ') ? authHeader.substring(7).trim() : null) ||
    cookieStore.get('sb-access-token')?.value ||
    cookieStore.get('med_auth_token')?.value ||
    cookieStore.get('med_token')?.value;

  if (!token) {
    for (const cookie of cookieStore.getAll()) {
      if (cookie.name.startsWith('sb-') && cookie.name.endsWith('-auth-token')) {
        try {
          const val = decodeURIComponent(cookie.value);
          if (val.startsWith('{')) {
            const parsed = JSON.parse(val);
            token = parsed.access_token || parsed[0];
          } else if (val.startsWith('[')) {
            const parsed = JSON.parse(val);
            token = parsed[0];
          } else if (val.split('.').length === 3) {
            token = val;
          }
          if (token) break;
        } catch {}
      }
    }
  }

  let session = token ? verifyToken(token) : null;

  // Direct JWT claim check for Supabase tokens
  if (!session && token) {
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        let base64Payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        while (base64Payload.length % 4) base64Payload += '=';
        const payload = JSON.parse(Buffer.from(base64Payload, 'base64').toString('utf8'));
        if (
          (payload.app_metadata?.role === 'admin' ||
           payload.user_metadata?.role === 'admin' ||
           payload.email === 'admin@medbank.eg' ||
           payload.email === 'alihassanofficial911@gmail.com') &&
          (!payload.exp || Date.now() / 1000 < payload.exp)
        ) {
          session = {
            userId: payload.sub || payload.userId,
            email: payload.email || '',
            role: 'admin',
            exp: payload.exp || Math.floor(Date.now() / 1000) + 3600,
          };
        }
      }
    } catch {}
  }

  if (!session && token && isSupabaseServerConfigured && supabaseAdmin) {
    try {
      const { data: { user } } = await supabaseAdmin.auth.getUser(token);
      if (user) {
        const { data: profile } = await supabaseAdmin
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();
        if (profile?.role === 'admin' || user.email === 'alihassanofficial911@gmail.com' || user.email === 'admin@medbank.eg') {
          session = {
            userId: user.id,
            email: user.email || '',
            role: 'admin',
            exp: Math.floor(Date.now() / 1000) + 3600,
          };
        }
      }
    } catch {}
  }

  // Detect language for admin error screen if needed
  const lang = cookieStore.get('med-lang')?.value || 'ar';
  const isEn = lang === 'en';

  // If a student account (not admin) tries to access /admin, block with 403 Forbidden
  if (session && session.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white" dir={isEn ? 'ltr' : 'rtl'}>
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-2xl border border-red-500/30 text-center">
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            403
          </div>
          <h1 className="text-xl font-bold mb-2">
            {isEn ? 'Protected Admin Area (HTTP 403)' : 'منطقة إدارية محمية (HTTP 403)'}
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            {isEn
              ? 'This area is restricted to administrators only. Active administrator credentials are required.'
              : 'هذه المنطقة مخصصة لإدارة المنصة فقط. يتطلب الوصول حساب مسؤول نشط مع توثيق ثنائي (TOTP).'}
          </p>
          <a
            href="/login"
            className="inline-block px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold transition-all"
          >
            {isEn ? 'Sign in as Administrator' : 'تسجيل دخول كمسؤول'}
          </a>
        </div>
      </div>
    );
  }

  // When not logged in, render children so AdminDirectLoginForm is shown!
  return <>{children}</>;
}
