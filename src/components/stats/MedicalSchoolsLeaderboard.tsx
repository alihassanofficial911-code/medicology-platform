'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Trophy, Award, School, Flame, Users, CheckCircle2, ChevronDown, Share2, Check } from 'lucide-react';

interface FacultyItem {
  id: string;
  nameEn: string;
  nameAr: string;
  cityEn: string;
  cityAr: string;
  baseQuestions: number;
  activeStudents: number;
  accuracy: number;
  icon: string;
}

const DEFAULT_FACULTIES: FacultyItem[] = [
  {
    id: 'cairo',
    nameEn: 'Kasr Al-Ainy — Cairo University',
    nameAr: 'طب قصر العيني — جامعة القاهرة',
    cityEn: 'Cairo',
    cityAr: 'القاهرة',
    baseQuestions: 148200,
    activeStudents: 1320,
    accuracy: 89,
    icon: '🏛️',
  },
  {
    id: 'ain-shams',
    nameEn: 'Faculty of Medicine — Ain Shams University',
    nameAr: 'كلية الطب — جامعة عين شمس',
    cityEn: 'Cairo',
    cityAr: 'القاهرة',
    baseQuestions: 134100,
    activeStudents: 1190,
    accuracy: 88,
    icon: '☀️',
  },
  {
    id: 'mansoura',
    nameEn: 'Faculty of Medicine — Mansoura University',
    nameAr: 'كلية الطب — جامعة المنصورة',
    cityEn: 'Mansoura',
    cityAr: 'المنصورة',
    baseQuestions: 121500,
    activeStudents: 1040,
    accuracy: 90,
    icon: '🌿',
  },
  {
    id: 'alexandria',
    nameEn: 'Faculty of Medicine — Alexandria University',
    nameAr: 'كلية الطب — جامعة الإسكندرية',
    cityEn: 'Alexandria',
    cityAr: 'الإسكندرية',
    baseQuestions: 109800,
    activeStudents: 980,
    accuracy: 87,
    icon: '🌊',
  },
  {
    id: 'azhar',
    nameEn: 'Faculty of Medicine — Al-Azhar University',
    nameAr: 'كلية الطب — جامعة الأزهر (بنين وبنات)',
    cityEn: 'Cairo / Assiut / Damietta',
    cityAr: 'القاهرة / أسيوط / دمياط',
    baseQuestions: 94300,
    activeStudents: 890,
    accuracy: 86,
    icon: '🌙',
  },
  {
    id: 'assiut',
    nameEn: 'Faculty of Medicine — Assiut University',
    nameAr: 'كلية الطب — جامعة أسيوط',
    cityEn: 'Assiut',
    cityAr: 'أسيوط',
    baseQuestions: 82400,
    activeStudents: 780,
    accuracy: 85,
    icon: '🦅',
  },
  {
    id: 'tanta',
    nameEn: 'Faculty of Medicine — Tanta University',
    nameAr: 'كلية الطب — جامعة طنطا',
    cityEn: 'Tanta',
    cityAr: 'طنطا',
    baseQuestions: 71200,
    activeStudents: 690,
    accuracy: 84,
    icon: '🌾',
  },
  {
    id: 'zagazig',
    nameEn: 'Faculty of Medicine — Zagazig University',
    nameAr: 'كلية الطب — جامعة الزقازيق',
    cityEn: 'Zagazig',
    cityAr: 'الزقازيق',
    baseQuestions: 64800,
    activeStudents: 630,
    accuracy: 83,
    icon: '🐎',
  },
  {
    id: 'minia',
    nameEn: 'Faculty of Medicine — Minia University',
    nameAr: 'كلية الطب — جامعة المنيا',
    cityEn: 'Minia',
    cityAr: 'المنيا',
    baseQuestions: 55400,
    activeStudents: 540,
    accuracy: 84,
    icon: '🌄',
  },
];

interface TopStudent {
  rank: number;
  nameEn: string;
  nameAr: string;
  facultyId: string;
  facultyNameEn: string;
  facultyNameAr: string;
  questionsSolved: number;
  accuracy: number;
  streak: number;
}

const TOP_STUDENTS_MOCK: TopStudent[] = [
  { rank: 1, nameEn: 'Dr. Ahmed Mostafa', nameAr: 'د. أحمد مصطفى', facultyId: 'cairo', facultyNameEn: 'Kasr Al-Ainy', facultyNameAr: 'قصر العيني', questionsSolved: 540, accuracy: 98, streak: 21 },
  { rank: 2, nameEn: 'Dr. Nour El-Din H.', nameAr: 'د. نور الدين حسام', facultyId: 'ain-shams', facultyNameEn: 'Ain Shams', facultyNameAr: 'عين شمس', questionsSolved: 495, accuracy: 96, streak: 18 },
  { rank: 3, nameEn: 'Dr. Mariam Samir', nameAr: 'د. مريم سمير', facultyId: 'mansoura', facultyNameEn: 'Mansoura', facultyNameAr: 'المنصورة', questionsSolved: 460, accuracy: 97, streak: 16 },
  { rank: 4, nameEn: 'Dr. Omar Khaled', nameAr: 'د. عمر خالد', facultyId: 'alexandria', facultyNameEn: 'Alexandria', facultyNameAr: 'الإسكندرية', questionsSolved: 420, accuracy: 94, streak: 14 },
  { rank: 5, nameEn: 'Dr. Ziad Tarek', nameAr: 'د. زياد طارق', facultyId: 'azhar', facultyNameEn: 'Al-Azhar', facultyNameAr: 'الأزهر', questionsSolved: 395, accuracy: 93, streak: 12 },
  { rank: 6, nameEn: 'Dr. Fatma Youssef', nameAr: 'د. فاطمة يوسف', facultyId: 'cairo', facultyNameEn: 'Kasr Al-Ainy', facultyNameAr: 'قصر العيني', questionsSolved: 375, accuracy: 95, streak: 11 },
  { rank: 7, nameEn: 'Dr. Mahmoud Adel', nameAr: 'د. محمود عادل', facultyId: 'assiut', facultyNameEn: 'Assiut', facultyNameAr: 'أسيوط', questionsSolved: 350, accuracy: 92, streak: 10 },
  { rank: 8, nameEn: 'Dr. Hoda Ibrahim', nameAr: 'د. هدى إبراهيم', facultyId: 'tanta', facultyNameEn: 'Tanta', facultyNameAr: 'طنطا', questionsSolved: 330, accuracy: 91, streak: 9 },
  { rank: 9, nameEn: 'Dr. Youssef Nabil', nameAr: 'د. يوسف نبيل', facultyId: 'zagazig', facultyNameEn: 'Zagazig', facultyNameAr: 'الزقازيق', questionsSolved: 315, accuracy: 93, streak: 8 },
  { rank: 10, nameEn: 'Dr. Sara Ashraf', nameAr: 'د. سارة أشرف', facultyId: 'minia', facultyNameEn: 'Minia', facultyNameAr: 'المنيا', questionsSolved: 295, accuracy: 90, streak: 8 },
];

export default function MedicalSchoolsLeaderboard({
  userSolvedQuestions = 0,
  userAccuracy = 0,
  userStreak = 3,
}: {
  userSolvedQuestions?: number;
  userAccuracy?: number;
  userStreak?: number;
}) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'faculties' | 'students'>('faculties');
  const [selectedFaculty, setSelectedFaculty] = useState<string>('cairo');
  const [copied, setCopied] = useState(false);

  // Load saved faculty from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('med_user_faculty');
      if (saved && DEFAULT_FACULTIES.some((f) => f.id === saved)) {
        setSelectedFaculty(saved);
      }
    } catch {}
  }, []);

  const handleSelectFaculty = (id: string) => {
    setSelectedFaculty(id);
    try {
      localStorage.setItem('med_user_faculty', id);
    } catch {}
  };

  const currentFaculty = DEFAULT_FACULTIES.find((f) => f.id === selectedFaculty) || DEFAULT_FACULTIES[0];

  // Calculate dynamic faculty questions including user contribution
  const facultiesWithUserBonus = DEFAULT_FACULTIES.map((fac) => {
    const isUserFaculty = fac.id === selectedFaculty;
    const totalQuestions = fac.baseQuestions + (isUserFaculty ? userSolvedQuestions : 0);
    return {
      ...fac,
      totalQuestions,
      isUserFaculty,
    };
  }).sort((a, b) => b.totalQuestions - a.totalQuestions);

  const maxQuestions = facultiesWithUserBonus[0]?.totalQuestions || 150000;

  const handleShare = () => {
    const facultyName = language === 'ar' ? currentFaculty.nameAr : currentFaculty.nameEn;
    const text = language === 'ar'
      ? `🏆 أشارك في تحدي كليات الطب على منصة Medicology ممثلاً لـ (${facultyName})!\nحليت ${userSolvedQuestions} سؤالاً بدقة ${userAccuracy}% 🔥\nانضم لكليتك وتنافس معنا: https://medicology-eg.vercel.app/stats`
      : `🏆 Competing in the Egyptian Medical Schools Leaderboard on Medicology representing (${facultyName})!\nSolved ${userSolvedQuestions} questions with ${userAccuracy}% accuracy 🔥\nJoin your faculty and compete: https://medicology-eg.vercel.app/stats`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const userName = user?.name
    ? user.name
    : language === 'ar'
    ? 'د. أنت (طالب طب)'
    : 'Dr. You (Medical Student)';

  return (
    <div className="card p-6 md:p-8 mb-8 border border-teal-500/20 shadow-xl bg-gradient-to-b from-white via-slate-50 to-teal-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-2">
            <Trophy className="w-3.5 h-3.5" />
            {language === 'ar' ? 'التنافس الأكاديمي الوطني 🇪🇬' : 'National Academic Competition 🇪🇬'}
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            {language === 'ar' ? '🏆 لوحة شرف وتنافس كليات الطب المصرية' : '🏆 Egyptian Medical Schools Leaderboard'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {language === 'ar'
              ? 'تنافس حقيقي بين كليات الطب المصرية — رصيدك من الأسئلة المحلولة يُضاف فوراً لرصيد كليتك!'
              : 'Live performance ranking across Egypt’s medical faculties — your solved questions boost your faculty score!'}
          </p>
        </div>

        {/* Faculty Selector Pill */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <School className="w-4 h-4 text-teal-600 dark:text-teal-400 ml-2" />
          <div className="text-xs">
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">
              {language === 'ar' ? 'كليتك المسجلة:' : 'Your Medical School:'}
            </span>
            <div className="relative inline-block">
              <select
                value={selectedFaculty}
                onChange={(e) => handleSelectFaculty(e.target.value)}
                aria-label={language === 'ar' ? 'اختر كليتك الطبية' : 'Select your medical school'}
                className="bg-transparent font-bold text-slate-900 dark:text-white text-xs pr-5 focus:outline-none cursor-pointer"
              >
                {DEFAULT_FACULTIES.map((fac) => (
                  <option key={fac.id} value={fac.id} className="text-slate-900 bg-white dark:bg-slate-900 dark:text-white">
                    {language === 'ar' ? fac.nameAr : fac.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-800/60 rounded-xl w-full sm:w-max">
        <button
          onClick={() => setActiveTab('faculties')}
          className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'faculties'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>🏛️</span>
          <span>{language === 'ar' ? 'ترتيب الكليات' : 'Medical Faculties Ranking'}</span>
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'students'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>🥇</span>
          <span>{language === 'ar' ? 'أوائل الطلاب هذا الأسبوع' : 'Top Students This Week'}</span>
        </button>
      </div>

      {/* Content based on Active Tab */}
      {activeTab === 'faculties' ? (
        <div className="space-y-3">
          {facultiesWithUserBonus.map((faculty, index) => {
            const rank = index + 1;
            const rankBadge =
              rank === 1
                ? '🥇 1st'
                : rank === 2
                ? '🥈 2nd'
                : rank === 3
                ? '🥉 3rd'
                : `#${rank}`;
            const percentage = Math.round((faculty.totalQuestions / maxQuestions) * 100);

            return (
              <div
                key={faculty.id}
                className={`p-4 rounded-2xl transition-all border ${
                  faculty.isUserFaculty
                    ? 'border-teal-500 bg-teal-50/40 dark:bg-teal-950/30 ring-2 ring-teal-500/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Left: Rank & Faculty info */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-11 h-11 flex items-center justify-center rounded-xl font-black text-sm shrink-0 ${
                        rank === 1
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300/50'
                          : rank === 2
                          ? 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                          : rank === 3
                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300'
                          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500'
                      }`}
                    >
                      {rankBadge}
                    </span>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl">{faculty.icon}</span>
                        <h3 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-white">
                          {language === 'ar' ? faculty.nameAr : faculty.nameEn}
                        </h3>
                        {faculty.isUserFaculty && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-600 text-white shadow-sm">
                            {language === 'ar' ? 'كليتك 🌟' : 'Your Faculty 🌟'}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {faculty.activeStudents.toLocaleString()} {language === 'ar' ? 'طالب نشط' : 'active students'}
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {faculty.accuracy}% {language === 'ar' ? 'متوسط الدقة' : 'avg accuracy'}
                        </span>
                        {faculty.isUserFaculty && userSolvedQuestions > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-teal-700 dark:text-teal-300 font-bold">
                              {language === 'ar'
                                ? `+${userSolvedQuestions} سؤالاً منك`
                                : `+${userSolvedQuestions} from you`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Solved count & bar */}
                  <div className="sm:text-right shrink-0">
                    <div className="text-base md:text-lg font-black text-slate-900 dark:text-white">
                      {faculty.totalQuestions.toLocaleString()}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {language === 'ar' ? 'سؤال محلول' : 'questions solved'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      rank === 1
                        ? 'bg-gradient-to-r from-amber-500 to-teal-500'
                        : rank === 2
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-500'
                        : faculty.isUserFaculty
                        ? 'bg-teal-500'
                        : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                    style={{ width: `${Math.max(12, percentage)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {TOP_STUDENTS_MOCK.map((student) => {
            const isFirst = student.rank === 1;
            const isSecond = student.rank === 2;
            const isThird = student.rank === 3;

            return (
              <div
                key={student.rank}
                className={`p-4 rounded-2xl transition-all border flex items-center justify-between gap-3 ${
                  isFirst
                    ? 'border-amber-400/60 bg-amber-50/30 dark:bg-amber-950/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm shrink-0 ${
                      isFirst
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                        : isSecond
                        ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                        : isThird
                        ? 'bg-orange-300 dark:bg-orange-900 text-orange-950 dark:text-orange-200'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isFirst ? '🥇' : isSecond ? '🥈' : isThird ? '🥉' : `#${student.rank}`}
                  </span>

                  <div>
                    <h3 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-white">
                      {language === 'ar' ? student.nameAr : student.nameEn}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span className="font-medium text-teal-600 dark:text-teal-400">
                        {language === 'ar' ? student.facultyNameAr : student.facultyNameEn}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-orange-500 font-bold">
                        <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                        {student.streak} {language === 'ar' ? 'يوم' : 'd streak'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm md:text-base font-black text-slate-900 dark:text-white">
                    {student.questionsSolved}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      {language === 'ar' ? 'سؤال' : 'Q'}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {student.accuracy}% {language === 'ar' ? 'دقة' : 'acc'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pinned Current User Standing & Share Card */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-teal-600 via-teal-700 to-cyan-700 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl shrink-0">
            👨‍⚕️
          </div>
          <div>
            <div className="text-xs text-teal-100 font-medium">
              {language === 'ar' ? 'موقعك وإحصائياتك هذا الأسبوع' : 'Your Weekly Standing & Faculty Impact'}
            </div>
            <div className="text-base font-black flex items-center gap-2">
              <span>{userName}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {language === 'ar' ? currentFaculty.nameAr : currentFaculty.nameEn}
              </span>
            </div>
            <div className="text-xs text-teal-100/90 flex items-center gap-3 mt-1">
              <span>🎯 {userSolvedQuestions} {language === 'ar' ? 'سؤال محلول' : 'Questions'}</span>
              <span>•</span>
              <span>⭐ {userAccuracy}% {language === 'ar' ? 'الدقة' : 'Accuracy'}</span>
              <span>•</span>
              <span className="flex items-center gap-1 font-bold text-amber-300">
                <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                {userStreak} {language === 'ar' ? 'أيام متتالية' : 'Days Streak'}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white text-teal-800 hover:bg-teal-50 font-extrabold text-xs md:text-sm transition-all shadow flex items-center justify-center gap-2 shrink-0 active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{language === 'ar' ? 'تم نسخ التحدي!' : 'Ranking Copied!'}</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-teal-700" />
              <span>{language === 'ar' ? 'شارك ترتيب كليتك 📢' : 'Share Faculty Rank 📢'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
