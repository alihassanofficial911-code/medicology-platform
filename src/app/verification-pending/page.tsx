'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import LotusVerificationBanner from '@/components/lotus/LotusVerificationBanner';

export default function VerificationPendingPage() {
  const router = useRouter();
  const { user, isLoggedIn, isLoading } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace('/login?redirect=/verification-pending');
    }
  }, [isLoading, isLoggedIn, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isVerified = user.verificationStatus === 'verified' || user.role === 'admin';

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 max-w-3xl mx-auto space-y-6">
      <LotusVerificationBanner />

      {isVerified ? (
        <div className="text-center pt-2">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isAr ? 'فتح مقرراتي في جامعة اللوتس' : 'Open My Lotus Courses'}</span>
            {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Link>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {isAr
              ? 'ستُفتح جميع مقررات قسمك فور اعتماد توثيق الهوية الجامعية.'
              : 'All department courses unlock immediately once your University ID is verified.'}
          </span>
          <Link
            href="/"
            className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {isAr ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
        </div>
      )}
    </div>
  );
}
