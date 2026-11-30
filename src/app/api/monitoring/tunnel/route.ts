import { NextRequest, NextResponse } from 'next/server';

/**
 * Official Sentry Envelope Tunneling Endpoint
 * 
 * Proxies Sentry error envelopes through the first-party domain to prevent ad-blocker drops
 * and simplify CSP connect-src requirements.
 */

const MAX_ENVELOPE_BYTES = 512 * 1024;

export async function POST(request: NextRequest) {
  try {
    const configuredDsnRaw = process.env.NEXT_PUBLIC_SENTRY_DSN?.trim();
    if (!configuredDsnRaw) {
      return NextResponse.json({ error: 'Sentry tunnel not configured' }, { status: 503 });
    }

    let configuredDsn: URL;
    try {
      configuredDsn = new URL(configuredDsnRaw);
    } catch {
      return NextResponse.json({ error: 'Sentry tunnel misconfigured' }, { status: 503 });
    }
    const configuredProjectId = configuredDsn.pathname.replace(/^\/+|\/+$/g, '');

    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_ENVELOPE_BYTES) {
      return NextResponse.json({ error: 'Envelope too large' }, { status: 413 });
    }

    const envelope = await request.text();
    if (Buffer.byteLength(envelope, 'utf8') > MAX_ENVELOPE_BYTES) {
      return NextResponse.json({ error: 'Envelope too large' }, { status: 413 });
    }

    const lines = envelope.split('\n');
    if (lines.length < 2) {
      return NextResponse.json({ error: 'Invalid envelope' }, { status: 400 });
    }

    const header = JSON.parse(lines[0]);
    const dsn = header.dsn;
    if (!dsn || typeof dsn !== 'string') {
      return NextResponse.json({ error: 'Missing DSN in envelope' }, { status: 400 });
    }

    const dsnUrl = new URL(dsn);
    const projectId = dsnUrl.pathname.replace(/^\/+|\/+$/g, '');

    if (
      dsnUrl.protocol !== 'https:' ||
      dsnUrl.hostname !== configuredDsn.hostname ||
      projectId !== configuredProjectId
    ) {
      return NextResponse.json({ error: 'Target DSN not allowed' }, { status: 403 });
    }

    const upstreamUrl = `https://${configuredDsn.hostname}/api/${configuredProjectId}/envelope/`;
    const res = await fetch(upstreamUrl, {
      method: 'POST',
      body: envelope,
      headers: {
        'Content-Type': 'application/x-sentry-envelope',
      },
    });

    return new NextResponse(await res.text(), { status: res.status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
