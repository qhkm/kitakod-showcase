import { NextRequest, NextResponse } from 'next/server';

const LICENSEHUB_API = 'https://licensehub-api.qhkmdev90.workers.dev';

/**
 * POST /api/affiliates/apply
 *
 * Same-origin proxy for affiliate registration.
 * Forwards request to LicenseHub API to avoid CORS issues.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${LICENSEHUB_API}/api/affiliates/apply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Affiliate apply proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
