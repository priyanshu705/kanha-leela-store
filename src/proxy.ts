import { NextResponse, type NextRequest } from "next/server";

const locales = ["hi", "en"];

// Send visitors without a language prefix to /hi (default) or /en if their browser prefers English.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const pref = request.headers.get("accept-language") || "";
  const lang = /^en\b/i.test(pref) && !/hi/i.test(pref) ? "en" : "hi";
  request.nextUrl.pathname = `/${lang}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = { matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"] };
