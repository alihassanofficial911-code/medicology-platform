'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import {
  Phone,
  Target,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  LOTUS_UNIVERSITY_NAME_AR,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  isActiveLotusDepartment,
} from '@/lib/sample-data';
import { FacultyType, LotusDepartmentId, YearLevel } from '@/lib/types';
import FacultyTrackSelector from '@/components/auth/FacultyTrackSelector';

const STUDY_GOALS = [
  {
    id: 'college_exams',
    titleAr: 'التفوق في امتحانات الكلية والموديولات',
    titleEn: 'Top Faculty & Module Exams',
    descAr: 'تحصيل أعلى التقديرات في امتحانات المقررات والفصلين الدراسيين والعملي',
    descEn: 'Achieve high honors in college coursework, practicals, and semester exams',
    icon: '🏆',
  },
  {
    id: 'emle',
    titleAr: 'الامتحان القومي الموحد EMLE (5+2)',
    titleEn: 'EMLE National Licensing Exam',
    descAr: 'اجتياز امتحان مزاولة مهنة الطب البشري بالمجلس الصحي المصري بدرجة امتياز',
    descEn: 'Pass the Egyptian Medical Licensing Examination with top percentile',
    icon: '🇪🇬',
  },
  {
    id: 'usmle',
    titleAr: 'المعادلة الأمريكية USMLE',
    titleEn: 'USMLE (Step 1 & Step 2 CK)',
    descAr: 'التحضير المتين لأسئلة الحالات الإكلينيكية المتوافقة مع بنوك الأسئلة الدولية',
    descEn: 'Master high-yield clinical vignettes aligned with USMLE standards',
    icon: '🇺🇸',
  },
];

function OnboardingContent() {
  const router = useRouter();
  const { user, updateProfile, refreshSession } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [facultyType, setFacultyType] = useState<FacultyType>('medicine');
  const [university, setUniversity] = useState(UNIVERSITY_CURRICULA[0].nameAr);
  const [yearLevel, setYearLevel] = useState<YearLevel>(1);
  const [departmentId, setDepartmentId] = useState<LotusDepartmentId>(DEFAULT_LOTUS_DEPARTMENT_ID);
  const [studentIdNumber, setStudentIdNumber] = useState('');
  const [idCardFile, setIdCardFile] = useState<File | null>(null);
  const [phone, setPhone] = useState('');
  const [studyGoal, setStudyGoal] = useState<string>('college_exams');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    if (user.facultyType === 'applied_health_lotus') {
      setFacultyType('applied_health_lotus');
      setUniversity(LOTUS_UNIVERSITY_NAME_AR);
      setDepartmentId(
        isActiveLotusDepartment(user.departmentId) || user.verificationStatus === 'verified'
          ? (user.departmentId || DEFAULT_LOTUS_DEPARTMENT_ID)
          : DEFAULT_LOTUS_DEPARTMENT_ID
      );
      if (user.studentIdNumber) setStudentIdNumber(user.studentIdNumber);
    } else if (user.university && user.university !== 'كلية الطب البشري') {
      const matched = resolveUniversityCurriculum(user.university);
      setUniversity(matched.id !== 'other' ? matched.nameAr : user.university);
    }
    if (user.yearLevel && user.yearLevel >= 1 && user.yearLevel <= 6) {
      setYearLevel(user.yearLevel);
    }
    if (user.phone) setPhone(user.phone);
    if (user.studyGoal) setStudyGoal(user.studyGoal);
  }, [user]);

  const selectedCurriculum = useMemo(() => resolveUniversityCurriculum(university), [university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (facultyType === 'medicine' && !university) {
      setError(isAr ? 'يرجى اختيار كليتك / جامعتك الطبية' : 'Please select your medical university');
      return;
    }

    if (facultyType === 'applied_health_lotus') {
      if (!studentIdNumber.trim()) {
        setError(
          isAr
            ? 'يرجى إدخال الرقم الجامعي الخاص بك بجامعة اللوتس'
            : 'Please enter your Lotus Student ID number'
        );
        return;
      }
      if (!idCardFile && !user?.studentIdCardPath) {
        setError(
          isAr
            ? 'التحقق الإلزامي يتطلب رفع صورة الكارنيه الجامعي قبل المتابعة'
            : 'Uploading your Lotus University student ID card image is mandatory'
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      let res: Response;
      if (facultyType === 'applied_health_lotus') {
        const formData = new FormData();
        formData.append('facultyType', 'applied_health_lotus');
        formData.append('university', LOTUS_UNIVERSITY_NAME_AR);
        formData.append('departmentId', departmentId);
        formData.append('yearLevel', String(yearLevel > 4 || yearLevel < 1 ? 1 : yearLevel));
        formData.append('studentIdNumber', studentIdNumber.trim());
        if (idCardFile) {
          formData.append('studentIdCard', idCardFile);
        } else if (user?.studentIdCardPath) {
          formData.append('studentIdCardPath', user.studentIdCardPath);
        }
        formData.append('phone', phone.trim());
        formData.append('studyGoal', studyGoal);

        res = await fetch('/api/auth/onboarding', {
          method: 'POST',
          body: formData,
        });
      } else {
        res = await fetch('/api/auth/onboarding', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            facultyType: 'medicine',
            university,
            yearLevel,
            phone: phone.trim(),
            studyGoal,
          }),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(
          isAr
            ? (data.error || 'فشل حفظ البيانات')
            : (data.errorEn || data.error || 'Failed to save profile')
        );
        setSubmitting(false);
        return;
      }

      if (data.user) {
        updateProfile(data.user);
      } else {
        updateProfile({
          facultyType,
          departmentId: facultyType === 'applied_health_lotus' ? departmentId : undefined,
          university: facultyType === 'applied_health_lotus' ? LOTUS_UNIVERSITY_NAME_AR : university,
          yearLevel,
          phone: phone.trim() || undefined,
          studyGoal,
          onboardingCompleted: true,
        });
      }
      await refreshSession();

      const targetUrl =
        data.redirectTo ||
        (facultyType === 'applied_health_lotus' && user?.verificationStatus !== 'verified'
          ? '/verification-pending'
          : `/subjects?year=${yearLevel}`);
      router.push(targetUrl);
    } catch {
      setError(isAr ? 'حدث خطأ غير متوقع أثناء حفظ البيانات' : 'An unexpected error occurred');
      setSubmitting(false);
    }
  };

  const displayName = user?.name || (isAr ? 'طالب' : 'Student');
  const displayEmail = user?.email || '';

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-teal-200/30 dark:bg-teal-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-primary-200/20 dark:bg-primary-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-teal-500 text-white shadow-lg shadow-teal-500/25 mb-4">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {facultyType === 'applied_health_lotus'
              ? isAr
                ? 'إعداد مسار العلوم الصحية — جامعة اللوتس بالمنيا'
                : 'Personalize Lotus Applied Health Sciences'
              : isAr
              ? 'تخصيص منهج كليتك بنظام 5+2'
              : 'Personalize Your 5+2 Medical Curriculum'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {isAr ? `أهلاً بك يا ${displayName}!` : `Welcome ${displayName}!`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            {isAr
              ? 'اختر الكلية والفرقة أولاً لضبط المقررات والملفات الدراسية ومواعيد الامتحانات تلقائياً.'
              : 'Choose your faculty and academic year to tailor courses, handouts, and schedules.'}
          </p>
          {displayEmail && (
            <p className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">{displayEmail}</p>
          )}
        </div>

        <div className="bg-white dark:bg-slate-800/95 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700/80 p-6 sm:p-9 backdrop-blur-sm">
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            <FacultyTrackSelector
              language={language}
              facultyType={facultyType}
              onFacultyTypeChange={setFacultyType}
              university={university}
              onUniversityChange={setUniversity}
              yearLevel={yearLevel}
              onYearLevelChange={setYearLevel}
              departmentId={departmentId}
              onDepartmentIdChange={setDepartmentId}
              studentIdNumber={studentIdNumber}
              onStudentIdNumberChange={setStudentIdNumber}
              idCardFile={idCardFile}
              onIdCardFileChange={setIdCardFile}
              existingIdCardPath={user?.studentIdCardPath}
              isIdentityLocked={user?.verificationStatus === 'verified'}
            />

            {/* Primary Study Goal */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                {isAr ? 'الهدف الدراسي الرئيسي' : 'Primary Study Goal'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STUDY_GOALS.filter((g) =>
                  facultyType === 'applied_health_lotus' ? g.id === 'college_exams' : true
                ).map((g) => {
                  const isSelected = studyGoal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setStudyGoal(g.id)}
                      className={`p-3.5 rounded-2xl border text-start transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-teal-500 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-xl">{g.icon}</span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {isAr ? g.titleAr : g.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {isAr ? g.descAr : g.descEn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phone / WhatsApp (Optional) */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  {isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp Number'}
                </span>
                <span className="text-xs font-normal text-slate-400">
                  ({isAr ? 'اختياري' : 'Optional'})
                </span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01xxxxxxxxx"
                dir="ltr"
                className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4 rounded-2xl text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all transform active:scale-[0.99] disabled:opacity-60 cursor-pointer ${
                  facultyType === 'applied_health_lotus'
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 shadow-indigo-500/25'
                    : 'bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 shadow-teal-500/25'
                }`}
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>🚀</span>
                    <span>
                      {facultyType === 'applied_health_lotus'
                        ? isAr
                          ? 'إرسال الكارنيه وحفظ البيانات للمراجعة'
                          : 'Submit ID Card & Complete Lotus Onboarding'
                        : isAr
                        ? `حفظ وبدء مذاكرة منهج ${selectedCurriculum.shortNameAr}`
                        : `Save & Open ${selectedCurriculum.shortNameEn} Curriculum`}
                    </span>
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
