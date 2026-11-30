import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    let modulesCount: number | null = null;
    let questionsCount: number | null = null;
    let dbStatus = 'not_configured';

    if (isSupabaseServerConfigured && supabaseAdmin) {
      // Execute lightweight real read queries to keep PostgreSQL active & prevent 7-day inactivity pause
      const [modulesRes, questionsRes] = await Promise.all([
        supabaseAdmin.from('modules').select('id', { count: 'exact', head: true }),
        supabaseAdmin.from('questions').select('id', { count: 'exact', head: true }),
      ]);

      modulesCount = modulesRes.count;
      questionsCount = questionsRes.count;
      dbStatus = modulesRes.error ? 'degraded' : 'active';
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Supabase keep-alive ping executed successfully',
        timestamp: new Date().toISOString(),
        supabase: {
          status: dbStatus,
          isConfigured: isSupabaseServerConfigured,
          modulesCount,
          questionsCount,
        },
        latencyMs: Date.now() - startTime,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Keep-alive ping failed',
        timestamp: new Date().toISOString(),
        latencyMs: Date.now() - startTime,
      },
      { status: 500 }
    );
  }
}
