import { NextRequest, NextResponse } from 'next/server';

const LICENSEHUB_API = 'https://licensehub-api.qhkmdev90.workers.dev';

/**
 * POST /api/license/validate
 * Proxy to LicenseHub for license validation
 *
 * Body: { licenseKey, productSlug, deviceId }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.licenseKey || !body.productSlug || !body.deviceId) {
      return NextResponse.json(
        { valid: false, error: 'Missing required fields: licenseKey, productSlug, deviceId' },
        { status: 400 }
      );
    }

    // Forward to LicenseHub with service key
    const response = await fetch(`${LICENSEHUB_API}/api/licenses/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Key': process.env.LICENSEHUB_SERVICE_KEY || '',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('License validate proxy error:', error);
    return NextResponse.json(
      { valid: false, error: 'Validation service unavailable' },
      { status: 500 }
    );
  }
}
