import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifyAdminSessionCookie } from '@/lib/adminAuth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith('/portal-x8f2');
  const isAdminApi = pathname.startsWith('/api/portal-x8f2');

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  // Allow login route and auth endpoint without prior session
  if (pathname === '/portal-x8f2/login' || pathname === '/api/portal-x8f2/auth') {
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  const cookieVal = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const isAuthorized = await verifyAdminSessionCookie(cookieVal);

  if (!isAuthorized) {
    if (isAdminApi) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const loginUrl = new URL('/portal-x8f2/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: ['/portal-x8f2/:path*', '/api/portal-x8f2/:path*'],
};
