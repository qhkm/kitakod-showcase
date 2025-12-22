import { NextRequest, NextResponse } from 'next/server';

const LICENSEHUB_API = 'https://licensehub-api.qhkmdev90.workers.dev';
const COOKIE_DURATION_DAYS = 30;

/**
 * GET /api/affiliates/track?ref=CODE&redirect=/path
 *
 * Same-origin proxy for affiliate tracking.
 * Sets cookie on superutils.app domain so checkout can read it.
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const ref = searchParams.get('ref') || searchParams.get('affiliate');
  const redirectTo = searchParams.get('redirect') || '/';

  // If no ref, just redirect
  if (!ref) {
    return NextResponse.redirect(new URL(redirectTo, request.url));
  }

  try {
    // Validate affiliate exists and is active (optional - could skip for speed)
    const validateResponse = await fetch(
      `${LICENSEHUB_API}/api/affiliates/codes/validate`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: ref }),
      }
    );

    // Even if validation fails, we still set the cookie
    // The conversion handler will validate again at purchase time
    const isValidAffiliate = validateResponse.ok;

    // Generate a visitor ID for tracking
    const visitorId = crypto.randomUUID();

    // Create redirect response
    const response = NextResponse.redirect(new URL(redirectTo, request.url));

    // Set cookies on our domain (superutils.app)
    const maxAge = COOKIE_DURATION_DAYS * 24 * 60 * 60;

    response.cookies.set('affiliate_ref', ref.toUpperCase(), {
      maxAge,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      httpOnly: false, // Need to read from client for checkout
    });

    response.cookies.set('visitor_id', visitorId, {
      maxAge: 365 * 24 * 60 * 60, // 1 year
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      httpOnly: false,
    });

    // Log tracking event to LicenseHub (fire and forget)
    fetch(`${LICENSEHUB_API}/api/affiliates/track`, {
      method: 'GET',
      headers: {
        'X-Forwarded-For': request.headers.get('x-forwarded-for') || '',
        'User-Agent': request.headers.get('user-agent') || '',
      },
    }).catch(() => {
      // Ignore errors - tracking is best-effort
    });

    return response;
  } catch (error) {
    console.error('Affiliate tracking error:', error);
    // On error, still redirect but without setting cookies
    return NextResponse.redirect(new URL(redirectTo, request.url));
  }
}
