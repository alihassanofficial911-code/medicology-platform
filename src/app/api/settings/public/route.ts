import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const settings = await db.siteSettings.get();
    return NextResponse.json({
      success: true,
      settings: {
        academicClaimsVisible: Boolean(settings.academicClaimsVisible),
        sourcesSectionVisible: Boolean(settings.sourcesSectionVisible),
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch public settings' }, { status: 500 });
  }
}
