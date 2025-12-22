import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware to capture affiliate referral codes from any page URL.
 *
 * When a user visits superutils.app?ref=CODE, this middleware:
 * 1. Extracts the ref parameter
 * 2. Redirects to /api/affiliates/track (same-origin proxy)
 * 3. The proxy sets cookies and redirects back to the original page (without ref param)
 */
export function middleware(request: NextRequest) {
  const { searchParams, pathname } = request.nextUrl;
  const ref = searchParams.get('ref') || searchParams.get('affiliate');

  // Skip if:
  // - No ref parameter
  // - Already on the tracking endpoint
  // - API routes (except our tracking endpoint)
  // - Static files
  if (
    !ref ||
    pathname.startsWith('/api/affiliates/track') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Build the original URL without the ref parameter (to redirect back to)
  const cleanUrl = new URL(request.url);
  cleanUrl.searchParams.delete('ref');
  cleanUrl.searchParams.delete('affiliate');

  // Redirect to our tracking proxy
  const trackUrl = new URL('/api/affiliates/track', request.url);
  trackUrl.searchParams.set('ref', ref);
  trackUrl.searchParams.set('redirect', cleanUrl.pathname + cleanUrl.search);

  return NextResponse.redirect(trackUrl);
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - API routes (handled separately)
     * - Static files
     * - Image optimization
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)',
  ],
};
