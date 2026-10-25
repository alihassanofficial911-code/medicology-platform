import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import buildInfo from '@/lib/build-info.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  const startTime = Date.now();
  try {
    const memory = process.memoryUsage();
    const siteSettings = await db.siteSettings.get();
    const questionsCount = (await db.questions.findMany({ limit: 1 })).total;
    const students = await db.profiles.getAllStudents();

    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: {
        commit: buildInfo.commit,
        buildTime: buildInfo.buildTime,
      },
      uptimeSeconds: Math.floor(process.uptime()),
      nodeVersion: process.version,
      memory: {
        rssMb: Math.round((memory.rss / (1024 * 1024)) * 100) / 100,
        heapUsedMb: Math.round((memory.heapUsed / (1024 * 1024)) * 100) / 100,
        heapTotalMb: Math.round((memory.heapTotal / (1024 * 1024)) * 100) / 100,
      },
      database: {
        status: 'connected',
        mode: process.env.NODE_ENV === 'production' ? 'supabase_postgres' : 'internal_json',
        totalQuestions: questionsCount,
        totalStudents: students.length,
      },
      settings: {
        maintenanceMode: siteSettings.maintenanceMode || false,
        dailyAnswerLimitSubscribed: siteSettings.dailyAnswerLimitSubscribed || 400,
        dailyAnswerLimitTrial: siteSettings.dailyAnswerLimitTrial || 20,
      },
      responseTimeMs: Date.now() - startTime,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        status: 'degraded',
        timestamp: new Date().toISOString(),
        error: error.message || 'Health check error',
        responseTimeMs: Date.now() - startTime,
      },
      { status: 500 }
    );
  }
}
