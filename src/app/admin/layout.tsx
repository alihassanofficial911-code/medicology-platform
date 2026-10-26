import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/server/auth';

export const metadata: Metadata = {
  title: 'لوحة الإدارة | بنك أسئلة الطب',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const token =
    cookieStore.get('med_auth_token')?.value ||
    cookieStore.get('med_token')?.value ||
    cookieStore.get('sb-access-token')?.value;
  const session = token ? verifyToken(token) : null;

  // Strict Server Component Guard: Zero admin client bundles sent if non-admin
  if (!session || session.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white" dir="rtl">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-2xl border border-red-500/30 text-center">
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            403
          </div>
          <h1 className="text-xl font-bold mb-2">منطقة إدارية محمية (HTTP 403)</h1>
          <p className="text-sm text-slate-400 mb-6">
            هذه المنطقة مخصصة لإدارة المنصة فقط. يتطلب الوصول حساب مسؤول نشط مع توثيق ثنائي (TOTP).
          </p>
          <a
            href="/login"
            className="inline-block px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold transition-all"
          >
            تسجيل دخول كمسؤول
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
