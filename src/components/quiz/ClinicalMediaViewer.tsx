'use client';

import React, { useState, useMemo } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
  X,
  Eye,
  EyeOff,
  Sparkles,
  Info,
  Activity,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn, sanitizeSafeUrl } from '@/lib/utils';
import { Question } from '@/lib/types';

export type DiagnosticType =
  | 'external'
  | 'ecg_stemi'
  | 'ecg_afib'
  | 'cxr_pneumothorax'
  | 'histology_reed_sternberg';

interface ClinicalMediaViewerProps {
  question: Question;
  isRevealed?: boolean;
  language?: string;
  className?: string;
}

/**
 * Intelligent detector for diagnostic media based on question imageUrl,
 * vignette text, course, and clinical keywords.
 */
export function detectDiagnosticType(question?: Question): DiagnosticType | null {
  if (!question) return null;
  if (question.imageUrl) return 'external';

  const qAny = question as any;
  const textToScan = [
    question.text || '',
    question.textEn || '',
    question.textAr || '',
    question.question_en || '',
    question.question_ar || '',
    question.explanation || '',
    question.explanationEn || '',
    question.explanationAr || '',
    qAny.title || '',
    qAny.vignette || '',
    ...(question.tags || []),
  ]
    .join(' ')
    .toLowerCase();

  // 1. ECG STEMI
  if (
    textToScan.includes('st-elevation') ||
    textToScan.includes('st elevation') ||
    textToScan.includes('stemi') ||
    (textToScan.includes('ecg') && (textToScan.includes('lead ii') || textToScan.includes('inferior wall') || textToScan.includes('myocardial infarction')))
  ) {
    return 'ecg_stemi';
  }

  // 2. ECG Atrial Fibrillation
  if (
    textToScan.includes('atrial fibrillation') ||
    textToScan.includes('afib') ||
    (textToScan.includes('irregularly irregular') && (textToScan.includes('rhythm') || textToScan.includes('ecg')))
  ) {
    return 'ecg_afib';
  }

  // 3. Tension Pneumothorax CXR
  if (
    textToScan.includes('tension pneumothorax') ||
    (textToScan.includes('pneumothorax') && (textToScan.includes('cxr') || textToScan.includes('chest x-ray') || textToScan.includes('radiograph'))) ||
    (textToScan.includes('tracheal deviation') && textToScan.includes('chest')) ||
    (textToScan.includes('absent breath sounds') && (textToScan.includes('hyperresonant') || textToScan.includes('cxr')))
  ) {
    return 'cxr_pneumothorax';
  }

  // 4. Reed-Sternberg Cell / Hodgkin Lymphoma Histology
  if (
    textToScan.includes('reed-sternberg') ||
    textToScan.includes('reed sternberg') ||
    textToScan.includes('owl-eye') ||
    textToScan.includes('owl eye') ||
    (textToScan.includes('hodgkin') && (textToScan.includes('biopsy') || textToScan.includes('lymph node') || textToScan.includes('histology')))
  ) {
    return 'histology_reed_sternberg';
  }

  // 5. Generic ECG keyword fallback
  if (textToScan.includes('12-lead ecg') || textToScan.includes('electrocardiogram') || textToScan.includes('ecg strip')) {
    return 'ecg_stemi';
  }

  // 6. Generic CXR keyword fallback
  if (textToScan.includes('chest radiograph') || textToScan.includes('chest x-ray') || textToScan.includes('cxr')) {
    return 'cxr_pneumothorax';
  }

  // 7. Generic Histology keyword fallback
  if (textToScan.includes('biopsy') && (textToScan.includes('microscopy') || textToScan.includes('histopathology'))) {
    return 'histology_reed_sternberg';
  }

  return null;
}

export default function ClinicalMediaViewer({
  question,
  isRevealed = false,
  language = 'ar',
  className = '',
}: ClinicalMediaViewerProps) {
  const diagnosticType = useMemo(() => detectDiagnosticType(question), [question]);

  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showFindings, setShowFindings] = useState<boolean>(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [isNotesExpanded, setIsNotesExpanded] = useState<boolean>(true);

  if (!diagnosticType) return null;

  const isArabic = language === 'ar';

  // Toggle findings button handler
  const toggleFindings = () => setShowFindings((prev) => !prev);
  const zoomIn = () => setZoomLevel((prev) => Math.min(2.5, prev + 0.25));
  const zoomOut = () => setZoomLevel((prev) => Math.max(0.75, prev - 0.25));
  const resetZoom = () => setZoomLevel(1);

  // Metadata per diagnostic type
  const meta = {
    external: {
      titleAr: 'صورة الفحص السريري المرفقة',
      titleEn: 'Clinical Diagnostic Image',
      badgeAr: 'صورة فحص',
      badgeEn: 'Clinical Media',
      icon: '🖼️',
      findingHeadingAr: 'العلامة السريرية المرفقة بالصورة',
      findingHeadingEn: 'Clinical Findings on Image',
      findingDetailsAr: 'قم بفحص معالم الصورة بعناية ومقارنتها بالتاريخ المرضي والخيارات المتاحة.',
      findingDetailsEn: 'Carefully inspect image features and correlate them with patient history and lab work.',
    },
    ecg_stemi: {
      titleAr: 'تخطيط قلب تشخيصي (12-Lead Diagnostic ECG — Inferior STEMI)',
      titleEn: '12-Lead Diagnostic ECG — Acute Inferior STEMI',
      badgeAr: 'رسم قلب (ECG)',
      badgeEn: '12-Lead ECG',
      icon: '🩻',
      findingHeadingAr: 'العلامة المرضية: ارتفاع حاد في مقطع ST (ST-Elevation)',
      findingHeadingEn: 'Diagnostic Sign: Acute ST-Segment Elevation',
      findingDetailsAr:
        'ارتفاع مقطع ST لأكثر من 2 مم في الاتجاهات السفلية (Leads II, III, aVF) مع انخفاض متبادل (Reciprocal ST Depression) في Leads I و aVL. تشير إلى احتشاء حاد في الجدار السفلي لعضلة القلب وتأثر الشريان التاجي الأيمن (Right Coronary Artery - RCA).',
      findingDetailsEn:
        'Convex ST-segment elevation >2 mm in inferior leads (II, III, aVF) with reciprocal ST-depression in leads I and aVL. Diagnostic of acute transmural inferior myocardial infarction (RCA occlusion).',
    },
    ecg_afib: {
      titleAr: 'تخطيط قلب تشخيصي (Rhythm Strip — Atrial Fibrillation)',
      titleEn: 'Diagnostic Rhythm Strip — Atrial Fibrillation',
      badgeAr: 'رسم قلب (ECG)',
      badgeEn: 'ECG Rhythm',
      icon: '🩻',
      findingHeadingAr: 'العلامة المرضية: غياب موجات P وتفاوت غير منتظم (Irregularly Irregular R-R)',
      findingHeadingEn: 'Diagnostic Sign: Absent P Waves & Irregularly Irregular R-R',
      findingDetailsAr:
        'غياب كامل لموجات P المنظمة واستبدالها بتموجات قاعدية سريعة غير منتظمة (f-waves) مع فترات R-R متفاوتة عشوائياً. تشير إلى رجفان أذيني حاد/مزمن يستوجب تقييم خطر التجلط بمقياس CHA₂DS₂-VASc.',
      findingDetailsEn:
        'Complete absence of discrete P-waves replaced by chaotic fibrillatory waves (f-waves) and irregularly irregular R-R intervals. Hallmarks of Atrial Fibrillation requiring rate control and CHA₂DS₂-VASc anticoagulation assessment.',
    },
    cxr_pneumothorax: {
      titleAr: 'أشعة سينية على الصدر (Diagnostic CXR — Tension Pneumothorax)',
      titleEn: 'Diagnostic Chest Radiograph (CXR) — Tension Pneumothorax',
      badgeAr: 'أشعة صدر (CXR)',
      badgeEn: 'Chest X-Ray',
      icon: '🩻',
      findingHeadingAr: 'العلامة المرضية: انحراف القصبة الهوائية وسواد مفرط بدون تروية (Tracheal Deviation & Hyperlucency)',
      findingHeadingEn: 'Diagnostic Sign: Contralateral Tracheal Shift & Hyperlucent Hemithorax',
      findingDetailsAr:
        'سواد شديد (Hyperlucency) في النصف الصدري مع غياب كامل للعلامات الوعائية الرئوية، هبوط الحجاب الحاجز، وانحراف واضح للقصبة الهوائية والمنصف إلى الجانب السليم المقابل. حالة طوارئ إكلينيكية تهدد الحياة وتستلزم فك الضغط بالإبرة فوراً (Needle Decompression).',
      findingDetailsEn:
        'Profound hyperlucency devoid of broncho-vascular markings, flattened hemidiaphragm, and marked deviation of the trachea and mediastinum away from the affected side. A life-threatening surgical emergency requiring immediate needle thoracostomy.',
    },
    histology_reed_sternberg: {
      titleAr: 'فحص مجهري وخزعة نسيجية (Histopathology — Reed-Sternberg Owl-Eye Cells)',
      titleEn: 'Histopathology Biopsy — Reed-Sternberg Owl-Eye Cell (Hodgkin Lymphoma)',
      badgeAr: 'هستوباثولوجي (Biopsy)',
      badgeEn: 'Histology',
      icon: '🔬',
      findingHeadingAr: 'العلامة المرضية: خلايا ريد-شتيرنبرغ عملاقة بعين البومة (Classic Owl-Eye Nuclei)',
      findingHeadingEn: 'Diagnostic Sign: Binucleated Reed-Sternberg Cells with Owl-Eye Nucleoli',
      findingDetailsAr:
        'خلية ورمية عملاقة ثنائية أو متعددة النوى (Binucleated giant cell) بداخلها نويات بارزة حمراء (Eosinophilic inclusion-like nucleoli) محاطة بهالة فاتحة شفافة تعطي مظهر "عيني البومة" الكلاسيكي. العلامة الباثولوجية المميزة لسرطان الغدد الليمفاوية هودجكين (Hodgkin Lymphoma - CD15+ / CD30+).',
      findingDetailsEn:
        'Classic binucleated or bilobed giant Reed-Sternberg cell with mirror-image prominent eosinophilic inclusion-like nucleoli surrounded by a clear halo ("owl-eyes"). Pathognomonic for Hodgkin Lymphoma (immunoreactive for CD15 and CD30).',
    },
  }[diagnosticType];

  return (
    <div
      className={cn(
        'mb-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white overflow-hidden shadow-lg transition-all',
        className
      )}
    >
      {/* Header Bar */}
      <div className="px-4 py-3 bg-slate-800/90 border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg">{meta.icon}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                {isArabic ? meta.badgeAr : meta.badgeEn}
              </span>
              <span className="text-xs text-slate-400 font-mono">12-Lead Diagnostic Viewer</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-[280px] sm:max-w-md mt-0.5">
              {isArabic ? meta.titleAr : meta.titleEn}
            </h4>
          </div>
        </div>

        {/* Toolbar buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Toggle Findings Button */}
          <button
            type="button"
            onClick={toggleFindings}
            className={cn(
              'px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border shadow-xs',
              showFindings
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-amber-500/30 ring-2 ring-amber-400/40'
                : 'bg-slate-700/80 hover:bg-slate-700 text-amber-300 border-slate-600'
            )}
            title={
              showFindings
                ? isArabic
                  ? 'إخفاء العلامات التشخيصية'
                  : 'Hide Key Findings'
                : isArabic
                ? 'إظهار العلامات التشخيصية السريرية'
                : 'Reveal Key Findings'
            }
          >
            {showFindings ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {showFindings
                ? isArabic
                  ? 'إخفاء العلامات'
                  : 'Hide Findings'
                : isArabic
                ? '👁️ إظهار العلامات التشخيصية'
                : '👁️ Reveal Findings'}
            </span>
          </button>

          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center bg-slate-800 rounded-lg border border-slate-700 p-0.5">
            <button
              type="button"
              onClick={zoomOut}
              className="p-1 hover:bg-slate-700 rounded text-slate-300 hover:text-white transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              className="px-1.5 text-[10px] font-mono text-slate-400 hover:text-white"
              title="Reset Zoom"
            >
              {Math.round(zoomLevel * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              className="p-1 hover:bg-slate-700 rounded text-slate-300 hover:text-white transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fullscreen Modal trigger */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="p-1.5 rounded-lg bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 transition-colors"
            title={isArabic ? 'تكبير كامل الشاشة (Fullscreen)' : 'Fullscreen Lightbox'}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Canvas / Visual Graphic View */}
      <div className="relative bg-black flex items-center justify-center overflow-hidden min-h-[220px] sm:min-h-[280px] p-2 select-none">
        <div
          className="transition-transform duration-200 ease-out origin-center flex items-center justify-center w-full"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {diagnosticType === 'external' && sanitizeSafeUrl(question.imageUrl) ? (
            <img
              src={sanitizeSafeUrl(question.imageUrl)!}
              alt={question.text || 'Clinical Diagnostic Media'}
              loading="lazy"
              decoding="async"
              className="max-h-[340px] w-auto object-contain rounded-lg"
            />
          ) : diagnosticType === 'ecg_stemi' ? (
            <SvgEcgStemi showFindings={showFindings} isArabic={isArabic} />
          ) : diagnosticType === 'ecg_afib' ? (
            <SvgEcgAfib showFindings={showFindings} isArabic={isArabic} />
          ) : diagnosticType === 'cxr_pneumothorax' ? (
            <SvgCxrPneumothorax showFindings={showFindings} isArabic={isArabic} />
          ) : (
            <SvgHistologyReedSternberg showFindings={showFindings} isArabic={isArabic} />
          )}
        </div>

        {/* Floating Finding Callout Pill when findings active */}
        {showFindings && (
          <div className="absolute top-3 left-3 right-3 sm:right-auto sm:max-w-md pointer-events-none animate-sleek-in z-20">
            <div className="p-2.5 rounded-xl bg-amber-500/90 text-slate-950 font-black text-xs shadow-lg backdrop-blur-md flex items-center gap-2 border border-amber-300">
              <Sparkles className="w-4 h-4 shrink-0 text-slate-950 animate-pulse" />
              <span>{isArabic ? meta.findingHeadingAr : meta.findingHeadingEn}</span>
            </div>
          </div>
        )}
      </div>

      {/* Diagnostic Findings Explanation Accordion */}
      {showFindings && (
        <div className="p-3 sm:p-4 bg-slate-950/90 border-t border-slate-800 animate-fade-in">
          <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsNotesExpanded(!isNotesExpanded)}>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-extrabold text-xs sm:text-sm text-amber-300">
                {isArabic ? meta.findingHeadingAr : meta.findingHeadingEn}
              </span>
            </div>
            <button type="button" className="text-slate-400 hover:text-white p-1">
              {isNotesExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {isNotesExpanded && (
            <p className="text-xs text-slate-300 leading-relaxed mt-2 pl-6">
              {isArabic ? meta.findingDetailsAr : meta.findingDetailsEn}
            </p>
          )}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col p-4 animate-fade-in">
          {/* Top Lightbox Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-white">
            <div className="flex items-center gap-2">
              <span className="text-xl">{meta.icon}</span>
              <span className="font-black text-sm sm:text-base">{isArabic ? meta.titleAr : meta.titleEn}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleFindings}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border',
                  showFindings
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-amber-300 border-slate-700'
                )}
              >
                {showFindings ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {showFindings
                    ? isArabic
                      ? 'إخفاء العلامات'
                      : 'Hide Findings'
                    : isArabic
                    ? 'إظهار العلامات'
                    : 'Reveal Findings'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Lightbox Canvas Area */}
          <div className="flex-1 overflow-auto flex items-center justify-center p-4">
            <div className="max-w-4xl w-full flex items-center justify-center">
              {diagnosticType === 'external' && sanitizeSafeUrl(question.imageUrl) ? (
                <img
                  src={sanitizeSafeUrl(question.imageUrl)!}
                  alt={question.text || 'Clinical Diagnostic Media'}
                  decoding="async"
                  className="max-h-[80vh] w-auto object-contain rounded-xl shadow-2xl"
                />
              ) : diagnosticType === 'ecg_stemi' ? (
                <SvgEcgStemi showFindings={showFindings} isArabic={isArabic} />
              ) : diagnosticType === 'ecg_afib' ? (
                <SvgEcgAfib showFindings={showFindings} isArabic={isArabic} />
              ) : diagnosticType === 'cxr_pneumothorax' ? (
                <SvgCxrPneumothorax showFindings={showFindings} isArabic={isArabic} />
              ) : (
                <SvgHistologyReedSternberg showFindings={showFindings} isArabic={isArabic} />
              )}
            </div>
          </div>

          {/* Lightbox Footer Findings Details */}
          {showFindings && (
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-white text-xs max-w-3xl mx-auto mb-2">
              <div className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>{isArabic ? meta.findingHeadingAr : meta.findingHeadingEn}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {isArabic ? meta.findingDetailsAr : meta.findingDetailsEn}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * 1. STEMI ST-Elevation ECG (Inferior Wall STEMI)
 */
function SvgEcgStemi({ showFindings, isArabic }: { showFindings: boolean; isArabic: boolean }) {
  return (
    <div className="relative w-full max-w-2xl bg-[#fff2f2] dark:bg-[#1a0f0f] rounded-xl overflow-hidden border border-rose-300/40 p-3 shadow-inner">
      {/* ECG Pink Grid Pattern */}
      <svg className="w-full h-auto min-h-[220px]" viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="smallGridStemi" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#fca5a5" strokeWidth="0.4" strokeOpacity="0.45" />
          </pattern>
          <pattern id="largeGridStemi" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="url(#smallGridStemi)" />
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f87171" strokeWidth="0.8" strokeOpacity="0.7" />
          </pattern>
        </defs>

        {/* Grid Background */}
        <rect width="600" height="240" fill="url(#largeGridStemi)" />

        {/* Lead Calibration Bar */}
        <path d="M 15 120 L 25 120 L 25 70 L 35 70 L 35 120 L 45 120" fill="none" stroke="#0f172a" strokeWidth="1.8" />
        <text x="18" y="140" fontSize="9" fontWeight="bold" fill="#64748b" fontFamily="monospace">
          10mm/mV
        </text>

        {/* Lead Labels */}
        <text x="50" y="30" fontSize="12" fontWeight="bold" fill="#0f172a" className="dark:fill-slate-100">
          Lead I (Reciprocal ST Dep)
        </text>
        <text x="320" y="30" fontSize="12" fontWeight="bold" fill="#b91c1c" className="dark:fill-rose-400">
          Lead II (ST Elevation &gt;2mm) ★
        </text>
        <text x="50" y="150" fontSize="12" fontWeight="bold" fill="#0f172a" className="dark:fill-slate-100">
          Lead aVL (ST Dep)
        </text>
        <text x="320" y="150" fontSize="12" fontWeight="bold" fill="#b91c1c" className="dark:fill-rose-400">
          Lead III / aVF (ST Elevation) ★
        </text>

        {/* Lead I: Reciprocal ST depression waveform */}
        <path
          d="M 50 65 L 70 65 Q 75 63 78 65 L 82 72 L 86 45 L 90 70 L 95 72 L 120 72 Q 130 65 140 65 L 170 65 Q 175 63 178 65 L 182 72 L 186 45 L 190 70 L 195 72 L 220 72 Q 230 65 240 65 L 280 65"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
          className="dark:stroke-slate-200"
        />

        {/* Lead II: Classic Convex Tombstone ST-segment Elevation */}
        <path
          d="M 320 65 L 340 65 Q 345 63 348 65 L 352 70 L 356 35 L 360 62 L 364 50 Q 375 42 390 44 L 400 65 L 430 65 Q 435 63 438 65 L 442 70 L 446 35 L 450 62 L 454 50 Q 465 42 480 44 L 490 65 L 560 65"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="2.3"
          strokeLinejoin="round"
          className="dark:stroke-rose-400"
        />

        {/* Lead aVL: Reciprocal ST depression waveform */}
        <path
          d="M 50 185 L 70 185 Q 75 183 78 185 L 82 192 L 86 165 L 90 190 L 95 192 L 120 192 Q 130 185 140 185 L 170 185 Q 175 183 178 185 L 182 192 L 186 165 L 190 190 L 195 192 L 220 192 Q 230 185 240 185 L 280 185"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
          className="dark:stroke-slate-200"
        />

        {/* Lead III / aVF: ST Elevation Waveform */}
        <path
          d="M 320 185 L 340 185 Q 345 183 348 185 L 352 190 L 356 155 L 360 182 L 364 170 Q 375 162 390 164 L 400 185 L 430 185 Q 435 183 438 185 L 442 190 L 446 155 L 450 182 L 454 170 Q 465 162 480 164 L 490 185 L 560 185"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="2.3"
          strokeLinejoin="round"
          className="dark:stroke-rose-400"
        />

        {/* Annotated Findings Overlay */}
        {showFindings && (
          <g className="animate-pulse">
            {/* Lead II ST Callout */}
            <circle cx="378" cy="48" r="14" fill="#fbbf24" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="2" />
            <line x1="378" y1="34" x2="378" y2="15" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="360" y="2" width="130" height="18" rx="4" fill="#f59e0b" />
            <text x="365" y="14" fontSize="9" fontWeight="bold" fill="#0f172a">
              ST-Elevation &gt; 2.5 mm
            </text>

            {/* Reciprocal ST Depression Callout in Lead I */}
            <circle cx="107" cy="72" r="12" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="2" />
            <line x1="107" y1="84" x2="107" y2="102" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="50" y="98" width="140" height="18" rx="4" fill="#0284c7" />
            <text x="55" y="110" fontSize="9" fontWeight="bold" fill="#ffffff">
              Reciprocal ST-Depression
            </text>
          </g>
        )}
      </svg>
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-1 px-1">
        <span>Speed: 25 mm/s</span>
        <span className="font-bold text-rose-700 dark:text-rose-400">Diagnosis: Inferior STEMI (RCA)</span>
        <span>Filter: 0.05-150 Hz</span>
      </div>
    </div>
  );
}

/**
 * 2. Atrial Fibrillation ECG
 */
function SvgEcgAfib({ showFindings, isArabic }: { showFindings: boolean; isArabic: boolean }) {
  return (
    <div className="relative w-full max-w-2xl bg-[#fff2f2] dark:bg-[#1a0f0f] rounded-xl overflow-hidden border border-rose-300/40 p-3 shadow-inner">
      <svg className="w-full h-auto min-h-[200px]" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="smallGridAfib" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#fca5a5" strokeWidth="0.4" strokeOpacity="0.45" />
          </pattern>
          <pattern id="largeGridAfib" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="url(#smallGridAfib)" />
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f87171" strokeWidth="0.8" strokeOpacity="0.7" />
          </pattern>
        </defs>

        <rect width="600" height="200" fill="url(#largeGridAfib)" />

        {/* Lead Label */}
        <text x="20" y="30" fontSize="12" fontWeight="bold" fill="#0f172a" className="dark:fill-slate-100">
          Lead II Continuous Rhythm Strip — Atrial Fibrillation
        </text>

        {/* Irregularly irregular R-R intervals with fibrillating baseline (f-waves) and NO P-waves */}
        <path
          d="
            M 20 100
            Q 25 98 30 102 T 40 99 T 50 102 T 60 98 T 70 101
            L 73 105 L 77 40 L 81 110 L 85 100 Q 95 90 105 100
            Q 115 98 125 102 T 135 99 T 145 102
            L 148 105 L 152 40 L 156 110 L 160 100 Q 170 90 180 100
            Q 190 98 200 102 T 215 99 T 230 102 T 245 98 T 260 101 T 275 99
            L 278 105 L 282 40 L 286 110 L 290 100 Q 300 90 310 100
            Q 320 98 330 102 T 340 99
            L 343 105 L 347 40 L 351 110 L 355 100 Q 365 90 375 100
            Q 385 98 395 102 T 410 99 T 425 102 T 440 98
            L 443 105 L 447 40 L 451 110 L 455 100 Q 465 90 475 100
            Q 485 98 495 102 T 510 99 T 525 102 T 540 98
            L 543 105 L 547 40 L 551 110 L 555 100 L 580 100
          "
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinejoin="round"
          className="dark:stroke-slate-100"
        />

        {showFindings && (
          <g className="animate-pulse">
            {/* Absent P-waves callout */}
            <rect x="200" y="85" width="70" height="30" rx="4" fill="#fbbf24" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="235" y1="85" x2="235" y2="60" stroke="#f59e0b" strokeWidth="2" />
            <rect x="180" y="42" width="130" height="18" rx="4" fill="#f59e0b" />
            <text x="186" y="55" fontSize="9" fontWeight="bold" fill="#0f172a">
              Fibrillatory f-waves (No P)
            </text>

            {/* Variable R-R Distance Indicator */}
            <line x1="77" y1="30" x2="152" y2="30" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="95" y="24" fontSize="9" fontWeight="bold" fill="#0284c7">
              R-R = 300 ms
            </text>

            <line x1="152" y1="30" x2="282" y2="30" stroke="#dc2626" strokeWidth="2" />
            <text x="195" y="24" fontSize="9" fontWeight="bold" fill="#dc2626">
              R-R = 520 ms (Irregular)
            </text>
          </g>
        )}
      </svg>
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-1 px-1">
        <span>Calibration: 25 mm/s, 10 mm/mV</span>
        <span className="font-bold text-amber-700 dark:text-amber-400">Diagnosis: Atrial Fibrillation with RVR</span>
      </div>
    </div>
  );
}

/**
 * 3. Tension Pneumothorax CXR
 */
function SvgCxrPneumothorax({ showFindings, isArabic }: { showFindings: boolean; isArabic: boolean }) {
  return (
    <div className="relative w-full max-w-lg bg-[#0a0f1d] rounded-xl overflow-hidden border border-slate-700 p-2 shadow-2xl flex flex-col items-center">
      <svg className="w-full h-auto max-h-[340px]" viewBox="0 0 360 400" xmlns="http://www.w3.org/2000/svg">
        {/* Thorax Silhouette */}
        <rect width="360" height="400" fill="#050811" />

        {/* Soft Tissues and Musculoskeletal contours */}
        <path d="M 40 40 Q 90 20 180 20 Q 270 20 320 40 L 340 380 Q 180 395 20 380 Z" fill="#131c31" opacity="0.6" />

        {/* Normal Left Lung (Patient's Left / Image Right) with vascular markings */}
        <path d="M 190 60 Q 280 80 290 240 Q 290 320 200 330 Q 185 240 190 60 Z" fill="#1e293b" opacity="0.8" />
        {/* Pulmonary vascular arborization lines on normal side */}
        <g stroke="#64748b" strokeWidth="1.2" opacity="0.5" fill="none">
          <path d="M 220 160 Q 245 140 270 130" />
          <path d="M 220 170 Q 255 170 280 175" />
          <path d="M 220 180 Q 250 210 275 235" />
          <path d="M 225 150 Q 240 120 255 100" />
          <path d="M 225 200 Q 245 240 260 270" />
        </g>

        {/* Affected Right Lung (Patient's Right / Image Left): Tension Pneumothorax */}
        {/* Jet-Black Hyperlucent pleural space devoid of lung markings */}
        <path d="M 160 60 Q 80 80 70 240 Q 70 350 170 360 Q 165 240 160 60 Z" fill="#020408" stroke="#0f172a" strokeWidth="2" />

        {/* Shrunken Collapsed Right Lung (Visceral Pleural Line) */}
        <path d="M 155 130 Q 130 150 135 220 Q 155 240 165 210 Q 170 160 155 130 Z" fill="#2d3748" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Shifted/Deviated Trachea (Deviated towards image right / patient left) */}
        <path d="M 175 30 Q 178 70 195 110" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" opacity="0.85" />
        <path d="M 175 30 Q 178 70 195 110" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />

        {/* Mediastinal and Cardiac Shadow shifted to the left */}
        <path d="M 180 110 Q 230 140 240 260 Q 190 280 175 240 Z" fill="#cbd5e1" opacity="0.5" />

        {/* Clavicles & Rib Shadows */}
        <g stroke="#94a3b8" strokeWidth="5" opacity="0.3" fill="none" strokeLinecap="round">
          <path d="M 70 60 Q 120 75 165 70" />
          <path d="M 290 60 Q 240 75 195 70" />
          {/* Ribs */}
          <path d="M 80 110 Q 140 130 180 125" />
          <path d="M 75 150 Q 140 170 180 165" />
          <path d="M 70 190 Q 140 210 180 205" />
          <path d="M 280 110 Q 220 130 180 125" />
          <path d="M 285 150 Q 220 170 180 165" />
          <path d="M 290 190 Q 220 210 180 205" />
        </g>

        {/* Depressed Right Hemidiaphragm */}
        <path d="M 60 360 Q 120 375 170 355" fill="none" stroke="#94a3b8" strokeWidth="4" opacity="0.6" />
        {/* Normal Left Hemidiaphragm */}
        <path d="M 190 325 Q 240 315 300 340" fill="none" stroke="#94a3b8" strokeWidth="4" opacity="0.6" />

        {/* Annotated Findings Overlay */}
        {showFindings && (
          <g className="animate-pulse">
            {/* Tracheal Deviation Arrow */}
            <circle cx="195" cy="85" r="16" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="2" />
            <path d="M 160 50 L 195 75" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow)" />
            <rect x="205" y="45" width="135" height="22" rx="4" fill="#f59e0b" />
            <text x="210" y="60" fontSize="10" fontWeight="bold" fill="#0f172a">
              Contralateral Tracheal Shift
            </text>

            {/* Hyperlucency Callout */}
            <circle cx="105" cy="180" r="22" fill="#ef4444" fillOpacity="0.25" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
            <rect x="25" y="195" width="150" height="22" rx="4" fill="#ef4444" />
            <text x="30" y="210" fontSize="10" fontWeight="bold" fill="#ffffff">
              Absent Vascular Markings
            </text>

            {/* Collapsed Lung Margin */}
            <path d="M 135 180 L 95 140" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="25" y="125" width="125" height="20" rx="4" fill="#0284c7" />
            <text x="30" y="139" fontSize="9" fontWeight="bold" fill="#ffffff">
              Visceral Pleural Line
            </text>
          </g>
        )}
      </svg>
      <div className="w-full flex justify-between items-center text-[10px] text-slate-400 font-mono mt-1 px-2">
        <span>Upright PA Projection</span>
        <span className="font-bold text-rose-400">Emergency: Tension Pneumothorax</span>
        <span>R / L Inverted</span>
      </div>
    </div>
  );
}

/**
 * 4. Histopathology: Reed-Sternberg Owl-Eye Cells (Hodgkin Lymphoma)
 */
function SvgHistologyReedSternberg({ showFindings, isArabic }: { showFindings: boolean; isArabic: boolean }) {
  return (
    <div className="relative w-full max-w-lg bg-[#2e1065] rounded-xl overflow-hidden border border-purple-500/30 p-2 shadow-2xl flex flex-col items-center">
      <svg className="w-full h-auto max-h-[340px]" viewBox="0 0 360 340" xmlns="http://www.w3.org/2000/svg">
        {/* H&E Stained Background Hue */}
        <rect width="360" height="340" fill="#4a154b" />
        <circle cx="180" cy="170" r="170" fill="#701a75" opacity="0.6" />

        {/* Background Reactive Infiltrate: Lymphocytes & Eosinophils */}
        <g opacity="0.5">
          {[
            [30, 40], [60, 80], [45, 130], [25, 200], [50, 260], [80, 300],
            [320, 50], [290, 100], [330, 150], [310, 220], [290, 280], [330, 310],
            [100, 30], [160, 25], [230, 35], [120, 310], [190, 320], [250, 310],
            [90, 90], [110, 250], [260, 80], [250, 250]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={8 + (i % 4)} fill={i % 3 === 0 ? '#dc2626' : '#3b0764'} stroke="#f43f5e" strokeWidth="0.5" />
          ))}
        </g>

        {/* The Giant Reed-Sternberg Cell (Abundant pale amphophilic cytoplasm) */}
        <path
          d="
            M 110 130
            Q 130 90 190 95
            Q 250 100 265 150
            Q 275 210 240 245
            Q 180 265 130 240
            Q 95 190 110 130 Z
          "
          fill="#c084fc"
          opacity="0.75"
          stroke="#a855f7"
          strokeWidth="3"
        />

        {/* Bi-lobed Mirror Image Nuclei (Left Eye & Right Eye) */}
        {/* Left Nucleus */}
        <ellipse cx="155" cy="170" rx="32" ry="38" fill="#581c87" stroke="#3b0764" strokeWidth="2.5" />
        {/* Right Nucleus */}
        <ellipse cx="215" cy="170" rx="32" ry="38" fill="#581c87" stroke="#3b0764" strokeWidth="2.5" />

        {/* Clear Perinucleolar Halo */}
        <circle cx="155" cy="170" r="18" fill="#e9d5ff" opacity="0.6" />
        <circle cx="215" cy="170" r="18" fill="#e9d5ff" opacity="0.6" />

        {/* Giant Eosinophilic Inclusion-Like Nucleoli (The "Pupils" of the Owl Eyes) */}
        <circle cx="155" cy="170" r="11" fill="#e11d48" stroke="#be123c" strokeWidth="1.5" />
        <circle cx="215" cy="170" r="11" fill="#e11d48" stroke="#be123c" strokeWidth="1.5" />

        {/* Nucleolar light reflections */}
        <circle cx="152" cy="167" r="2.5" fill="#ffffff" />
        <circle cx="212" cy="167" r="2.5" fill="#ffffff" />

        {/* Annotated Findings Overlay */}
        {showFindings && (
          <g className="animate-pulse">
            {/* Owl-Eyes Callout */}
            <ellipse cx="185" cy="170" rx="72" ry="48" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 3" />
            <line x1="185" y1="122" x2="185" y2="70" stroke="#f59e0b" strokeWidth="2" />
            <rect x="95" y="48" width="180" height="24" rx="5" fill="#f59e0b" />
            <text x="105" y="64" fontSize="10" fontWeight="bold" fill="#0f172a">
              Classic &quot;Owl-Eye&quot; Nucleoli (Reed-Sternberg)
            </text>

            {/* Amphophilic Cytoplasm Pointer */}
            <path d="M 260 220 L 295 240" stroke="#38bdf8" strokeWidth="2" />
            <rect x="220" y="240" width="130" height="20" rx="4" fill="#0284c7" />
            <text x="225" y="254" fontSize="9" fontWeight="bold" fill="#ffffff">
              Abundant Cytoplasm (CD30+)
            </text>
          </g>
        )}
      </svg>
      <div className="w-full flex justify-between items-center text-[10px] text-purple-300 font-mono mt-1 px-2">
        <span>H&amp;E High Power (400x)</span>
        <span className="font-bold text-amber-300">Hodgkin Lymphoma Marker</span>
        <span>CD15+, CD30+</span>
      </div>
    </div>
  );
}
