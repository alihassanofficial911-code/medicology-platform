'use client';

import React, { useState } from 'react';
import { X, Calculator, Activity, Droplets, Zap, ShieldAlert, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ClinicalCalculatorsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'anion-gap' | 'corrected-calcium' | 'maintenance-fluids' | 'cockcroft-gault';

export default function ClinicalCalculatorsModal({ isOpen, onClose }: ClinicalCalculatorsModalProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [activeTab, setActiveTab] = useState<TabType>('anion-gap');

  // 1. Anion Gap state
  const [agNa, setAgNa] = useState<string>('140');
  const [agCl, setAgCl] = useState<string>('104');
  const [agHco3, setAgHco3] = useState<string>('24');

  // 2. Corrected Calcium state
  const [caMeasured, setCaMeasured] = useState<string>('7.8');
  const [caAlbumin, setCaAlbumin] = useState<string>('2.5');

  // 3. Maintenance Fluids state
  const [fluidWeight, setFluidWeight] = useState<string>('70');

  // 4. Cockcroft-Gault state
  const [cgAge, setCgAge] = useState<string>('65');
  const [cgWeight, setCgWeight] = useState<string>('70');
  const [cgCreatinine, setCgCreatinine] = useState<string>('1.4');
  const [cgSex, setCgSex] = useState<'male' | 'female'>('male');

  if (!isOpen) return null;

  // 1. Anion Gap calculation
  const naNum = parseFloat(agNa) || 0;
  const clNum = parseFloat(agCl) || 0;
  const hco3Num = parseFloat(agHco3) || 0;
  const anionGap = naNum - (clNum + hco3Num);
  const isHighAnionGap = anionGap > 12;

  // 2. Corrected Calcium calculation
  const caNum = parseFloat(caMeasured) || 0;
  const albNum = parseFloat(caAlbumin) || 0;
  const correctedCalcium = caNum + 0.8 * (4.0 - albNum);

  // 3. Maintenance Fluids (4-2-1 rule)
  const wtNum = Math.max(0, parseFloat(fluidWeight) || 0);
  let hourlyRate = 0;
  if (wtNum <= 10) {
    hourlyRate = wtNum * 4;
  } else if (wtNum <= 20) {
    hourlyRate = 40 + (wtNum - 10) * 2;
  } else {
    hourlyRate = 60 + (wtNum - 20) * 1;
  }
  const dailyVolume = Math.round(hourlyRate * 24);

  // 4. Cockcroft-Gault CrCl calculation
  const ageNum = parseFloat(cgAge) || 0;
  const cgWtNum = parseFloat(cgWeight) || 0;
  const crNum = parseFloat(cgCreatinine) || 1;
  let crcl = 0;
  if (crNum > 0) {
    crcl = ((140 - ageNum) * cgWtNum) / (72 * crNum);
    if (cgSex === 'female') {
      crcl *= 0.85;
    }
  }

  const getCkdStage = (val: number) => {
    if (val >= 90) return { stage: 'Stage 1', descAr: 'طبيعي / وظائف كلوية سليمة', descEn: 'Normal or High (≥90 mL/min)', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
    if (val >= 60) return { stage: 'Stage 2', descAr: 'قصور خفيف (Mild decrease)', descEn: 'Mild decrease (60-89 mL/min)', color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40 border-teal-300' };
    if (val >= 30) return { stage: 'Stage 3', descAr: 'قصور متوسط (Moderate - يلزم تعديل جرعات الأدوية)', descEn: 'Moderate decrease (30-59 mL/min - Adjust drug doses)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    if (val >= 15) return { stage: 'Stage 4', descAr: 'قصور شديد (Severe decrease)', descEn: 'Severe decrease (15-29 mL/min)', color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40 border-orange-300' };
    return { stage: 'Stage 5', descAr: 'فشل كلوي نهائي (Kidney Failure / ESKD)', descEn: 'Kidney Failure (<15 mL/min)', color: 'text-red-600 bg-red-50 dark:bg-red-950/40 border-red-300' };
  };

  const tabs = [
    { id: 'anion-gap', labelAr: 'فجوة الأنيونات (Anion Gap)', labelEn: 'Anion Gap', icon: Activity },
    { id: 'corrected-calcium', labelAr: 'الكالسيوم المصحح', labelEn: 'Corrected Calcium', icon: Zap },
    { id: 'maintenance-fluids', labelAr: 'معدل المحاليل (4-2-1)', labelEn: 'Maintenance Fluids', icon: Droplets },
    { id: 'cockcroft-gault', labelAr: 'تصفية الكرياتينين (CrCl)', labelEn: 'CrCl / GFR', icon: Calculator },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in select-none">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-sleek-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-xs">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{isAr ? 'الحاسبة الإكلينيكية لامتحانات الطب' : 'Clinical Medical Calculators'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 font-mono font-bold">
                  EMLE & USMLE
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'حساب فوري للمعادلات الأكثر تكراراً في الامتحانات الإكلينيكية' : 'Instant High-Yield formulas for bedside and exam prep'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-4 pt-2 bg-slate-50/50 dark:bg-slate-900/40 overflow-x-auto gap-2 text-xs font-bold">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-t-xl border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-900 shadow-xs'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Calculator Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* TAB 1: ANION GAP */}
          {activeTab === 'anion-gap' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between font-mono">
                <span>{isAr ? 'المعادلة:' : 'Formula:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">Na⁺ - (Cl⁻ + HCO₃⁻)</span>
                <span className="text-[11px] text-slate-500">{isAr ? 'الطبيعي: 8 - 12 mEq/L' : 'Normal: 8-12 mEq/L'}</span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Na⁺ (Sodium)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={agNa}
                      onChange={(e) => setAgNa(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">mEq/L</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Cl⁻ (Chloride)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={agCl}
                      onChange={(e) => setAgCl(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">mEq/L</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    HCO₃⁻ (Bicarbonate)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={agHco3}
                      onChange={(e) => setAgHco3(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">mEq/L</span>
                  </div>
                </div>
              </div>

              {/* Result Callout */}
              <div className={`p-4 rounded-2xl border-2 transition-all ${
                isHighAnionGap
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-400/80 text-red-900 dark:text-red-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400/80 text-emerald-900 dark:text-emerald-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{isHighAnionGap ? '🚨' : '✅'}</span>
                    <span className="font-bold text-sm">
                      {isHighAnionGap
                        ? (isAr ? 'فجوة صاعدة: High Anion Gap Metabolic Acidosis (HAGMA)' : 'High Anion Gap (HAGMA)')
                        : (isAr ? 'فجوة طبيعية: Normal Anion Gap (NAGMA)' : 'Normal Anion Gap (NAGMA)')}
                    </span>
                  </div>
                  <span className="text-2xl font-black font-mono">
                    {isNaN(anionGap) ? '--' : anionGap.toFixed(1)} <span className="text-xs font-normal">mEq/L</span>
                  </span>
                </div>

                <div className="text-xs leading-relaxed pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  {isHighAnionGap ? (
                    <div>
                      <strong className="block text-red-800 dark:text-red-300 mb-1">
                        🧠 Mnemonic (MUDPILES / GOLD MARK):
                      </strong>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300">
                        Methanol, Uremia, DKA (Diabetic Ketoacidosis), Propylene glycol, Isoniazid/Iron, Lactic acidosis, Ethylene glycol, Salicylates (Aspirin).
                      </p>
                    </div>
                  ) : (
                    <div>
                      <strong className="block text-emerald-800 dark:text-emerald-300 mb-1">
                        🧠 Mnemonic (HARDUP / ACCRUED):
                      </strong>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300">
                        Hyperalimentation, Acetazolamide, Renal tubular acidosis (RTA), Diarrhea (loss of HCO3-), Ureteral diversion, Pancreatic fistula.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CORRECTED CALCIUM */}
          {activeTab === 'corrected-calcium' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between font-mono">
                <span>{isAr ? 'المعادلة:' : 'Formula:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">Ca + 0.8 × (4.0 - Albumin)</span>
                <span className="text-[11px] text-slate-500">{isAr ? 'الطبيعي: 8.5 - 10.5 mg/dL' : 'Normal: 8.5-10.5 mg/dL'}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'الكالسيوم المقاس (Total Calcium)' : 'Measured Total Ca'}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={caMeasured}
                      onChange={(e) => setCaMeasured(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">mg/dL</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'ألبومين الدم (Serum Albumin)' : 'Serum Albumin'}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={caAlbumin}
                      onChange={(e) => setCaAlbumin(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">g/dL</span>
                  </div>
                </div>
              </div>

              {/* Result Callout */}
              <div className={`p-4 rounded-2xl border-2 transition-all ${
                correctedCalcium < 8.5
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400/80 text-amber-900 dark:text-amber-200'
                  : correctedCalcium > 10.5
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-400/80 text-red-900 dark:text-red-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400/80 text-emerald-900 dark:text-emerald-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-bold text-sm block">
                      {correctedCalcium < 8.5
                        ? (isAr ? '⚠️ هبوط كالسيوم حقيقي (Hypocalcemia)' : '⚠️ Hypocalcemia')
                        : correctedCalcium > 10.5
                        ? (isAr ? '🚨 فرط كالسيوم حقيقي (Hypercalcemia)' : '🚨 Hypercalcemia')
                        : (isAr ? '✅ مستوى الكالسيوم طبيعي (Normocalcemia)' : '✅ Normal Calcium Level')}
                    </span>
                    <span className="text-[11px] opacity-80">
                      {isAr ? 'الكالسيوم بعد التصحيح وفق تركيز الألبومين' : 'Corrected for hypoalbuminemia'}
                    </span>
                  </div>
                  <span className="text-2xl font-black font-mono">
                    {isNaN(correctedCalcium) ? '--' : correctedCalcium.toFixed(2)} <span className="text-xs font-normal">mg/dL</span>
                  </span>
                </div>

                <p className="text-[11px] leading-relaxed pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-300">
                  {isAr
                    ? '💡 ملحوظة امتحانية: 40-45% من الكالسيوم يرتبط بالألبومين. نقص الألبومين يُظهر الكالسيوم منخفضاً كاذباً بينما الكالسيوم المتأين الحر (Ionized Ca²⁺) قد يكون طبيعياً تماماً.'
                    : '💡 High-Yield Pearl: ~40% of serum calcium is bound to albumin. For every 1 g/dL drop in albumin below 4.0, total calcium drops by ~0.8 mg/dL while ionized active calcium remains stable.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: MAINTENANCE FLUIDS */}
          {activeTab === 'maintenance-fluids' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between font-mono">
                <span>{isAr ? 'قاعدة 4-2-1 الهولندية:' : 'Holliday-Segar (4-2-1 Rule):'}</span>
                <span className="font-bold text-slate-900 dark:text-white">10kg × 4 + 10kg × 2 + remainder × 1</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'وزن المريض (Patient Weight in kg)' : 'Patient Weight (kg)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.5"
                    value={fluidWeight}
                    onChange={(e) => setFluidWeight(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">kg</span>
                </div>
              </div>

              {/* Two Results Boxes: Hourly & Daily */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-300 dark:border-teal-800 text-teal-900 dark:text-teal-200">
                  <span className="text-xs font-bold block mb-1">
                    {isAr ? 'معدل التقطير الوريدي بالساعة' : 'Hourly Infusion Rate'}
                  </span>
                  <div className="text-2xl font-black font-mono text-teal-700 dark:text-teal-300">
                    {hourlyRate} <span className="text-xs font-semibold">mL / hr</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200">
                  <span className="text-xs font-bold block mb-1">
                    {isAr ? 'إجمالي المحاليل لـ 24 ساعة' : 'Total 24-hr Fluid Volume'}
                  </span>
                  <div className="text-2xl font-black font-mono text-indigo-700 dark:text-indigo-300">
                    {dailyVolume} <span className="text-xs font-semibold">mL / day</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-1.5 leading-relaxed">
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-teal-600" />
                  <span>{isAr ? 'المحلول الوريدي القياسي للاستمرارية (Maintenance Solution):' : 'Standard Maintenance Solution:'}</span>
                </div>
                <p className="text-[11px]">
                  {isAr
                    ? 'D5W 0.45% Normal Saline + 20 mEq KCl / L (يُمنع إضافة البوتاسيوم إلا بعد التأكد من وجود تبول سليم لتجنب التسمم).'
                    : 'D5 0.45% NS + 20 mEq KCl per liter. Ensure adequate urine output (>0.5 mL/kg/hr) before adding potassium to avoid hyperkalemia.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: COCKCROFT-GAULT CrCl */}
          {activeTab === 'cockcroft-gault' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between font-mono">
                <span>{isAr ? 'معادلة كو كروفت-جولت:' : 'Cockcroft-Gault Equation:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">[(140 - Age) × Weight] / (72 × SCr) [× 0.85 if Female]</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'العمر' : 'Age'}
                  </label>
                  <input
                    type="number"
                    value={cgAge}
                    onChange={(e) => setCgAge(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'الوزن (kg)' : 'Weight (kg)'}
                  </label>
                  <input
                    type="number"
                    value={cgWeight}
                    onChange={(e) => setCgWeight(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'كرياتينين الدم' : 'Serum Cr'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={cgCreatinine}
                    onChange={(e) => setCgCreatinine(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'الجنس' : 'Sex'}
                  </label>
                  <select
                    value={cgSex}
                    onChange={(e) => setCgSex(e.target.value as 'male' | 'female')}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="male">{isAr ? 'ذكر (Male)' : 'Male'}</option>
                    <option value="female">{isAr ? 'أنثى (Female × 0.85)' : 'Female (×0.85)'}</option>
                  </select>
                </div>
              </div>

              {/* Result Callout with Stage */}
              {(() => {
                const stageInfo = getCkdStage(crcl);
                return (
                  <div className={`p-4 rounded-2xl border-2 transition-all ${stageInfo.color}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-black text-sm block">
                          {stageInfo.stage}: {isAr ? stageInfo.descAr : stageInfo.descEn}
                        </span>
                        <span className="text-[11px] opacity-80">
                          {isAr ? 'تصفية الكرياتينين المقدرة (Estimated Creatinine Clearance)' : 'Estimated CrCl (Cockcroft-Gault)'}
                        </span>
                      </div>
                      <span className="text-2xl font-black font-mono">
                        {isNaN(crcl) ? '--' : crcl.toFixed(1)} <span className="text-xs font-normal">mL/min</span>
                      </span>
                    </div>

                    <p className="text-[11px] leading-relaxed pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-300">
                      {isAr
                        ? '💡 تستخدم هذه القيمة لحساب جرعات الأدوية ذات الإخراج الكلوي مثل المضادات الحيوية (Gentamicin / Vancomycin) والأدوية القلبية (Digoxin).'
                        : '💡 Critical for renal drug dosing (e.g. vancomycin, aminoglycosides, DOACs, digoxin). In elderly or cachectic patients with low muscle mass, serum Cr can underestimate renal impairment.'}
                    </p>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-indigo-500" />
            <span>{isAr ? 'نتائج فورية مخصصة للأغراض التعليمية والامتحانية' : 'For clinical educational and examination guidance'}</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 font-bold transition-all cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
