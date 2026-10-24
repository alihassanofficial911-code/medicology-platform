'use client';

import { useState } from 'react';
import { ShieldCheck, HelpCircle, CheckCircle2, RotateCcw, AlertTriangle, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function RefundPolicyPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmitRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || reason.trim().length < 10) {
      setMessage({
        type: 'error',
        text: language === 'ar' ? 'يرجى كتابة سبب طلب الاسترجاع بالتفصيل (10 أحرف على الأقل).' : 'Please enter a detailed reason (at least 10 chars).',
      });
      return;
    }

    try {
      setSubmitting(true);
      setMessage(null);
      const res = await fetch('/api/refund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'فشل إرسال الطلب');
      }
      setMessage({ type: 'success', text: data.message || 'تم تقديم طلب الاسترجاع بنجاح وسيقوم المشرف بمراجعته.' });
      setReason('');
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'حدث خطأ أثناء تقديم الطلب' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="card p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 border-b border-slate-100 dark:border-slate-800 pb-8">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
            <RotateCcw className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar'
              ? 'ضمان استرجاع خلال 14 يوماً (بشروط)'
              : '14-Day Refund Guarantee (Subject to Terms)'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ar'
              ? 'إمكانية استرداد قيمة الاشتراك خلال 14 يوماً من تاريخ التفعيل وفق شروط الاستخدام العادل'
              : 'Refund eligibility within 14 days of activation under fair-use criteria'}
          </p>
        </div>

        {/* Conditions Banner - RIGHT AT THE TOP */}
        <div className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-800 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 flex-shrink-0" />
            <h2 className="text-base font-bold text-amber-900 dark:text-amber-200">
              {language === 'ar' ? 'شروط الأهلية للاسترجاع:' : 'Eligibility Conditions:'}
            </h2>
          </div>
          <ul className="text-xs text-amber-900 dark:text-amber-300 space-y-2 list-disc list-inside leading-relaxed">
            <li>
              <strong>{language === 'ar' ? 'المهلة الزمنية:' : 'Time Limit:'}</strong>{' '}
              {language === 'ar'
                ? 'أن يُقدم طلب الاسترجاع خلال 14 يوماً من تاريخ تفعيل الاشتراك.'
                : 'Request must be submitted within 14 days of activation.'}
            </li>
            <li>
              <strong>{language === 'ar' ? 'سقف الاستخدام العادل:' : 'Fair Usage Threshold:'}</strong>{' '}
              {language === 'ar'
                ? 'ألا يتجاوز إجمالي عدد الأسئلة المُجاب عنها 100 سؤال (خلال الـ 14 يوماً من تاريخ تفعيل الاشتراك). تجاوز 100 سؤال يعني استهلاك المحتوى التدريبي ولا يشمله الاسترجاع.'
                : 'Total answered questions must not exceed 100 questions within the 14 days following activation.'}
            </li>
            <li>
              <strong>{language === 'ar' ? 'الأمان والنزاهة:' : 'Security Standing:'}</strong>{' '}
              {language === 'ar'
                ? 'ألا يكون الحساب موقوفاً أو تحت المراجعة بسبب مخالفات أمنية مثل السحب الآلي للأسئلة أو مشاركة الحساب.'
                : 'Account must not be suspended for terms violations such as automated scraping or credential sharing.'}
            </li>
          </ul>
        </div>

        {/* Additional Details */}
        <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              {language === 'ar' ? '1. الغرض من الضمان' : '1. Purpose of the Guarantee'}
            </h3>
            <p className="text-xs sm:text-sm">
              {language === 'ar'
                ? 'نحرص على أن تناسب المنصة جدولك الدراسي. إذا قمت بالاشتراك وشعرت خلال أول 14 يوماً أنها لا تلبي خطتك الدراسية، يمكنك تقديم طلب الاسترجاع ما دمت ضمن سقف الاستخدام العادل.'
                : 'We want the platform to suit your study schedule. If within the first 14 days you find it does not align with your study goals, you can request a refund within fair-use limits.'}
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              {language === 'ar' ? '2. آلية التحويل واسترداد المبلغ' : '2. Processing & Refund Method'}
            </h3>
            <p className="text-xs sm:text-sm">
              {language === 'ar'
                ? 'يتم فحص الطلب إلكترونياً للتأكد من شرط الـ 14 يوماً وسقف الـ 100 سؤال، ثم يُعاد تحويل المبلغ كاملاً عبر نفس وسيلة الدفع الأصلية (فودافون كاش، إنستاباي، أو البطاقة البنكية) خلال 24–48 ساعة عمل، ويُلغى الاشتراك.'
                : 'Requests meeting the 14-day and 100-question criteria are fully refunded to the original payment method (Vodafone Cash, InstaPay, or Card) within 24–48 business hours.'}
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-green-600" />
              {language === 'ar' ? '3. الحالات المستثناة' : '3. Exceptions'}
            </h3>
            <p className="text-xs sm:text-sm">
              {language === 'ar'
                ? 'لا يُقبل طلب الاسترجاع بعد مرور 14 يوماً من تاريخ التفعيل، أو عند تجاوز 100 سؤال محلول، أو للحسابات التي تم إيقافها بسبب محاولات الكشط الآلي.'
                : 'Refunds are not granted after 14 days, for accounts exceeding 100 solved questions, or for accounts suspended for automated scraping.'}
            </p>
          </section>
        </div>

        {/* Direct Refund Request Form */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            {language === 'ar' ? 'تقديم طلب استرجاع إلكتروني' : 'Submit an Online Refund Request'}
          </h3>

          {!user ? (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar'
                ? 'يرجى تسجيل الدخول بحسابك المشترك لتتمكن من تقديم طلب استرجاع مباشر.'
                : 'Please log in to your account to submit a direct refund request.'}
            </div>
          ) : (
            <form onSubmit={handleSubmitRefund} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'سبب طلب الاسترجاع:' : 'Reason for Refund:'}
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={
                    language === 'ar'
                      ? 'وضح لنا سبب عدم مناسبة المنصة وما يمكننا تحسينه...'
                      : 'Help us understand what was missing or how we can improve...'
                  }
                  rows={3}
                  className="input w-full text-sm rounded-xl p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {message && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold ${
                    message.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {message.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary py-2.5 px-6 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {submitting
                  ? language === 'ar' ? 'جارٍ الإرسال...' : 'Submitting...'
                  : language === 'ar' ? 'إرسال طلب الاسترجاع' : 'Submit Refund'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
