import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = ["/postulaciones", "/solicitudes"];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isProtected = protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(path + "/")
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get("myomm_internal_auth")?.value;

  if (authCookie === "ok") {
    return NextResponse.next();
  }

  const loginUrl = new URL("/interna/login", request.url);
  loginUrl.searchParams.set("next", pathname + search);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/postulaciones/:path*", "/solicitudes/:path*"],
};