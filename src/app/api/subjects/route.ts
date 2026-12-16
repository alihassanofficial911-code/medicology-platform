import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { isActiveLotusDepartment } from '@/lib/data/lotusAppliedHealth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    const user = auth?.user || null;
    const isAdmin = user?.role === 'admin';
    const isVerifiedLotus =
      user?.facultyType === 'applied_health_lotus' &&
      user.verificationStatus === 'verified';

    const { searchParams } = new URL(request.url);
    const facultyFilter = searchParams.get('facultyType');
    const departmentFilter = searchParams.get('departmentId');
    const yearFilter = searchParams.get('yearLevel')
      ? Number(searchParams.get('yearLevel'))
      : null;

    const [allSubjects, rawCounts] = await Promise.all([
      db.subjects.getAll(),
      db.questions.getCounts(),
    ]);

    let filtered = allSubjects;
    if (!isAdmin) {
      filtered = filtered.filter((s) => {
        if (s.facultyType !== 'applied_health_lotus') return true;
        if (!s.departmentId || s.departmentId === 'shared') return true;
        if (isActiveLotusDepartment(s.departmentId)) return true;
        return Boolean(isVerifiedLotus && user?.departmentId === s.departmentId);
      });
    }
    if (facultyFilter === 'medicine' || facultyFilter === 'applied_health_lotus') {
      filtered = filtered.filter(
        (s) => (s.facultyType || 'medicine') === facultyFilter
      );
    }
    if (departmentFilter && departmentFilter !== 'all') {
      filtered = filtered.filter(
        (s) => !s.departmentId || s.departmentId === 'shared' || s.departmentId === departmentFilter
      );
    }
    if (yearFilter && Number.isInteger(yearFilter)) {
      filtered = filtered.filter((s) => s.yearLevel === yearFilter);
    }

    const subjects = filtered.map((s) => {
      const isLotus = s.facultyType === 'applied_health_lotus';
      const canViewHandouts = !isLotus || isAdmin || isVerifiedLotus;

      const subAtts = Array.isArray(s.attachments) ? s.attachments : [];
      const chapAttTotal = (s.chapters || []).reduce(
        (acc, c) => acc + (Array.isArray(c.attachments) ? c.attachments.length : 0),
        0
      );

      // Strict 0 questions for empty Lotus subjects; live DB counts across all subjects
      const qCount = rawCounts[s.id] ?? 0;

      return {
        ...s,
        questionCount: qCount,
        questionsCount: qCount,
        attachmentsCount: subAtts.length + chapAttTotal,
        attachments: canViewHandouts ? subAtts : [],
        chapters: (s.chapters || []).map((c) => ({
          ...c,
          attachmentsCount: Array.isArray(c.attachments) ? c.attachments.length : 0,
          attachments: canViewHandouts ? c.attachments || [] : [],
        })),
      };
    });

    return NextResponse.json(
      {
        success: true,
        subjects,
        countsBySubject: rawCounts,
      },
      {
        headers: {
          'Cache-Control': 'private, no-store',
        },
      }
    );
  } catch (error: any) {
    console.error('Error in GET /api/subjects:', error);
    return NextResponse.json(
      { error: 'فشل جلب بيانات المقررات الدراسية' },
      { status: 500 }
    );
  }
}
