// 📖 Docs: obsidian/frontend/robot-form.md

import { NextResponse, type NextRequest } from "next/server";

import { findRoute } from "@/lib/routes";
import { isBotUserAgent } from "@/utils/bot-ua";

const ROBOT_ROOT = "/robot-view";

/**
 * Robots get the animated pages at rest.
 *
 * A crawler, an AI crawler or a lab tool (Lighthouse, PageSpeed) asking for a
 * page is rewritten to its robot form, `/robot-view/<path>`: the same view,
 * content, metadata and canonical, without the intro and the motion a robot
 * never watches, and with every line of copy in the served HTML. Both routes
 * stay static: the UA is read here, not with `headers()` in the page, so the
 * human page stays prerendered and CDN-cached. A person who types a
 * `/robot-view` address is sent to the page itself.
 *
 * A new page needs its first path segment in `matcher` (Next reads it as a
 * literal) and an entry in `src/views/robot-pages.tsx`, which TypeScript asks for.
 */
export function proxy(request: NextRequest) {
  const bot = isBotUserAgent(request.headers.get("user-agent"));
  const { pathname } = request.nextUrl;
  if (pathname === ROBOT_ROOT || pathname.startsWith(`${ROBOT_ROOT}/`)) {
    const page = pathname.slice(ROBOT_ROOT.length) || "/";
    return bot || !findRoute(page)
      ? NextResponse.next()
      : NextResponse.redirect(new URL(page, request.url));
  }
  if (bot && findRoute(pathname)) {
    const robotForm = pathname === "/" ? ROBOT_ROOT : `${ROBOT_ROOT}${pathname}`;
    return NextResponse.rewrite(new URL(robotForm, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/about",
    "/services/:path*",
    "/outsourcing",
    "/work/:path*",
    "/clients",
    "/our-people",
    "/insights/:path*",
    "/faq",
    "/contact",
    "/message-sent",
    "/privacy-policy",
    "/terms-and-conditions",
    "/robot-view/:path*",
  ],
};
