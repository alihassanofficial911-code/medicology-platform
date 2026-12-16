import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface LeaderboardFaculty {
  id: string;
  nameEn: string;
  nameAr: string;
  cityEn: string;
  cityAr: string;
  icon: string;
  activeStudents: number;
  totalQuestions: number;
  accuracy: number;
}

interface LeaderboardStudent {
  rank: number;
  id: string;
  nameEn: string;
  nameAr: string;
  facultyId: string;
  facultyNameEn: string;
  facultyNameAr: string;
  questionsSolved: number;
  accuracy: number;
  streak: number;
}

const EGYPTIAN_MEDICAL_FACULTIES = [
  { id: 'cairo', matchKey: ['قصر العيني', 'cairo', 'kasr'], nameEn: 'Kasr Al-Ainy — Cairo University', nameAr: 'طب قصر العيني — جامعة القاهرة', cityEn: 'Cairo', cityAr: 'القاهرة', icon: '🏛️' },
  { id: 'ain-shams', matchKey: ['عين شمس', 'ain shams', 'asu'], nameEn: 'Faculty of Medicine — Ain Shams University', nameAr: 'كلية الطب — جامعة عين شمس', cityEn: 'Cairo', cityAr: 'القاهرة', icon: '☀️' },
  { id: 'mansoura', matchKey: ['المنصورة', 'mansoura'], nameEn: 'Faculty of Medicine — Mansoura University', nameAr: 'كلية الطب — جامعة المنصورة', cityEn: 'Mansoura', cityAr: 'المنصورة', icon: '🌿' },
  { id: 'alexandria', matchKey: ['الإسكندرية', 'alexandria', 'alex'], nameEn: 'Faculty of Medicine — Alexandria University', nameAr: 'كلية الطب — جامعة الإسكندرية', cityEn: 'Alexandria', cityAr: 'الإسكندرية', icon: '🌊' },
  { id: 'azhar', matchKey: ['الأزهر', 'azhar'], nameEn: 'Faculty of Medicine — Al-Azhar University', nameAr: 'كلية الطب — جامعة الأزهر', cityEn: 'Cairo', cityAr: 'القاهرة', icon: '🌙' },
  { id: 'assiut', matchKey: ['أسيوط', 'assiut'], nameEn: 'Faculty of Medicine — Assiut University', nameAr: 'كلية الطب — جامعة أسيوط', cityEn: 'Assiut', cityAr: 'أسيوط', icon: '🦅' },
  { id: 'tanta', matchKey: ['طنطا', 'tanta'], nameEn: 'Faculty of Medicine — Tanta University', nameAr: 'كلية الطب — جامعة طنطا', cityEn: 'Tanta', cityAr: 'طنطا', icon: '🌾' },
  { id: 'zagazig', matchKey: ['الزقازيق', 'zagazig'], nameEn: 'Faculty of Medicine — Zagazig University', nameAr: 'كلية الطب — جامعة الزقازيق', cityEn: 'Zagazig', cityAr: 'الزقازيق', icon: '🐎' },
  { id: 'minia', matchKey: ['المنيا', 'minia'], nameEn: 'Faculty of Medicine — Minia University', nameAr: 'كلية الطب — جامعة المنيا', cityEn: 'Minia', cityAr: 'المنيا', icon: '🌄' },
  { id: 'menoufia', matchKey: ['المنوفية', 'menoufia'], nameEn: 'Faculty of Medicine — Menoufia University', nameAr: 'كلية الطب — جامعة المنوفية', cityEn: 'Shebin El-Kom', cityAr: 'شبين الكوم', icon: '🌟' },
  { id: 'benha', matchKey: ['بنها', 'benha'], nameEn: 'Faculty of Medicine — Benha University', nameAr: 'كلية الطب — جامعة بنها', cityEn: 'Benha', cityAr: 'بنها', icon: '🏢' },
  { id: 'suez', matchKey: ['قناة السويس', 'suez canal', 'suez'], nameEn: 'Faculty of Medicine — Suez Canal University', nameAr: 'كلية الطب — جامعة قناة السويس', cityEn: 'Ismailia', cityAr: 'الإسماعيلية', icon: '⚓' },
  { id: 'beni-suef', matchKey: ['بني سويف', 'beni suef', 'beni-suef'], nameEn: 'Faculty of Medicine — Beni-Suef University', nameAr: 'كلية الطب — جامعة بني سويف', cityEn: 'Beni Suef', cityAr: 'بني سويف', icon: '⭐' },
  { id: 'fayoum', matchKey: ['الفيوم', 'fayoum'], nameEn: 'Faculty of Medicine — Fayoum University', nameAr: 'كلية الطب — جامعة الفيوم', cityEn: 'Fayoum', cityAr: 'الفيوم', icon: '💧' },
  { id: 'sohag', matchKey: ['سوهاج', 'sohag'], nameEn: 'Faculty of Medicine — Sohag University', nameAr: 'كلية الطب — جامعة سوهاج', cityEn: 'Sohag', cityAr: 'سوهاج', icon: '🌴' },
  { id: 'kafr-el-sheikh', matchKey: ['كفر الشيخ', 'kafr'], nameEn: 'Faculty of Medicine — Kafr El-Sheikh University', nameAr: 'كلية الطب — جامعة كفر الشيخ', cityEn: 'Kafr El-Sheikh', cityAr: 'كفر الشيخ', icon: '🐟' },
  { id: 'aswan', matchKey: ['أسوان', 'aswan'], nameEn: 'Faculty of Medicine — Aswan University', nameAr: 'كلية الطب — جامعة أسوان', cityEn: 'Aswan', cityAr: 'أسوان', icon: '☀️' },
  { id: 'port-said', matchKey: ['بورسعيد', 'port said'], nameEn: 'Faculty of Medicine — Port Said University', nameAr: 'كلية الطب — جامعة بورسعيد', cityEn: 'Port Said', cityAr: 'بورسعيد', icon: '🚢' },
  { id: 'helwan', matchKey: ['حلوان', 'helwan'], nameEn: 'Faculty of Medicine — Helwan University', nameAr: 'كلية الطب — جامعة حلوان', cityEn: 'Cairo', cityAr: 'القاهرة', icon: '🏛️' },
  { id: 'afcm', matchKey: ['القوات المسلحة', 'afcm', 'military'], nameEn: 'Armed Forces College of Medicine (AFCM)', nameAr: 'كلية الطب بالقوات المسلحة', cityEn: 'Cairo', cityAr: 'القاهرة', icon: '🎖️' },
];

function findFacultyForUniversity(uniString?: string | null) {
  if (!uniString) return EGYPTIAN_MEDICAL_FACULTIES[0];
  const lower = uniString.toLowerCase();
  for (const f of EGYPTIAN_MEDICAL_FACULTIES) {
    if (f.matchKey.some((k) => lower.includes(k.toLowerCase()))) {
      return f;
    }
  }
  return EGYPTIAN_MEDICAL_FACULTIES[0];
}

export async function GET(request: NextRequest) {
  try {
    let profilesList: any[] = [];
    let statsList: any[] = [];

    if (isSupabaseServerConfigured && supabaseAdmin) {
      // 1. Fetch real profiles from Supabase
      const { data: pData } = await supabaseAdmin
        .from('profiles')
        .select('id, name, full_name, email, university, daily_streak, streak_count, role');
      if (pData) profilesList = pData;

      // 2. Fetch real user stats where total questions solved > 0
      const { data: sData } = await supabaseAdmin
        .from('user_stats')
        .select('user_id, total_questions_solved, total_correct, total_wrong, streak, accuracy_rate');
      if (sData) statsList = sData;
    } else {
      // Fallback local memory db
      const allUsers = await db.profiles.getAllStudents();
      profilesList = allUsers.map((u: any) => ({
        id: u.id,
        name: u.name,
        full_name: u.name,
        email: u.email,
        university: u.university,
        role: u.role,
      }));
    }

    // Build map of user stats
    const statsMap = new Map<string, any>();
    for (const s of statsList) {
      if (s.user_id && (Number(s.total_questions_solved) > 0 || Number(s.total_correct) > 0)) {
        statsMap.set(s.user_id, s);
      }
    }

    // Build real ranked students
    const rankedStudents: LeaderboardStudent[] = [];
    for (const p of profilesList) {
      // Skip admin from student ranks if desired, or keep as competitor
      const st = statsMap.get(p.id);
      const solved = Number(st?.total_questions_solved || 0);
      if (solved > 0) {
        const correct = Number(st?.total_correct || 0);
        const acc = solved > 0 ? Math.round((correct / solved) * 100) : 0;
        const fac = findFacultyForUniversity(p.university);
        const displayName = p.full_name || p.name || (p.email ? p.email.split('@')[0] : 'Dr. Student');
        const formattedNameAr = displayName.startsWith('د.') ? displayName : `د. ${displayName}`;
        const formattedNameEn = displayName.startsWith('Dr.') ? displayName : `Dr. ${displayName}`;

        rankedStudents.push({
          rank: 0,
          id: p.id,
          nameEn: formattedNameEn,
          nameAr: formattedNameAr,
          facultyId: fac.id,
          facultyNameEn: fac.nameEn,
          facultyNameAr: fac.nameAr,
          questionsSolved: solved,
          accuracy: acc,
          streak: Number(st?.streak || p.daily_streak || p.streak_count || 1),
        });
      }
    }

    // Sort students by questions solved DESC, then accuracy DESC
    rankedStudents.sort((a, b) => {
      if (b.questionsSolved !== a.questionsSolved) {
        return b.questionsSolved - a.questionsSolved;
      }
      return b.accuracy - a.accuracy;
    });

    // Assign 1-based ranks
    rankedStudents.forEach((st, idx) => {
      st.rank = idx + 1;
    });

    // Aggregate faculties strictly based on real registered students and real solved questions
    const facultiesMap = new Map<string, { activeStudents: number; totalQuestions: number; totalAccuracySum: number }>();
    for (const fac of EGYPTIAN_MEDICAL_FACULTIES) {
      facultiesMap.set(fac.id, { activeStudents: 0, totalQuestions: 0, totalAccuracySum: 0 });
    }

    // Count real profiles per faculty
    for (const p of profilesList) {
      const fac = findFacultyForUniversity(p.university);
      const entry = facultiesMap.get(fac.id);
      if (entry) {
        entry.activeStudents += 1;
      }
    }

    // Add questions solved and accuracy from real students
    for (const st of rankedStudents) {
      const entry = facultiesMap.get(st.facultyId);
      if (entry) {
        entry.totalQuestions += st.questionsSolved;
        entry.totalAccuracySum += st.accuracy;
      }
    }

    const leaderboardFaculties: LeaderboardFaculty[] = EGYPTIAN_MEDICAL_FACULTIES.map((fac) => {
      const entry = facultiesMap.get(fac.id) || { activeStudents: 0, totalQuestions: 0, totalAccuracySum: 0 };
      const avgAccuracy = entry.activeStudents > 0 && entry.totalQuestions > 0
        ? Math.round(entry.totalAccuracySum / Math.max(1, rankedStudents.filter((s) => s.facultyId === fac.id).length))
        : 0;

      return {
        id: fac.id,
        nameEn: fac.nameEn,
        nameAr: fac.nameAr,
        cityEn: fac.cityEn,
        cityAr: fac.cityAr,
        icon: fac.icon,
        activeStudents: entry.activeStudents,
        totalQuestions: entry.totalQuestions, // Genuinely 0 if none
        accuracy: avgAccuracy,
      };
    });

    // Sort faculties by total real questions solved DESC, then active students DESC
    leaderboardFaculties.sort((a, b) => {
      if (b.totalQuestions !== a.totalQuestions) {
        return b.totalQuestions - a.totalQuestions;
      }
      return b.activeStudents - a.activeStudents;
    });

    const totalRealQuestionsSolved = rankedStudents.reduce((sum, s) => sum + s.questionsSolved, 0);

    return NextResponse.json(
      {
        success: true,
        students: rankedStudents,
        faculties: leaderboardFaculties,
        totalRealStudents: profilesList.length,
        totalRankedStudents: rankedStudents.length,
        totalRealQuestionsSolved,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (error: any) {
    console.error('Error fetching leaderboard data:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch leaderboard data' }, { status: 500 });
  }
}
