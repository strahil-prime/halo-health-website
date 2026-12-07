import { NextResponse, type NextRequest } from 'next/server';

/**
 * English lives at the root. Requests without a language prefix are served
 * from the `[lang]` segment as English; `/en/...` redirects to the root so
 * each page has one address. `/sr/...` and `/ru/...` pass straight through.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }
  if (/^\/(sr|ru)(\/|$)/.test(pathname)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and any file with an extension (images, fonts…).
  matcher: ['/((?!_next/|api/|.*\\.[\\w]+$).*)'],
};
