import { NextResponse, type NextRequest } from "next/server";
import { getRedirects } from "./lib/content";

const redirectMap = new Map<string, { destination: string; permanent: boolean }>();
for (const rule of getRedirects()) {
  const normalized =
    rule.source.length > 1 && rule.source.endsWith("/")
      ? rule.source.slice(0, -1)
      : rule.source;
  redirectMap.set(normalized, {
    destination: rule.destination,
    permanent: rule.permanent,
  });
  redirectMap.set(rule.source, {
    destination: rule.destination,
    permanent: rule.permanent,
  });
}

function applySecurityHeaders(response: NextResponse, pathname: string) {
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/keystatic" ||
    pathname.startsWith("/keystatic/") ||
    pathname.startsWith("/api/keystatic")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const exactRule =
    redirectMap.get(pathname) ||
    (pathname.length > 1 && pathname.endsWith("/")
      ? redirectMap.get(pathname.slice(0, -1))
      : undefined);

  if (exactRule) {
    const targetUrl = exactRule.destination.startsWith("http")
      ? new URL(exactRule.destination)
      : new URL(exactRule.destination, request.url);
    const res = NextResponse.redirect(targetUrl, exactRule.permanent ? 301 : 302);
    return applySecurityHeaders(res, pathname);
  }

  const res = NextResponse.next();
  return applySecurityHeaders(res, pathname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
