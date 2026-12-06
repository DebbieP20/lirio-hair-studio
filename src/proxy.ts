import { type NextRequest, NextResponse } from "next/server";

// Two pages: English at "/" and Spanish at "/es" (src/app/[lang]/page.tsx).
export const config = { matcher: ["/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)"] };

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/es" || pathname === "/es/") {
    url.pathname = "/es";
    return NextResponse.rewrite(url);
  }
  // Only the home page exists; anything else is the not-found page (with a real 404).
  url.pathname = pathname === "/" ? "/en" : "/en/__not-found";
  return NextResponse.rewrite(url);
}
