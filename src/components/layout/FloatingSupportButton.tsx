'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import {
  MessageCircle,
  Sparkles,
  Keyboard,
  X,
  Send,
  CheckCircle2,
  HelpCircle,
  Phone,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';
import { useSubscription } from '@/context/SubscriptionContext';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function FloatingSupportButton() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { paymentSettings } = useSubscription();

  const [isOpen, setIsOpen] = useState(false);
  const [showPulse, setShowPulse] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Turn off pulse ring after 2 iterations (~2500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPulse(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Feedback form state
  const [feedbackCategory, setFeedbackCategory] = useState('feature');
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Auto-populate user info
  useEffect(() => {
    if (user) {
      if (user.name) setFeedbackName(user.name);
      if (user.email) setFeedbackEmail(user.email);
    }
  }, [user]);

  // Hide inside active quiz session and admin dashboard to keep screens clean and uncluttered
  if (pathname === '/quiz/session' || pathname?.startsWith('/admin')) {
    return null;
  }

  // Format WhatsApp number
  const rawWhatsApp =
    paymentSettings?.supportWhatsApp && paymentSettings.supportWhatsApp !== '01098765432'
      ? paymentSettings.supportWhatsApp
      : '01015662284';
  const cleanPhone = rawWhatsApp.replace(/\D/g, '').replace(/^0/, '');
  const whatsAppUrl = `https://wa.me/20${cleanPhone}?text=${encodeURIComponent(
    language === 'ar'
      ? 'السلام عليكم، أحتاج مساعدة أو استفسار بخصوص منصة Medicology'
      : 'Hello, I have an inquiry or need assistance regarding Medicology'
  )}`;

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    setIsSubmittingFeedback(true);
    try {
      const payload = {
        questionId: 'platform_feedback',
        subjectId: 'general',
        reason:
          feedbackCategory === 'feature'
            ? 'اقتراح ميزة جديدة'
            : feedbackCategory === 'correction'
            ? 'تصحيح سؤال أو معلومة'
            : feedbackCategory === 'payment'
            ? 'استفسار تفعيل أو اشتراك'
            : 'ملاحظة عامة',
        details: feedbackText,
        userName: feedbackName.trim() || user?.name || 'طالب منصة Medicology',
        userEmail: feedbackEmail.trim() || user?.email || 'student@medicology.eg',
      };

      // 1. Send to reports endpoint
      await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // 2. Backup to local storage
      try {
        const stored = JSON.parse(localStorage.getItem('med_user_feedback') || '[]');
        stored.push({ ...payload, createdAt: new Date().toISOString() });
        localStorage.setItem('med_user_feedback', JSON.stringify(stored));
      } catch {}

      setFeedbackSuccess(true);
      setTimeout(() => {
        setFeedbackSuccess(false);
        setShowFeedbackModal(false);
        setFeedbackText('');
      }, 1800);
    } catch (err) {
      console.error('Failed to submit feedback:', err);
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button: Positioned above mobile bottom nav on mobile, bottom left on desktop */}
      <div
        data-quiz-focus-hide="true"
        className="fixed bottom-20 md:bottom-6 left-3.5 md:left-5 z-40 print:hidden select-none"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative flex items-center justify-center w-10 h-10 md:w-13 md:h-13 rounded-full bg-gradient-to-br from-teal-500 via-emerald-600 to-teal-700 text-white shadow-md md:shadow-xl shadow-teal-600/20 md:shadow-teal-600/30 hover:scale-105 active:scale-95 transition-all focus:outline-none cursor-pointer"
          aria-label={language === 'ar' ? 'المساعدة والدعم' : 'Help & Support'}
          title={language === 'ar' ? 'مركز المساعدة والدعم السريع' : 'Support & Shortcuts'}
        >
          {/* Subtle pulse ring only on desktop, runs twice on load then disappears */}
          {!isOpen && showPulse && (
            <span
              style={{ animationIterationCount: 2, animationFillMode: 'forwards' }}
              className="hidden md:block absolute -inset-0.5 rounded-full bg-teal-400 opacity-40 animate-ping pointer-events-none"
            />
          )}

          {isOpen ? (
            <X className="w-5 h-5 md:w-6 md:h-6 transition-transform rotate-90 duration-200" />
          ) : (
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:scale-110" />
          )}
        </button>
      </div>

      {/* Support Options Modal: Centered on Mobile (< md), Bottom-Left Above Trigger on Desktop (>= md) */}
      {isOpen && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex max-md:items-center max-md:justify-center max-md:p-4 max-md:bg-slate-900/60 max-md:backdrop-blur-sm md:items-end md:justify-start md:pb-24 md:pl-6 md:bg-transparent md:backdrop-blur-none animate-fade-in"
          dir="ltr"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            className="w-full max-w-sm max-h-[85dvh] overflow-y-auto rounded-3xl p-5 shadow-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-3.5 animate-scale-up md:origin-bottom-left"
          >
            {/* Header with Title and Close Button */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {language === 'ar' ? '✨ مركز المساعدة والتواصل' : '✨ Help & Support Center'}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold">
                    {language === 'ar' ? 'دعم فوري' : 'Live Support'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Option 1: WhatsApp */}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800/60 text-slate-900 dark:text-white transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0 text-right">
                <div className="font-bold text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                  <span>{language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600 opacity-60 group-hover:opacity-100" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {language === 'ar' ? 'تفعيل اشتراك فوري أو استفسار طبي' : 'Instant activation & assistance'}
                </p>
              </div>
            </a>

            {/* Option 2: Suggestion / Feedback */}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setShowFeedbackModal(true);
              }}
              className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-amber-50/70 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-900/40 border border-amber-200 dark:border-amber-800/60 text-slate-900 dark:text-white transition-all group text-right cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs sm:text-sm text-amber-800 dark:text-amber-300">
                  {language === 'ar' ? 'أرسل اقتراحاً أو ملاحظة' : 'Suggest an Idea / Feedback'}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {language === 'ar' ? 'رسالتك تصل مباشرة لإدارة المنصة' : 'Direct feedback to our dev team'}
                </p>
              </div>
            </button>

            {/* Option 3: Keyboard Shortcuts Guide */}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setShowShortcutsModal(true);
              }}
              className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-indigo-50/70 hover:bg-indigo-100 dark:bg-indigo-950/30 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800/60 text-slate-900 dark:text-white transition-all group text-right cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <Keyboard className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs sm:text-sm text-indigo-800 dark:text-indigo-300">
                  {language === 'ar' ? 'دليل الاختصارات والمميزات' : 'Keyboard Shortcuts Guide'}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {language === 'ar' ? 'أسرار التنقل السريع ونظام الاختبار' : 'Master shortcuts for fast prep'}
                </p>
              </div>
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* ============================================================== */}
      {/* FEEDBACK MODAL                                                 */}
      {/* ============================================================== */}
      {showFeedbackModal && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          onClick={() => setShowFeedbackModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[85dvh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-scale-up"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <h3 className="font-black text-base text-slate-900 dark:text-white">
                  {language === 'ar' ? 'أرسل اقتراحك أو ملاحظتك' : 'Send Your Feedback'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFeedbackModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {feedbackSuccess ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {language === 'ar' ? 'شكراً لك! تم إرسال ملاحظتك بنجاح' : 'Thank You! Feedback Received'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'ar'
                    ? 'يراجع فريق التطوير الطبي جميع الملاحظات بعناية لتحسين المنصة باستمرار.'
                    : 'Our medical and tech teams review every feedback carefully.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'ar' ? 'تصنيف الرسالة' : 'Category'}
                  </label>
                  <select
                    value={feedbackCategory}
                    onChange={(e) => setFeedbackCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="feature">{language === 'ar' ? '💡 اقتراح ميزة أو تحسين جديد' : 'New Feature / Improvement'}</option>
                    <option value="correction">{language === 'ar' ? '🩺 تصحيح سؤال أو معلومة طبية' : 'Question / Medical Correction'}</option>
                    <option value="payment">{language === 'ar' ? '💳 استفسار بخصوص الدفع والاشتراك' : 'Payment / Activation Inquiry'}</option>
                    <option value="other">{language === 'ar' ? '💬 ملاحظة عامة أخرى' : 'General Feedback'}</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'ar' ? 'الاسم' : 'Name'}
                    </label>
                    <input
                      type="text"
                      value={feedbackName}
                      onChange={(e) => setFeedbackName(e.target.value)}
                      placeholder={language === 'ar' ? 'طبيب الامتياز' : 'Your Name'}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      value={feedbackEmail}
                      onChange={(e) => setFeedbackEmail(e.target.value)}
                      placeholder="doctor@example.com"
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'ar' ? 'نص الملاحظة أو الاقتراح *' : 'Feedback Details *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder={
                      language === 'ar'
                        ? 'اكتب تفاصيل اقتراحك أو ملاحظتك بدقة...'
                        : 'Describe your suggestion or note in detail...'
                    }
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {language === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingFeedback || !feedbackText.trim()}
                    className="btn-primary py-2 px-5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    {isSubmittingFeedback ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{language === 'ar' ? 'جارٍ الإرسال...' : 'Sending...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>{language === 'ar' ? 'إرسال الملاحظة' : 'Send Feedback'}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* ============================================================== */}
      {/* KEYBOARD SHORTCUTS & POWER FEATURES MODAL                     */}
      {/* ============================================================== */}
      {showShortcutsModal && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          onClick={() => setShowShortcutsModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85dvh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-scale-up"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <Keyboard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900 dark:text-white">
                    {language === 'ar' ? 'دليل الاختصارات والمميزات السريعة' : 'Keyboard Shortcuts & Power Features'}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {language === 'ar' ? 'تحكم بالمنصة كالمحترفين وسرّع من وتيرة حلك للامتحانات' : 'Navigate fast like AMBOSS & UWorld'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowShortcutsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              {/* Shortcut 1 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'البحث الطبي الشامل الفوري (Global Search)' : 'Global Search Modal'}
                </span>
                <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                  Ctrl + K
                </span>
              </div>

              {/* Shortcut 2 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'تأكيد الإجابة الفوري وعرض الشرح' : 'Instant Submit & Show Explanation'}
                </span>
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-300">
                    Enter ↵
                  </span>
                  <span className="text-slate-400">/</span>
                  <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-300">
                    Double-Click
                  </span>
                </div>
              </div>

              {/* Shortcut 3 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'اختيار البدائل السريرية مباشرة' : 'Select Option A / B / C / D'}
                </span>
                <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                  1, 2, 3, 4
                </span>
              </div>

              {/* Shortcut 4 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'إظهار / إخفاء الشرح الطبي المعتمد' : 'Toggle Explanation'}
                </span>
                <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                  Space / E
                </span>
              </div>

              {/* Shortcut 5 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'شطب البدائل المستبعدة (Strikethrough)' : 'Option Strikethrough'}
                </span>
                <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                  Right-Click
                </span>
              </div>

              {/* Shortcut 6 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'تظليل النصوص والعلامات الحيوية كـ Prometric' : 'USMLE Text Highlighter'}
                </span>
                <span className="px-2 py-1 rounded-md bg-yellow-100 dark:bg-yellow-950/60 border border-yellow-300 dark:border-yellow-700 font-mono font-bold text-yellow-800 dark:text-yellow-200 text-[11px]">
                  🖍️ تحديد بالماوس
                </span>
              </div>

              {/* Shortcut 7 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'وضع علامة مراجعة على السؤال (Flag)' : 'Flag Question for Review'}
                </span>
                <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                  F
                </span>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowShortcutsModal(false)}
                className="btn-primary py-2 px-6 rounded-xl text-xs font-bold cursor-pointer"
              >
                {language === 'ar' ? 'فهمت، شكراً!' : 'Got it!'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
