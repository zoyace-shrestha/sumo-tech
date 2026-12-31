/**
 * Every word and picture on the home page.
 *
 * PLACEHOLDER marks copy that still needs the real thing before launch: the
 * four numbers, the client quote and the team photos. The list
 * is repeated in README.md → "Before you launch".
 */
import type { HeadlineText } from "@/components/ui/headline";
import type { PointText } from "@/components/ui/point";

import { POSTS } from "./insights";
import { PROJECT_CARDS } from "./projects";
import { SERVICES } from "./services";
import { FAQ_GROUPS } from "./support";

export const hero = {
  headline: { start: "We design and build software that moves", accent: "business forward." },
  lead: "Product design, engineering and embedded teams for companies that need to ship, not stall. One partner from the first sketch to the live system.",
  primary: { label: "Start something better", href: "#contact" },
  secondary: { label: "See the difference", href: "#difference" },
} as const;

export const promise = {
  headline: { start: "Good business runs on better systems.", accent: "We build them." },
  lead: "We partner with public institutions, energy teams and product companies to replace friction with clarity.",
  clientsLabel: "Trusted by",
  clients: ["Mississippi SOS", "youanai", "Nebraska DEE", "NRGC", "Nebraska Agriculture", "bhoome"],
} as const;

export const services: { headline: HeadlineText; items: readonly PointText[]; all: string } = {
  headline: { start: "What we do", accent: "for your business." },
  items: SERVICES.map(({ title, text }) => ({ title, text })),
  all: "Explore all services",
};

export const difference = {
  headline: { start: "Business as usual, or", accent: "business made better." },
  before: { title: "Purchase order 2041", text: "Typed into three systems" },
  after: {
    title: "One connected system",
    text: "The same order, entered once.",
    figures: [
      { label: "Orders", value: "1,284" },
      { label: "On time", value: "96.4%" },
      { label: "Stock", value: "Synced" },
    ],
    lines: [
      { label: "Order entered once", value: "Synced" },
      { label: "Carrier status updates itself", value: "Live" },
      { label: "Delivery window", value: "On track, 14:20" },
    ],
  },
  result: { start: "Your team gets its", accent: "time back." },
} as const;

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

/** PLACEHOLDER: all four numbers. */
export const numbers = {
  headline: { start: "The numbers", accent: "behind the work." },
  items: [
    { value: "00+", label: "Years of experience" },
    { value: "00+", label: "Clients served" },
    { value: "00+", label: "Projects delivered" },
    { value: "00%", label: "Clients who stay with us" },
  ],
} as const;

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

/** PLACEHOLDER: the five photos are stand-ins. */
export const TEAM_PHOTOS = [1, 2, 3, 4, 5].map((n) => `/assets/team/person-${n}.webp`);

export const team = {
  headline: { start: "Add senior designers and engineers to your team,", accent: "without hiring." },
  points: [
    { title: "What we’re good at", text: "Turning complicated services, rules and records into products people can use without help." },
    { title: "How we work with you", text: "Inside your tools and your standups, on one weekly rhythm, with nothing kept from you." },
    { title: "What we care about", text: "Plain answers, careful work, and leaving your team able to run what we build." },
  ],
  primary: { label: "Meet the team", href: "/our-people" },
  secondary: { label: "Work with our people", href: "/outsourcing" },
} as const;

export const work = {
  headline: { start: "Ideas turned into", accent: "impact." },
  all: "All work",
  projects: PROJECT_CARDS,
  also: "Also: Nebraska Environment and Energy, Nebraska Agriculture, Drupal Contribution and Bhoo.me",
  more: { label: "View all work", href: "/work" },
} as const;

/** PLACEHOLDER: a real quote, name, role and photo. */
export const quote = {
  headline: { start: "Trusted by leaders", accent: "from various industries." },
  text: "“Add a real client quote here. One or two sentences about what changed for their team.”",
  name: "Client name",
  role: "Role, company",
  photoLabel: "Photo",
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
    "What does Sumo Technology do?",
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
