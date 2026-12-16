import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdminRequest } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all') === 'true';

    if (all) {
      // Check admin
      const adminAuth = await requireAdminRequest(request);
      if (!adminAuth) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }
      const testimonials = await db.testimonials.getAll();
      return NextResponse.json(
        { success: true, testimonials },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // Public only gets real approved testimonials
    const testimonials = await db.testimonials.getApprovedReal();
    return NextResponse.json(
      { success: true, testimonials },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    const created = await db.testimonials.create({
      name: body.name,
      university: body.university,
      yearLevel: body.yearLevel,
      rating: body.rating || 5,
      scoreHighlight: body.scoreHighlight,
      quoteAr: body.quoteAr,
      quoteEn: body.quoteEn || body.quoteAr,
      isApproved: true,
      isGenerated: false,
    });

    return NextResponse.json({ success: true, testimonial: created });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create testimonial' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const updatedStatus = await db.testimonials.toggleApproval(id);
    return NextResponse.json({ success: true, isApproved: updatedStatus });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update testimonial' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const deleted = await db.testimonials.delete(id);
    return NextResponse.json({ success: deleted });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 });
  }
}
