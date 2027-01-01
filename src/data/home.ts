/**
 * Every word and picture on the home page.
 *
 * PLACEHOLDER marks copy that still needs the real thing before launch: the
 * four numbers. The list
 * is repeated in README.md → "Before you launch".
 */
import type { HeadlineText } from "@/components/ui/headline";
import type { PointText } from "@/components/ui/point";

import { POSTS } from "./insights";
import { PROJECT_CARDS } from "./projects";
import { SERVICES } from "./services";
import { FAQ_GROUPS } from "./support";
import { TESTIMONIALS } from "./testimonials";

export const hero = {
  headline: { start: "We design and build software that moves", accent: "business forward." },
  lead: "Product design, engineering and embedded teams for companies that need to ship, not stall. One partner from the first sketch to the live system.",
  primary: { label: "Start something better", href: "#contact" },
  secondary: { label: "See our work", href: "#work" },
} as const;

/** A client's logo, cut out for a light ground. `size` makes them look equally big. */
export interface ClientLogoImage {
  name: string;
  src: string;
  width: number;
  height: number;
  size: `h-${string}`;
}

export const promise = {
  headline: { start: "Good business runs on better systems.", accent: "We build them." },
  lead: "SumoTech is a software design and development agency in Kathmandu, Nepal. We work with public institutions, universities and product companies in the United States and Nepal.",
  clientsLabel: "Trusted by",
  clients: [
    { name: "Michael Watson, Mississippi Secretary of State", src: "/assets/clients/mississippi-secretary-of-state.webp", width: 798, height: 156, size: "h-13" },
    { name: "Youanai", src: "/assets/clients/youanai.webp", width: 825, height: 120, size: "h-7.5" },
    { name: "Nebraska Department of Water, Energy, and Environment", src: "/assets/clients/nebraska-water-energy-environment.webp", width: 644, height: 144, size: "h-12" },
    { name: "Nebraska Today", src: "/assets/clients/nebraska-today.webp", width: 737, height: 132, size: "h-10" },
    { name: "Dogwood", src: "/assets/clients/dogwood.webp", width: 571, height: 115, size: "h-11" },
    { name: "Nebraska Racing and Gaming Commission", src: "/assets/clients/nebraska-racing-and-gaming.webp", width: 638, height: 144, size: "h-12" },
    { name: "Nebraska Department of Agriculture", src: "/assets/clients/nebraska-agriculture.webp", width: 629, height: 144, size: "h-12" },
  ],
} as const satisfies { clients: readonly ClientLogoImage[] } & Record<string, unknown>;

export const services: { headline: HeadlineText; items: readonly PointText[]; all: string } = {
  headline: { start: "What we do", accent: "for your business." },
  items: SERVICES.map(({ title, text }) => ({ title, text })),
  all: "Explore all services",
};

export const nepal = {
  headline: { start: "Why Nepal?", accent: "Because the work gets done." },
  lead: "Our team is based in Nepal and works as part of yours.",
  points: [
    { title: "A deep pool of talent", text: "Designers and engineers who work in English and in the tools you already use." },
    { title: "Senior skills, sensible cost", text: "Put more of your budget into the product and less into overhead." },
    { title: "One team, one rhythm", text: "Shared standups, shared boards and a weekly release you can see." },
  ],
  link: { label: "See how outsourcing works", href: "/outsourcing" },
  clock: {
    title: "A working day that hands over",
    note: "Each team’s local hours, on a New York winter clock",
    summary: "Kathmandu works 9:00 to 18:00 while it is evening and night in New York. New York then works 9:00 to 17:00.",
    // Share of a New York day that starts at 18:00. Kathmandu is 10 h 45 min ahead in winter.
    rows: [
      { city: "Kathmandu", hours: "9:00 – 18:00", left: "17.7%", width: "37.5%", ours: true },
      { city: "New York", hours: "9:00 – 17:00", left: "62.5%", width: "33.3%", ours: false },
    ],
    marks: ["18:00", "00:00", "06:00", "12:00", "18:00"],
    text: "Work you hand over at the end of your day can move forward while you sleep.",
  },
} as const;

/** Counted from `projects.ts` and the client list; the owner confirms them before launch. */
export const numbers = {
  headline: { start: "The numbers", accent: "behind the work." },
  years: { value: 4, label: "Years of building", note: "Since 2022", marks: ["2022", "2023", "2024", "2025", "2026"] },
  clients: { value: 8, label: "Clients served", note: "Government, education, hospitality and product" },
  projects: { value: 9, label: "Projects delivered", note: "From Mississippi to Kathmandu" },
  awards: { value: 2, label: "Gold awards", note: "Mississippi Secretary of State, and Nebraska Water, Energy and Environment" },
} as const;

export interface Industry extends PointText {
  /** The project that shows it. */
  slug: string;
}

export const industries: { headline: HeadlineText; lead: string; items: readonly Industry[] } = {
  headline: { start: "Industries", accent: "we know well." },
  lead: "Every field has its own rules, records and habits. Here is where we have already learned them.",
  items: [
    { title: "Government websites", text: "Public services that people can find, read and finish on their own.", slug: "mississippi-secretary-of-state" },
    { title: "Water, energy and environment", text: "Permits, maps and live data, sorted into subjects anyone can follow.", slug: "nebraska-water-energy-environment" },
    { title: "Universities and news", text: "Busy newsrooms with many stories, editors and readers.", slug: "nebraska-today" },
    { title: "AI products", text: "New tools explained simply, from the first idea to launch.", slug: "youanai" },
    { title: "Hospitality", text: "Catalogues that turn browsing into a request for a quote.", slug: "sumo-world" },
  ],
};

export interface WhyItem extends PointText {
  kind: "weekly" | "awards" | "people" | "handover";
  link: { label: string; href: string };
  wide?: boolean;
}

export const why: { headline: HeadlineText; lead: string; items: readonly WhyItem[] } = {
  headline: { start: "Why teams choose", accent: "SumoTech." },
  lead: "Four things you can count on, from the first call to the day you run it yourself.",
  items: [
    { kind: "weekly", wide: true, title: "Working software every week", text: "You see finished work each week, even when it is small. The board, the files and the decisions are open to you at any time.", link: { label: "See how we work", href: "/services" } },
    { kind: "awards", title: "Two gold awards", text: "For the Mississippi Secretary of State and Nebraska Water, Energy and Environment websites.", link: { label: "See the work", href: "/work" } },
    { kind: "people", title: "Senior people, no handoffs", text: "The person you meet is the person who does the work.", link: { label: "Meet the team", href: "/our-people" } },
    { kind: "handover", wide: true, title: "Yours to run without us", text: "A project is finished when your team can run it alone. We hand over everything they need, and stay close while they settle in.", link: { label: "What happens after launch", href: "/faq" } },
  ],
};

export interface Move extends PointText {
  tag: string;
}

export const moves: { headline: HeadlineText; items: readonly Move[] } = {
  headline: { start: "Four moves.", accent: "One direction." },
  items: [
    { tag: "Discover", title: "Start with the outcome.", text: "We start with the outcome, not the brief. Workshops and interviews surface the real constraint." },
    { tag: "Define", title: "Agree what matters first.", text: "Scope, structure and release order are agreed before a screen is drawn." },
    { tag: "Design and build", title: "Ship something every week.", text: "Designers and engineers work in one weekly cycle, shipping software you can use." },
    { tag: "Launch and grow", title: "Stay until it runs itself.", text: "We measure, improve and hand over a system your own team can run." },
  ],
};

export const work = {
  headline: { start: "Ideas turned into", accent: "impact." },
  all: "All work",
  projects: PROJECT_CARDS,
  also: "Also: Nebraska Agriculture, Drupal Contribution and Bhoo.me",
  more: { label: "View all work", href: "/work" },
} as const;

export const quote = {
  headline: { start: "Trusted by leaders", accent: "from various industries." },
  lead: "From leaders who have worked with our CTO, Zoyace Shrestha.",
  items: TESTIMONIALS,
} as const;

export const insights = {
  headline: { start: "Ideas worth", accent: "passing on." },
  posts: POSTS.slice(0, 3),
} as const;

const pick = (...questions: readonly string[]) =>
  FAQ_GROUPS.flatMap(({ items }) => items).filter(({ question }) => questions.includes(question));

export const faq = {
  headline: { start: "Questions,", accent: "answered." },
  items: pick(
    "What does SumoTech do?",
    "Where is SumoTech based?",
    "How do engagements usually start?",
    "How long does a project take?",
    "How do you price work?",
    "Do you work alongside in-house teams?",
    "What happens after launch?",
  ),
} as const;

export const contact = {
  headline: { start: "Have something", accent: "worth building?" },
  lead: "Tell us where the friction is. We’ll tell you what we’d do about it.",
  kinds: ["Product design", "Web platform", "Not sure yet"],
} as const;
