// 📖 Docs: obsidian/frontend/robot-form.md

import { NextResponse, type NextRequest } from "next/server";

import { isBotUserAgent } from "@/utils/bot-ua";

const ROBOT_FORMS: Readonly<Record<string, string>> = {
  "/": "/robot-view",
  "/about": "/robot-view/about",
};

/**
 * Robots get the animated pages at rest.
 *
 * A crawler, an AI crawler or a lab tool (Lighthouse, PageSpeed) asking for `/`
 * is rewritten to `/robot-view`: the same view, content, metadata and
 * canonical — without the intro and the motion a robot never watches, and
 * with every line of copy in the served HTML. Both routes stay static: the UA
 * is read here, not with `headers()` in the page, so the human `/` stays
 * prerendered and CDN-cached. A person who types `/robot-view` is sent to `/`.
 *
 * `/about` → `/robot-view/about` works the same way. A new animated page needs
 * a line in `ROBOT_FORMS`, in `matcher`, and a route under `app/robot-view/`.
 */
export function proxy(request: NextRequest) {
  const bot = isBotUserAgent(request.headers.get("user-agent"));
  const { pathname } = request.nextUrl;
  if (bot) {
    const robotForm = ROBOT_FORMS[pathname];
    return robotForm
      ? NextResponse.rewrite(new URL(robotForm, request.url))
      : NextResponse.next();
  }
  const page = Object.keys(ROBOT_FORMS).find(
    (path) => ROBOT_FORMS[path] === pathname,
  );
  if (page) return NextResponse.redirect(new URL(page, request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/about", "/robot-view", "/robot-view/about"],
};
