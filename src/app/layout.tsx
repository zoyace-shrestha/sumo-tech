import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import {
  generateMetadata,
  generateViewport,
} from "@/utils/seo/generate-page-metadata";
import { getSiteStructuredData } from "@/utils/seo/structured-data";

import { JsonLd } from "@/components/common/json-ld";
import { originSyncScript } from "@/components/common/origin-sync";
import { ReducedMotion } from "@/components/common/reduced-motion";
import { ScrollLayout } from "@/layouts/scroll-layout";
import { siteConfig } from "@/lib/site";

import "@/app/globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});

const lato = localFont({
  src: [
    { path: "./fonts/lato.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-bold-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = generateMetadata();
export const viewport: Viewport = generateViewport();

/**
 * The root layout. Keep it static: nothing here (or in any page) may read
 * `headers()` / `cookies()` — that renders every route per request. Robots are
 * told apart in `src/proxy.ts` instead (obsidian/frontend/robot-form.md).
 *
 * No consent banner: the site sets no cookies and has no analytics. Mount
 * `<LazyCookie />` and its flag script (components/common/Cookie) before adding
 * any (ADR-0031).
 *
 * There is deliberately no `app/loading.tsx`: even one that returns `null`
 * wraps the page in a Suspense boundary, and the server then streams the whole
 * page inside `<div hidden>` — crawlers that don't run JS (most AI crawlers)
 * read a page whose content is hidden. Add a loading state per route, only
 * with a real skeleton.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `data-intro` is set on <html> by INTRO_SCRIPT (home view) before hydration.
    <html lang={siteConfig.locale.split("_")[0]} suppressHydrationWarning>
      <body className={`${inter.variable} ${lato.variable}`}>
        {/* Without JavaScript nothing would ever reveal the content. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {/* Canonical + share URLs follow the origin serving the page. */}
        <script
          dangerouslySetInnerHTML={{ __html: originSyncScript(siteConfig.url) }}
        />
        <JsonLd data={getSiteStructuredData()} />
        <ScrollLayout>
          <ReducedMotion />
          {children}
        </ScrollLayout>
      </body>
    </html>
  );
}
