import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import buildInfo from '@/lib/build-info.json';
import { authenticateRequest } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  try {
    // 0. Supabase Keep-Alive Ping (touches Postgres to register real activity & prevent pause)
    let supabaseStatus = 'not_configured';
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin
          .from('modules')
          .select('id', { count: 'exact', head: true });
        supabaseStatus = error ? 'degraded' : 'active';
      } catch {
        supabaseStatus = 'error';
      }
    }

    const auth = await authenticateRequest(request);
    const isAdmin = auth?.user?.role === 'admin';

    // 1. Minimal Public Health Response (Privacy & Information Security)
    if (!isAdmin) {
      return NextResponse.json(
        {
          status: 'ok',
          timestamp: new Date().toISOString(),
          supabase: supabaseStatus,
        },
        {
          status: 200,
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
          },
        }
      );
    }

    // 2. Admin-Only Detailed Telemetry & Operational Health
    const memory = process.memoryUsage();
    const siteSettings = await db.siteSettings.get();
    const questionsCount = (await db.questions.findMany({ limit: 1 })).total;
    const students = await db.profiles.getAllStudents();

    const hasSupabaseUrl = Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project')
    );
    const hasSupabaseKey = Boolean(
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
        !process.env.SUPABASE_SERVICE_ROLE_KEY.includes('your-service')
    );
    const isSupabaseConfigured = hasSupabaseUrl && hasSupabaseKey;

    const dbMode = isSupabaseConfigured ? 'supabase_postgres' : 'local_json';
    const dbStatus = isSupabaseConfigured ? 'connected' : 'not_configured';

    return NextResponse.json({
      status: 'ok',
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
        status: dbStatus,
        mode: dbMode,
        isConfigured: isSupabaseConfigured,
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
        error: error.message || 'Health check error',
        responseTimeMs: Date.now() - startTime,
      },
      { status: 500 }
    );
  }
}
