'use client';

import React, { useMemo, useState, useEffect } from 'react';
import {
  compressImage,
  formatFileSize,
  ImageCompressionError,
} from '@/lib/utils/compressImage';
import {
  Building2,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Calendar,
  CreditCard,
  Upload,
  Lock,
  ShieldAlert,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import {
  subjects,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  formatYearLevelLabel,
  getSubjectShortLabel,
  ACTIVE_LOTUS_DEPARTMENTS,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  LOTUS_YEARS,
  LOTUS_UNIVERSITY_NAME_AR,
  LOTUS_UNIVERSITY_NAME_EN,
  LOTUS_CURRICULUM_SUBJECTS,
  getLotusSubjectsForStudent,
} from '@/lib/sample-data';
import {
  FacultyType,
  LotusDepartmentId,
  LotusYearLevel,
  YearLevel,
} from '@/lib/types';

const YEAR_ICONS: Record<YearLevel, string> = {
  1: '🧬',
  2: '🔬',
  3: '⚖️',
  4: '👶',
  5: '🩺',
  6: '👨‍⚕️',
};

interface FacultyTrackSelectorProps {
  language: 'ar' | 'en';
  facultyType: FacultyType;
  onFacultyTypeChange: (next: FacultyType) => void;
  university: string;
  onUniversityChange: (next: string) => void;
  yearLevel: YearLevel;
  onYearLevelChange: (next: YearLevel) => void;
  departmentId: LotusDepartmentId;
  onDepartmentIdChange: (next: LotusDepartmentId) => void;
  studentIdNumber: string;
  onStudentIdNumberChange: (next: string) => void;
  idCardFile: File | null;
  onIdCardFileChange: (file: File | null) => void;
  existingIdCardPath?: string;
  isIdentityLocked?: boolean;
  showIdUploadSection?: boolean;
}

export default function FacultyTrackSelector({
  language,
  facultyType,
  onFacultyTypeChange,
  university,
  onUniversityChange,
  yearLevel,
  onYearLevelChange,
  departmentId,
  onDepartmentIdChange,
  studentIdNumber,
  onStudentIdNumberChange,
  idCardFile,
  onIdCardFileChange,
  existingIdCardPath,
  isIdentityLocked = false,
  showIdUploadSection = true,
}: FacultyTrackSelectorProps) {
  const isAr = language === 'ar';

  const selectedCurriculum = useMemo(
    () => resolveUniversityCurriculum(university),
    [university]
  );

  const [isCompressingId, setIsCompressingId] = useState(false);
  const [compressionNote, setCompressionNote] = useState<string | null>(null);
  const [compressionError, setCompressionError] = useState<string | null>(null);

  const lotusPreviewUrl = useMemo(() => {
    if (!idCardFile) return null;
    return URL.createObjectURL(idCardFile);
  }, [idCardFile]);

  useEffect(() => {
    return () => {
      if (lotusPreviewUrl) URL.revokeObjectURL(lotusPreviewUrl);
    };
  }, [lotusPreviewUrl]);

  const getSubjectObjects = (ids: string[]) =>
    ids
      .map((id) => subjects.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const lotusSelectedCourses = useMemo(() => {
    const safeYear = (yearLevel >= 1 && yearLevel <= 4 ? yearLevel : 1) as LotusYearLevel;
    return getLotusSubjectsForStudent(departmentId, safeYear);
  }, [departmentId, yearLevel]);

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0] || null;
    e.target.value = '';
    if (!rawFile) return;

    setCompressionError(null);
    setCompressionNote(null);
    setIsCompressingId(true);

    try {
      const result = await compressImage(rawFile);
      onIdCardFileChange(result.file);
      if (result.wasCompressed) {
        setCompressionNote(
          isAr
            ? `تم الضغط تلقائياً: ${formatFileSize(result.originalSize)} ← ${formatFileSize(result.compressedSize)}`
            : `Auto-compressed: ${formatFileSize(result.originalSize)} → ${formatFileSize(result.compressedSize)}`
        );
      }
    } catch (err) {
      if (err instanceof ImageCompressionError) {
        setCompressionError(isAr ? err.messageAr : err.messageEn);
      } else {
        setCompressionError(
          isAr
            ? 'تعذّر معالجة الصورة. يرجى اختيار صورة JPG أو PNG أو WEBP صالحة.'
            : 'Unable to process image. Please select a valid JPG, PNG, or WEBP photo.'
        );
      }
    } finally {
      setIsCompressingId(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* STEP 1: Faculty Track Switcher */}
      <div>
        <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-1.5">
          <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>
            {isAr ? '1. اختر الكلية والمسار الأكاديمي:' : '1. Select Your Faculty & Academic Track:'}
          </span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Option 1: Human Medicine */}
          <button
            type="button"
            disabled={isIdentityLocked}
            onClick={() => onFacultyTypeChange('medicine')}
            className={`p-4 rounded-2xl border text-start transition-all flex flex-col justify-between cursor-pointer disabled:opacity-60 ${
              facultyType === 'medicine'
                ? 'border-teal-500 dark:border-teal-400 bg-teal-50/80 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🩺</span>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {isAr ? 'كلية الطب البشري' : 'Human Medicine'}
                  </div>
                  <div className="text-[10px] font-bold text-teal-600 dark:text-teal-400">
                    {isAr ? 'السنوات الدراسية (1–5) والامتياز' : 'Years 1–5 & Internship'}
                  </div>
                </div>
              </div>
              {facultyType === 'medicine' && (
                <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              {isAr
                ? 'مناهج الجامعات المصرية • السنوات 1–5 والامتياز واختبارات المعادلة (EMLE / USMLE).'
                : 'Years 1–5 & Internship • Egyptian Medical Curricula & EMLE / USMLE.'}
            </p>
          </button>

          {/* Option 2: Applied Health Sciences — Lotus University in Minya */}
          <button
            type="button"
            disabled={isIdentityLocked}
            onClick={() => {
              onFacultyTypeChange('applied_health_lotus');
              onUniversityChange(LOTUS_UNIVERSITY_NAME_AR);
              if (!ACTIVE_LOTUS_DEPARTMENTS.some((d) => d.id === departmentId)) {
                onDepartmentIdChange(DEFAULT_LOTUS_DEPARTMENT_ID);
              }
              if (yearLevel > 4 || yearLevel < 1) {
                onYearLevelChange(1);
              }
            }}
            className={`p-4 rounded-2xl border text-start transition-all flex flex-col justify-between cursor-pointer disabled:opacity-60 ${
              facultyType === 'applied_health_lotus'
                ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20 shadow-sm'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔬</span>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {isAr
                      ? 'كلية تكنولوجيا العلوم الصحية التطبيقية'
                      : 'Applied Health Sciences Technology'}
                  </div>
                  <div className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                    <span>🏛️</span>
                    <span>
                      {isAr
                        ? 'برنامج جامعة اللوتس بالمنيا'
                        : 'Lotus University Program'}
                    </span>
                  </div>
                </div>
              </div>
              {facultyType === 'applied_health_lotus' && (
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              {isAr
                ? ACTIVE_LOTUS_DEPARTMENTS.length === 1
                  ? `4 فرق دراسية • ${ACTIVE_LOTUS_DEPARTMENTS[0].nameAr} — يتطلب توثيق الهوية الجامعية.`
                  : '4 فرق دراسية — يتطلب توثيق الهوية الجامعية.'
                : ACTIVE_LOTUS_DEPARTMENTS.length === 1
                ? `4 Academic Years • ${ACTIVE_LOTUS_DEPARTMENTS[0].nameEn} — University ID Verification required.`
                : '4 Academic Years — University ID Verification required.'}
            </p>
          </button>
        </div>
      </div>

      {/* TRACK A: MEDICINE */}
      {facultyType === 'medicine' ? (
        <>
          <div className="p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-800/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{isAr ? '2. اختر جامعتك / كلية الطب:' : '2. Select Your Faculty of Medicine:'}</span>
              </label>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-600 text-white shadow-xs">
                {isAr ? selectedCurriculum.badgeAr : selectedCurriculum.badgeEn}
              </span>
            </div>

            <select
              value={university}
              onChange={(e) => onUniversityChange(e.target.value)}
              className="w-full py-3 px-3.5 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs sm:text-sm font-bold focus:ring-2 focus:ring-teal-500 outline-none cursor-pointer"
            >
              {UNIVERSITY_CURRICULA.map((u) => (
                <option key={u.id} value={u.nameAr}>
                  {isAr ? u.nameAr : u.nameEn}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
              <span>{isAr ? selectedCurriculum.bylawNameAr : selectedCurriculum.bylawNameEn}</span>
              <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300 font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? `امتحانات: ${selectedCurriculum.schedule.semester1Final.windowAr} • ${selectedCurriculum.schedule.semester2Final.windowAr}`
                    : `Finals: ${selectedCurriculum.schedule.semester1Final.windowEn} • ${selectedCurriculum.schedule.semester2Final.windowEn}`}
                </span>
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span>
                {isAr
                  ? `3. اختر الفرقة الدراسية أو مسار الامتياز (${selectedCurriculum.shortNameAr}):`
                  : `3. Select Academic Year or Internship (${selectedCurriculum.shortNameEn}):`}
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {([1, 2, 3, 4, 5, 6] as YearLevel[]).map((lvl) => {
                const yrCurr = selectedCurriculum.years[lvl];
                const yrSubjects = getSubjectObjects(yrCurr.subjects);
                const isSelected = yearLevel === lvl;

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => onYearLevelChange(lvl)}
                    className={`p-3 rounded-2xl border text-start transition-all flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'border-teal-500 dark:border-teal-400 bg-teal-50/80 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-lg">{YEAR_ICONS[lvl]}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                            {formatYearLevelLabel(lvl, language)}
                          </span>
                        </div>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 leading-snug mb-2 line-clamp-2">
                        {isAr ? yrCurr.modulesSummaryAr : yrCurr.modulesSummaryEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                      {yrSubjects.slice(0, 4).map((sub) => (
                        <span
                          key={sub.id}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          <span>{sub.icon}</span>
                          <span>{getSubjectShortLabel(sub, language)}</span>
                        </span>
                      ))}
                      {yrSubjects.length > 4 && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 text-[10px] font-bold">
                          <span dir="ltr" className="inline-block">+{yrSubjects.length - 4}</span>
                          <span>{isAr ? 'تخصصات' : 'more'}</span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        /* TRACK B: LOTUS APPLIED HEALTH SCIENCES */
        <div className="space-y-4">
          {/* Locked University Banner */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                  {isAr ? LOTUS_UNIVERSITY_NAME_AR : LOTUS_UNIVERSITY_NAME_EN}
                </div>
                <div className="text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">
                  {isAr
                    ? 'المسار الأكاديمي المعتمد — 4 فرق دراسية'
                    : 'Accredited Academic Track • 4 Academic Years'}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold shadow-xs">
              <Sparkles className="w-3 h-3" />
              <span>{isAr ? 'برنامج جامعة اللوتس بالمنيا' : 'Lotus University Program'}</span>
            </span>
          </div>

          {/* Active Lotus Department(s) */}
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <span>🩻</span>
              <span>
                {ACTIVE_LOTUS_DEPARTMENTS.length === 1
                  ? isAr
                    ? '2. التخصص الأكاديمي:'
                    : '2. Academic Department:'
                  : isAr
                  ? '2. اختر التخصص الأكاديمي:'
                  : '2. Select Academic Department:'}
              </span>
            </label>
            <div className={`grid grid-cols-1 ${ACTIVE_LOTUS_DEPARTMENTS.length > 1 ? 'sm:grid-cols-2' : ''} gap-2.5`}>
              {ACTIVE_LOTUS_DEPARTMENTS.map((dept) => {
                const selected = departmentId === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    disabled={isIdentityLocked}
                    onClick={() => onDepartmentIdChange(dept.id)}
                    className={`p-3.5 rounded-2xl border text-start transition-all flex items-start justify-between gap-2 cursor-pointer disabled:opacity-60 ${
                      selected
                        ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-xl mt-0.5">{dept.icon}</span>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                          {isAr ? dept.nameAr : dept.nameEn}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {isAr ? dept.shortNameAr : dept.shortNameEn}
                        </div>
                      </div>
                    </div>
                    {selected && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Academic Years Only (Year 1 -> Year 4 Credit Hours) */}
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>
                {isAr
                  ? '3. اختر الفرقة الدراسية:'
                  : '3. Select Academic Year:'}
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LOTUS_YEARS.map((yr) => {
                const isSelected = yearLevel === yr.year;
                const yrSubjects = LOTUS_CURRICULUM_SUBJECTS.filter(
                  (s) =>
                    s.yearLevel === yr.year &&
                    (yr.year === 1 ? s.departmentId === 'shared' : s.departmentId === departmentId)
                );

                return (
                  <button
                    key={yr.year}
                    type="button"
                    onClick={() => onYearLevelChange(yr.year)}
                    className={`p-3 rounded-2xl border text-start transition-all flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                          {isAr ? yr.titleAr : yr.titleEn}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 leading-snug mb-2">
                        {isAr ? yr.subtitleAr : yr.subtitleEn}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                      {yrSubjects.slice(0, 3).map((sub) => (
                        <span
                          key={sub.id}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          <span>{sub.icon}</span>
                          <span>{isAr ? sub.nameAr : sub.nameEn}</span>
                        </span>
                      ))}
                      {yrSubjects.length > 3 && (
                        <span
                          dir="ltr"
                          className="inline-block px-1.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 text-[10px] font-bold"
                        >
                          +{yrSubjects.length - 3}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              {isAr
                ? `${lotusSelectedCourses.length} مقررات أكاديمية مخصصة لفرقتك الدراسية.`
                : `${lotusSelectedCourses.length} academic courses tailored to your year.`}
            </p>
          </div>

          {/* Mandatory University ID Verification Section */}
          {showIdUploadSection && (
            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300/80 dark:border-amber-800/60 space-y-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {isAr
                      ? '4. توثيق الهوية الجامعية — جامعة اللوتس'
                      : '4. University ID Verification — Lotus University'}
                  </h4>
                  <p className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5 leading-relaxed">
                    {isAr
                      ? 'لإتمام التسجيل، يرجى إدخال الرقم الجامعي ورفع صورة واضحة للبطاقة الجامعية (تُضغط الصور تلقائياً لتسريع الرفع حتى 15 ميجابايت). تُحفظ الصورة في مخزن خاص مشفّر لأغراض التوثيق الأكاديمي فقط.'
                      : 'Registration requires your University ID number and a clear photo of your University ID (camera photos up to 15 MB are auto-compressed for fast upload). Stored in private encrypted storage strictly for academic verification.'}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  {isAr ? 'الرقم الجامعي *' : 'University ID Number *'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <CreditCard className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    disabled={isIdentityLocked}
                    value={studentIdNumber}
                    onChange={(e) => onStudentIdNumberChange(e.target.value)}
                    placeholder={isAr ? 'مثال: 202401458' : 'e.g. 202401458'}
                    dir="ltr"
                    required
                    className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs sm:text-sm font-mono focus:ring-2 focus:ring-indigo-500 disabled:opacity-60`}
                  />
                </div>
              </div>

              {!isIdentityLocked && (
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                    {isAr ? 'صورة البطاقة الجامعية *' : 'University ID Photo *'}
                  </label>

                  {isCompressingId ? (
                    <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 flex items-center justify-center gap-2.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      <div className="w-4 h-4 border-2 border-indigo-500/30 border-t-indigo-600 rounded-full animate-spin shrink-0" />
                      <span>
                        {isAr
                          ? 'يتم ضغط الصورة تلقائياً لتسريع الرفع...'
                          : 'Compressing image automatically for faster upload...'}
                      </span>
                    </div>
                  ) : lotusPreviewUrl && idCardFile ? (
                    <div className="relative rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 p-3 flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lotusPreviewUrl}
                        alt="Student ID Preview"
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-14 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {idCardFile.name}
                        </div>
                        <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                          {compressionNote || `${formatFileSize(idCardFile.size)} • ${isAr ? 'جاهز للرفع الآمن' : 'Ready for secure upload'}`}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onIdCardFileChange(null);
                          setCompressionNote(null);
                        }}
                        className="p-1.5 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 hover:bg-red-100 cursor-pointer"
                        title={isAr ? 'إزالة الصورة' : 'Remove image'}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-amber-300 dark:border-amber-700 bg-white/80 dark:bg-slate-900/70 hover:bg-amber-50/50 dark:hover:bg-slate-800 cursor-pointer transition-all text-center">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                        {existingIdCardPath ? (
                          <ImageIcon className="w-5 h-5" />
                        ) : (
                          <Upload className="w-5 h-5" />
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {existingIdCardPath
                          ? isAr
                            ? 'تم رفع البطاقة الجامعية مسبقاً — اضغط لاستبدال الصورة'
                            : 'University ID on file — click to replace'
                          : isAr
                          ? 'اضغط هنا لالتقاط أو اختيار صورة البطاقة الجامعية'
                          : 'Click to upload a photo of your University ID'}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {isAr
                          ? 'JPG, PNG, WEBP • ضغط تلقائي ذكي (حتى 15 ميجابايت)'
                          : 'JPG, PNG, WEBP • Auto-compressed (up to 15 MB)'}
                      </div>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFilePick}
                        className="hidden"
                      />
                    </label>
                  )}
                  {compressionError && (
                    <p className="mt-1.5 text-[11px] font-semibold text-red-600 dark:text-red-400">
                      {compressionError}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
