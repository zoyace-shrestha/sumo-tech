// 📖 Docs: obsidian/frontend/seo-metadata.md

/**
 * The route registry — every public page the site serves, in one list.
 *
 * `sitemap.xml`, `/llms.txt` and the breadcrumb JSON-LD all read it, so a page
 * can't be in one and missing from another. `.claude/scripts/verify.sh` FAILs
 * when an `app/**\/page.tsx` has no entry here — a route left out of a
 * hand-kept sitemap array was the most common SEO miss on sites built from
 * this starter.
 *
 * Plain data, no imports: a client component (a nav, a footer) may read it
 * without pulling in `siteConfig` (server-only, it ships zod).
 */

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface SiteRoute {
  /** The path, no trailing slash (`/`, `/about`, `/services/branding`). */
  path: `/${string}`;
  /** A short name — the breadcrumb, the `/llms.txt` link text, a nav label. */
  label: string;
  /**
   * What the page gives a reader, one sentence — `/llms.txt` lists it. The
   * home page falls back to `siteConfig.description`.
   */
  summary?: string;
  /** `false` keeps it out of `sitemap.xml` and `/llms.txt` (set `noIndex` on its metadata too). */
  indexable: boolean;
  /**
   * When the page's content last really changed — `YYYY-MM-DD`. Omitted → no
   * `<lastmod>`. Never the build time: a date that moves on every deploy
   * teaches Google to ignore the site's dates.
   */
  updated?: string;
  changeFrequency?: ChangeFrequency;
  /** 0–1, relative to the site's other pages. */
  priority?: number;
  /** The parent's path, for the breadcrumb trail. Omitted → the home page. */
  parent?: `/${string}`;
  /**
   * Multi-language sites only (skill: i18n-seo): every language version of
   * this page — hreflang code → path, **its own included** — the same map on
   * each version's entry, e.g. `{ en: "/about", de: "/de/uber-uns" }`.
   * `x-default` → the first listed unless named. Feeds hreflang in `<head>`
   * (`routeLanguages()` in `src/utils/seo/hreflang.ts`) and `sitemap.xml`.
   */
  alternates?: Readonly<Record<string, `/${string}`>>;
}

/**
 * One entry per route in `src/app`. A new page = a new entry here, in the same
 * change (obsidian/workflows/new-page.md). `/robot-view` is never listed — it
 * is served under `/`.
 */
export const ROUTES = [
  {
    path: "/",
    label: "Home",
    indexable: true,
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/about",
    label: "About",
    summary:
      "Why SumoTech started, what the studio cares about and who clients work with.",
    indexable: true,
    updated: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services",
    label: "Services",
    summary: "The five services: product design, web platforms, custom software, AI and automation, embedded teams.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/product-design",
    label: "Product design",
    summary: "Research, flows, screens and a design system for tools people find hard to use.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.8,
    parent: "/services",
  },
  {
    path: "/services/web-platforms",
    label: "Web platforms",
    summary: "Content plan, design, build and easy editing for large websites.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.8,
    parent: "/services",
  },
  {
    path: "/services/custom-software",
    label: "Custom software",
    summary: "One shared system for processes that still live in spreadsheets.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.8,
    parent: "/services",
  },
  {
    path: "/services/ai-and-automation",
    label: "AI and automation",
    summary: "Trials, automated steps and human checks for work a team repeats every week.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.8,
    parent: "/services",
  },
  {
    path: "/outsourcing",
    label: "Outsourcing",
    summary: "Designers and engineers in Nepal who work inside a client’s team, and how to start.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work",
    label: "Our work",
    summary: "Projects for public institutions, a university, an AI product and a hotel supplier.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work/mississippi-secretary-of-state",
    label: "Mississippi Secretary of State",
    summary: "A statewide public service website, from elections to business filings.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/work/nebraska-water-energy-environment",
    label: "Nebraska Water, Energy and Environment",
    summary: "One state website for water, energy, land and air in Nebraska.",
    indexable: true,
    updated: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/work/youanai",
    label: "Youanai",
    summary: "Six AI marketing tools built on one shared brain.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/work/nebraska-racing-and-gaming",
    label: "Nebraska Racing and Gaming",
    summary: "The public website of the Nebraska Racing and Gaming Commission.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/work/nebraska-today",
    label: "Nebraska Today",
    summary: "The news site of the University of Nebraska–Lincoln.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/work/sumo-world",
    label: "Sumo World",
    summary: "The website of a women-led hotel linen supplier in Kathmandu.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/work",
  },
  {
    path: "/clients",
    label: "Clients",
    summary: "Who SumoTech works with.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/about",
  },
  {
    path: "/our-people",
    label: "Our People",
    summary: "The team, how it works together, and how to join.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
    parent: "/about",
  },
  {
    path: "/insights",
    label: "Insights",
    summary: "Short, practical notes on outsourcing, product, technology and business.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/insights/how-to-brief-an-outsourced-team",
    label: "How to brief an outsourced team",
    summary: "A one-page brief that helps an outsourced team start well.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.6,
    parent: "/insights",
  },
  {
    path: "/faq",
    label: "FAQ",
    summary: "How projects start, how long they take, what they cost and what happens after launch.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/contact",
    label: "Contact",
    summary: "The project form, and what happens after you send it.",
    indexable: true,
    updated: "2026-12-30",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/privacy-policy",
    label: "Privacy Policy",
    summary:
      "What the site collects, why, how long it is kept, and the choices a visitor has.",
    indexable: true,
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    path: "/terms-and-conditions",
    label: "Terms and Conditions",
    summary: "The rules for using this website.",
    // A draft: list it once a lawyer has checked the wording.
    indexable: false,
  },
  {
    path: "/message-sent",
    label: "Message sent",
    indexable: false,
  },
] as const satisfies readonly SiteRoute[];

export type RoutePath = (typeof ROUTES)[number]["path"];

/** The registry entry for a path, if it has one. */
export const findRoute = (path: string): SiteRoute | undefined =>
  (ROUTES as readonly SiteRoute[]).find((route) => route.path === path);

/** Home → … → the page, following `parent`. Unknown paths give `[]`. */
export function routeTrail(path: string): SiteRoute[] {
  const trail: SiteRoute[] = [];
  let current = findRoute(path);
  // The length guard stops a `parent` cycle typed by mistake.
  while (current && trail.length < ROUTES.length) {
    trail.unshift(current);
    if (current.path === "/") break;
    current = findRoute(current.parent ?? "/");
  }
  return trail;
}
