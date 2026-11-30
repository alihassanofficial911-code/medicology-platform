'use client';

import React, { useState, useMemo } from 'react';
import { X, Search, FlaskConical, Filter } from 'lucide-react';

interface LabValueItem {
  name: string;
  nameAr: string;
  category: 'cbc' | 'electrolytes' | 'abg' | 'lft_rft' | 'coag' | 'csf';
  range: string;
  unit: string;
  notes?: string;
}

const LAB_DATA: LabValueItem[] = [
  // CBC
  { category: 'cbc', name: 'Hemoglobin (Hb) - Male', nameAr: 'الهيموجلوبين (ذكور)', range: '13.5 - 17.5', unit: 'g/dL' },
  { category: 'cbc', name: 'Hemoglobin (Hb) - Female', nameAr: 'الهيموجلوبين (إناث)', range: '12.0 - 15.5', unit: 'g/dL' },
  { category: 'cbc', name: 'WBC (Leukocytes)', nameAr: 'كرات الدم البيضاء', range: '4,500 - 11,000', unit: '/µL', notes: '4.5 - 11.0 × 10⁹/L' },
  { category: 'cbc', name: 'Platelets (Thrombocytes)', nameAr: 'الصفائح الدموية', range: '150,000 - 450,000', unit: '/µL' },
  { category: 'cbc', name: 'MCV (Mean Corpuscular Volume)', nameAr: 'الحجم الكروي الوسطي', range: '80 - 100', unit: 'fL', notes: '<80 Microcytic, >100 Macrocytic' },
  { category: 'cbc', name: 'Reticulocyte Count', nameAr: 'الخلايا الشبكية', range: '0.5 - 2.5', unit: '%' },

  // Electrolytes
  { category: 'electrolytes', name: 'Sodium (Na+)', nameAr: 'الصوديوم', range: '135 - 145', unit: 'mEq/L' },
  { category: 'electrolytes', name: 'Potassium (K+)', nameAr: 'البوتاسيوم', range: '3.5 - 5.0', unit: 'mEq/L' },
  { category: 'electrolytes', name: 'Chloride (Cl-)', nameAr: 'الكلوريد', range: '96 - 106', unit: 'mEq/L' },
  { category: 'electrolytes', name: 'Bicarbonate (HCO3-)', nameAr: 'البيكربونات', range: '22 - 28', unit: 'mEq/L' },
  { category: 'electrolytes', name: 'Calcium (Total Ca2+)', nameAr: 'الكالسيوم الكلي', range: '8.5 - 10.5', unit: 'mg/dL', notes: '2.1 - 2.6 mmol/L' },
  { category: 'electrolytes', name: 'Magnesium (Mg2+)', nameAr: 'الماغنيسيوم', range: '1.7 - 2.2', unit: 'mg/dL', notes: '0.7 - 1.0 mmol/L' },
  { category: 'electrolytes', name: 'Phosphate (PO4 3-)', nameAr: 'الفوسفات', range: '2.5 - 4.5', unit: 'mg/dL' },

  // ABG
  { category: 'abg', name: 'Arterial pH', nameAr: 'الأس الهيدروجيني الشرياني', range: '7.35 - 7.45', unit: '' },
  { category: 'abg', name: 'PaO2', nameAr: 'الضغط الجزئي للأكسجين', range: '80 - 100', unit: 'mmHg' },
  { category: 'abg', name: 'PaCO2', nameAr: 'الضغط الجزئي لثاني أكسيد الكربون', range: '35 - 45', unit: 'mmHg' },
  { category: 'abg', name: 'SaO2 (Oxygen Saturation)', nameAr: 'تشبع الأكسجين الشرياني', range: '95 - 100', unit: '%' },
  { category: 'abg', name: 'Base Excess', nameAr: 'فائض القواعد', range: '-2 to +2', unit: 'mEq/L' },

  // LFT / RFT
  { category: 'lft_rft', name: 'Serum Creatinine (Male)', nameAr: 'الكرياتينين (ذكور)', range: '0.7 - 1.3', unit: 'mg/dL' },
  { category: 'lft_rft', name: 'Serum Creatinine (Female)', nameAr: 'الكرياتينين (إناث)', range: '0.6 - 1.1', unit: 'mg/dL' },
  { category: 'lft_rft', name: 'BUN (Blood Urea Nitrogen)', nameAr: 'نيتروجين يوريا الدم', range: '7 - 20', unit: 'mg/dL' },
  { category: 'lft_rft', name: 'AST (SGOT)', nameAr: 'إنزيم الكبد AST', range: '10 - 40', unit: 'U/L' },
  { category: 'lft_rft', name: 'ALT (SGPT)', nameAr: 'إنزيم الكبد ALT', range: '7 - 56', unit: 'U/L' },
  { category: 'lft_rft', name: 'Total Bilirubin', nameAr: 'البيليروبين الكلي', range: '0.2 - 1.2', unit: 'mg/dL' },
  { category: 'lft_rft', name: 'Direct (Conjugated) Bilirubin', nameAr: 'البيليروبين المباشر', range: '0.0 - 0.3', unit: 'mg/dL' },
  { category: 'lft_rft', name: 'Serum Albumin', nameAr: 'الألبومين', range: '3.5 - 5.5', unit: 'g/dL' },
  { category: 'lft_rft', name: 'Alkaline Phosphatase (ALP)', nameAr: 'الفوسفاتاز القلوي', range: '44 - 147', unit: 'U/L' },

  // Coagulation
  { category: 'coag', name: 'Prothrombin Time (PT)', nameAr: 'زمن البروثرومبين', range: '11.0 - 13.5', unit: 'sec' },
  { category: 'coag', name: 'INR (International Normalized Ratio)', nameAr: 'النسبة المعيارية الدولية INR', range: '0.8 - 1.1', unit: '', notes: 'Target on Warfarin: 2.0 - 3.0' },
  { category: 'coag', name: 'aPTT (Activated Partial Thromboplastin)', nameAr: 'زمن الثرومبوبلاستين الجزئي', range: '25 - 35', unit: 'sec' },
  { category: 'coag', name: 'Bleeding Time', nameAr: 'زمن النزف', range: '2 - 7', unit: 'min' },
  { category: 'coag', name: 'D-Dimer', nameAr: 'دي-دايمر', range: '< 0.50', unit: 'µg/mL FEU' },

  // CSF
  { category: 'csf', name: 'CSF Opening Pressure', nameAr: 'ضغط سائل النخاع', range: '70 - 180', unit: 'mm H2O' },
  { category: 'csf', name: 'CSF Protein', nameAr: 'بروتين سائل النخاع', range: '15 - 45', unit: 'mg/dL' },
  { category: 'csf', name: 'CSF Glucose', nameAr: 'جلوكوز سائل النخاع', range: '45 - 80', unit: 'mg/dL', notes: '~60% of serum glucose' },
  { category: 'csf', name: 'CSF Leukocytes (WBC)', nameAr: 'خلايا سائل النخاع', range: '0 - 5', unit: '/µL', notes: 'All mononuclear' },
];

const CATEGORIES = [
  { id: 'all', nameAr: 'الكل', nameEn: 'All' },
  { id: 'cbc', nameAr: 'تعداد الدم (CBC)', nameEn: 'CBC' },
  { id: 'electrolytes', nameAr: 'الأملاح والمعادن', nameEn: 'Electrolytes' },
  { id: 'abg', nameAr: 'غازات الدم (ABG)', nameEn: 'ABG' },
  { id: 'lft_rft', nameAr: 'الكبد والكلى', nameEn: 'LFT & RFT' },
  { id: 'coag', nameAr: 'التجلط (Coagulation)', nameEn: 'Coagulation' },
  { id: 'csf', nameAr: 'سائل النخاع (CSF)', nameEn: 'CSF' },
];

interface LabValuesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LabValuesModal({ isOpen, onClose }: LabValuesModalProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return LAB_DATA.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchCat) return false;
      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameAr.includes(q) ||
        item.unit.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, search]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-sleek-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                🧪 القيم المعملية المرجعية (USMLE / Lab Values)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                المعدلات الطبيعية القياسية المعتمدة في الامتحانات الإكلينيكية
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Categories */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3 bg-slate-50/50 dark:bg-slate-900/40">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث عن تحليل (مثل: Sodium, Creatinine, MCV, pH...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-9 pl-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat.nameAr}
              </button>
            ))}
          </div>
        </div>

        {/* Lab Items Table */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs sm:text-sm">
              لا توجد نتائج مطابقة لبحثك
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((item, idx) => (
                <div key={idx} className="py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 rounded-xl transition-colors">
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.nameAr}
                      {item.notes && <span className="mr-2 text-teal-600 dark:text-teal-400 font-medium">({item.notes})</span>}
                    </div>
                  </div>
                  <div className="text-left font-mono" dir="ltr">
                    <span className="font-bold text-teal-700 dark:text-teal-300 text-xs sm:text-sm">
                      {item.range}
                    </span>
                    {item.unit && (
                      <span className="text-[11px] text-slate-400 ml-1">
                        {item.unit}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-center">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            💡 نصيحة امتحانات: يتم توفير هذه القيم المرجعية كمرجع سريع للأسئلة السريرية المعقدة
          </p>
        </div>
      </div>
    </div>
  );
}
