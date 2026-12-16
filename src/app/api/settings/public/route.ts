import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const settings = await db.siteSettings.get();
    return NextResponse.json(
      {
        success: true,
        settings: {
          academicClaimsVisible: Boolean(settings.academicClaimsVisible),
          sourcesSectionVisible: Boolean(settings.sourcesSectionVisible),
        },
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch {
    return NextResponse.json({ error: 'Failed to fetch public settings' }, { status: 500 });
  }
}
