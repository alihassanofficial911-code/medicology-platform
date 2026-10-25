import { NextRequest, NextResponse } from 'next/server';

/**
 * Official Sentry Envelope Tunneling Endpoint
 * 
 * Proxies Sentry error envelopes through the first-party domain to prevent ad-blocker drops
 * and simplify CSP connect-src requirements.
 */

export async function POST(request: NextRequest) {
  try {
    const envelope = await request.text();
    const lines = envelope.split('\n');
    if (lines.length < 2) {
      return NextResponse.json({ error: 'Invalid envelope' }, { status: 400 });
    }

    const header = JSON.parse(lines[0]);
    const dsn = header.dsn;
    if (!dsn) {
      return NextResponse.json({ error: 'Missing DSN in envelope' }, { status: 400 });
    }

    const dsnUrl = new URL(dsn);
    const projectId = dsnUrl.pathname.replace('/', '');

    // Allow only legitimate sentry domains
    const allowedHosts = ['.sentry.io', '.ingest.sentry.io', '.ingest.de.sentry.io', '.ingest.us.sentry.io'];
    const isAllowedHost = allowedHosts.some((h) => dsnUrl.hostname.endsWith(h));
    if (!isAllowedHost) {
      return NextResponse.json({ error: 'Target host not allowed' }, { status: 403 });
    }

    const upstreamUrl = `https://${dsnUrl.hostname}/api/${projectId}/envelope/`;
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
