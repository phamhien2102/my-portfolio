import { NextResponse, type NextRequest } from "next/server";

import {
  IELTS_HUB_COOKIE,
  isIeltsHubCookieValid,
  sanitizeIeltsHubNext,
} from "@/lib/ielts-hub-auth";

/**
 * Gate the whole `/ielts-hub/*` tree. Unlocked requests pass through; locked deep links bounce
 * to the hub password form with a sanitized `?next=` return path.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const unlocked = isIeltsHubCookieValid(request.cookies.get(IELTS_HUB_COOKIE)?.value);

  if (unlocked) return NextResponse.next();

  // The unlock form lives on the hub itself.
  if (pathname === "/ielts-hub") return NextResponse.next();

  const next = sanitizeIeltsHubNext(`${pathname}${search}`);
  const unlock = request.nextUrl.clone();
  unlock.pathname = "/ielts-hub";
  unlock.search = "";
  unlock.searchParams.set("next", next);
  return NextResponse.redirect(unlock);
}

export const config = {
  matcher: ["/ielts-hub", "/ielts-hub/:path*"],
};
