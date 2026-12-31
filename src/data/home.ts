/**
 * Every word and picture on the home page.
 *
 * PLACEHOLDER marks copy that still needs the real thing before launch: the
 * four numbers, the client quote, five answers and the team photos. The list
 * is repeated in README.md → "Before you launch".
 */
import type { HeadlineText } from "@/components/ui/headline";
import type { PointText } from "@/components/ui/point";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Outsourcing", href: "#outsourcing" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights" },
] as const;

export const START_PROJECT = { label: "Start a project", href: "#contact" } as const;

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

export const services: { headline: HeadlineText; items: readonly PointText[] } = {
  headline: { start: "What we do", accent: "for your business." },
  items: [
    { title: "Product design", text: "For tools people avoid because they are hard to use." },
    { title: "Web platforms", text: "For visitors who can’t find what they came for." },
    { title: "Custom software", text: "For processes that still live in spreadsheets." },
    { title: "AI and automation", text: "For work your team repeats every week." },
    { title: "Embedded teams", text: "For roadmaps bigger than the team behind them." },
  ],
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
  link: { label: "See how outsourcing works", href: "#moves" },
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
export const team = {
  headline: { start: "Add senior designers and engineers to your team,", accent: "without hiring." },
  photos: [1, 2, 3, 4, 5].map((n) => `/assets/team/person-${n}.webp`),
  points: [
    { title: "What we’re good at", text: "Turning complicated services, rules and records into products people can use without help." },
    { title: "How we work with you", text: "Inside your tools and your standups, on one weekly rhythm, with nothing kept from you." },
    { title: "What we care about", text: "Plain answers, careful work, and leaving your team able to run what we build." },
  ],
  link: { label: "Work with our people", href: "#contact" },
} as const;

export interface Project {
  name: string;
  text: string;
  industry: string;
  kinds: readonly string[];
  url: string;
  image: string;
}

export const work: { headline: HeadlineText; all: string; projects: readonly Project[]; also: string } = {
  headline: { start: "Ideas turned into", accent: "impact." },
  all: "All work",
  projects: [
    { name: "Mississippi Secretary of State", text: "A statewide public service, from elections to business filings.", industry: "Government", kinds: ["Design", "Development"], url: "https://www.sos.ms.gov/", image: "/assets/work/mississippi-secretary-of-state.webp" },
    { name: "Youanai", text: "Six AI marketing tools built on one shared brain.", industry: "Product", kinds: ["AI"], url: "https://youanai.com/", image: "/assets/work/youanai.webp" },
    { name: "Nebraska Racing and Gaming", text: "The public website of the Nebraska Racing and Gaming Commission.", industry: "Government", kinds: ["Design", "Development"], url: "https://nrgc.nebraska.gov/", image: "/assets/work/nebraska-racing-and-gaming.webp" },
    { name: "Nebraska Today", text: "The news site of the University of Nebraska–Lincoln.", industry: "Education", kinds: ["Design", "Development"], url: "https://news.unl.edu/", image: "/assets/work/nebraska-today.webp" },
    { name: "Sumo World", text: "The website of a women-led hotel linen supplier in Kathmandu.", industry: "Hospitality", kinds: ["Design", "Development"], url: "https://sumoworld.com.np/", image: "/assets/work/sumo-world.webp" },
  ],
  also: "Also: Nebraska Environment and Energy, Nebraska Agriculture, Drupal Contribution and Bhoo.me",
};

/** PLACEHOLDER: a real quote, name, role and photo. */
export const quote = {
  headline: { start: "Trusted by leaders", accent: "from various industries." },
  text: "“Add a real client quote here. One or two sentences about what changed for their team.”",
  name: "Client name",
  role: "Role, company",
  photoLabel: "Photo",
} as const;

/** The articles are planned, not written; add a link to each once it exists. */
export const insights = {
  headline: { start: "Ideas worth", accent: "passing on." },
  posts: [
    { title: "How to brief an outsourced team so work starts well", topic: "Outsourcing" },
    { title: "When a spreadsheet should become software", topic: "Product" },
    { title: "Where AI saves a small team real time", topic: "Technology" },
  ],
} as const;

/** PLACEHOLDER: five of the six answers. */
const ANSWER_NEEDED = "Add your answer here.";

export const faq = {
  headline: { start: "Questions,", accent: "answered." },
  columns: [
    [
      { question: "What does Sumo Technology do?", answer: "Sumo is a design and engineering partner. We work with ambitious teams to define, design and build digital products, then stay involved to measure, iterate and scale what works." },
      { question: "How do engagements usually start?", answer: ANSWER_NEEDED },
      { question: "How long does a project take?", answer: ANSWER_NEEDED },
    ],
    [
      { question: "Do you work alongside in-house teams?", answer: ANSWER_NEEDED },
      { question: "What happens after launch?", answer: ANSWER_NEEDED },
      { question: "How do you price work?", answer: ANSWER_NEEDED },
    ],
  ],
} as const;

export const contact = {
  headline: { start: "Have something", accent: "worth building?" },
  lead: "Tell us where the friction is. We’ll tell you what we’d do about it.",
} as const;

export const footer = {
  headline: { start: "We design and build software that moves", accent: "business forward." },
  lists: [
    { title: "Studio", links: [{ label: "Services", href: "#services" }, { label: "Outsourcing", href: "#outsourcing" }, { label: "Our Work", href: "#work" }, { label: "Insights", href: "#insights" }] },
    { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Contact", href: "#contact" }] },
    { title: "Resources", links: [{ label: "FAQ", href: "#faq" }, { label: "Privacy Policy", href: "/privacy-policy" }] },
  ],
  owner: "Sumo Technology",
  place: "Kathmandu, Nepal",
} as const;
