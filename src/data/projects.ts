/** The work. One entry is one card, one page (`/work/<slug>`) and one set of pictures in `public/assets/projects/`. */
import type { HeadlineText } from "@/components/ui/headline";
import type { PointText } from "@/components/ui/point";

import { TESTIMONIALS } from "./testimonials";

/** What a card shows. */
export interface ProjectCard {
  slug: string;
  name: string;
  text: string;
  industry: string;
  kinds: readonly string[];
  /** A prize it won, as a short label. */
  award?: string;
  /** The picture on the card, with its real size. */
  image: { src: string; width: number; height: number };
}

export interface Project extends ProjectCard {
  url: string;
  facts: readonly { label: string; value: string }[];
  audience: string;
  does: string;
  /** What is better now, with a real number. Left out until the client confirms one. */
  result?: string;
  feature: { headline: HeadlineText; text: string };
  details: readonly PointText[];
  phones?: HeadlineText;
  /** The band behind the phones; `ink` puts dark text on it. */
  ground: string;
  ink?: boolean;
}

const facts = (client: string, did: string, location: string, year: string, label = "What we did") => [
  { label: "Client", value: client },
  { label, value: did },
  { label: "Location", value: location },
  { label: "Year", value: year },
];

export const PROJECTS: readonly Project[] = [
  {
    slug: "mississippi-secretary-of-state",
    name: "Mississippi Secretary of State",
    text: "A statewide public service, from elections to business filings.",
    industry: "Government",
    kinds: ["Design", "Development"],
    award: "Gold award",
    image: { src: "/assets/work/mississippi-secretary-of-state.webp", width: 1104, height: 800 },
    url: "https://www.sos.ms.gov/",
    facts: facts("Mississippi Secretary of State", "Design, Development", "Mississippi, USA", "2026"),
    audience: "The office runs elections, registers businesses and charities, manages public lands and regulates securities. One website has to serve every one of those audiences.",
    does: "A home page that puts eight services first, then the tasks people come back for, such as campaign finance and election day.",
    feature: { headline: { start: "Eight services,", accent: "one page." }, text: "Elections, business services, charities, public lands and more each get their own tile near the top." },
    details: [
      { title: "Tasks people return for", text: "Campaign finance, My Election Day and Honor a Soldier." },
      { title: "News and careers", text: "Recent announcements, with jobs close by." },
    ],
    ground: "",
  },
  {
    slug: "nebraska-water-energy-environment",
    name: "Nebraska Water, Energy and Environment",
    text: "One state website for water, energy, land and air.",
    industry: "Government",
    kinds: ["Design", "Development"],
    award: "Gold award",
    image: { src: "/assets/work/nebraska-water-energy-environment.webp", width: 1104, height: 800 },
    url: "https://dwee.nebraska.gov/",
    facts: [
      { label: "Client", value: "Nebraska Department of Water, Energy, and Environment" },
      { label: "What we did", value: "Design, Development" },
      { label: "Location", value: "Nebraska, USA" },
      { label: "Award", value: "Gold" },
    ],
    audience: "Residents, well owners, builders and businesses who need a permit, a form, a map or the latest water data.",
    does: "A home page that puts ten subjects in picture tiles, with current notices above them and the water tools below.",
    feature: { headline: { start: "Ten subjects,", accent: "one look." }, text: "Aid, air, dam safety, drinking water, permits and more each get a picture tile on the home page." },
    details: [
      { title: "Water data, close by", text: "Streamflow, rainfall and water use reports sit in one row." },
      { title: "Six languages", text: "Visitors can read the site in English, French, German, Italian, Spanish or Nepali." },
    ],
    phones: { start: "Just as clear", accent: "on a phone." },
    ground: "bg-(image:--ground-dwee)",
  },
  {
    slug: "youanai",
    name: "Youanai",
    text: "Six AI marketing tools built on one shared brain.",
    industry: "Product",
    kinds: ["AI"],
    image: { src: "/assets/work/youanai.webp", width: 1104, height: 800 },
    url: "https://youanai.com/",
    facts: facts("Youanai", "Co-founder", "Texas, USA", "2025", "Our role"),
    audience: "Small businesses that want steady marketing but don’t have the time to write every post, email and ad themselves.",
    does: "Youanai learns a business once, then drafts posts, emails and ads in its voice. The owner decides what goes live.",
    feature: { headline: { start: "Explain it", accent: "once." }, text: "A business describes itself a single time. Every tool then starts from the same knowledge." },
    details: [
      { title: "One prompt to begin", text: "Visitors see how a campaign starts, right on the home page." },
      { title: "Step by step", text: "A simple walk from raw material to every channel." },
    ],
    phones: { start: "Just as clear", accent: "on a phone." },
    ground: "bg-(image:--ground-youanai)",
  },
  {
    slug: "nebraska-racing-and-gaming",
    name: "Nebraska Racing and Gaming",
    text: "The public website of the Nebraska Racing and Gaming Commission.",
    industry: "Government",
    kinds: ["Design", "Development"],
    image: { src: "/assets/work/nebraska-racing-and-gaming.webp", width: 1104, height: 800 },
    url: "https://nrgc.nebraska.gov/",
    facts: facts("Nebraska Racing and Gaming Commission", "Design, Development", "Nebraska, USA", "2024"),
    audience: "License holders, people following commission meetings, and anyone looking for help with responsible gaming.",
    does: "A site with three clear ways in, public meeting dates, and the 24-hour helpline at the top of the page.",
    feature: { headline: { start: "Three clear", accent: "ways in." }, text: "Racing, Gaming and Licensing sit side by side, so people can pick their subject straight away." },
    details: [{ title: "Meetings in the open", text: "Dates, times and places for each commission meeting." }],
    phones: { start: "Just as clear", accent: "on a phone." },
    ground: "bg-(image:--ground-nrgc)",
  },
  {
    slug: "nebraska-today",
    name: "Nebraska Today",
    text: "The news site of the University of Nebraska–Lincoln.",
    industry: "Education",
    kinds: ["Design", "Development"],
    image: { src: "/assets/work/nebraska-today.webp", width: 1104, height: 800 },
    url: "https://news.unl.edu/",
    facts: facts("University of Nebraska–Lincoln", "Design, Development", "Nebraska, USA", "2022"),
    audience: "Students, staff and alumni who want campus stories, and journalists looking for a news release or a contact.",
    does: "A front page led by one big story, with six topics across the top and campus news and events below.",
    feature: { headline: { start: "One big story,", accent: "then the rest." }, text: "The lead story fills the screen. Recent news follows in a row that is quick to scan." },
    details: [
      { title: "Stories, then events", text: "Campus events sit under the stories, with dates that are easy to spot." },
      { title: "Room for journalists", text: "News releases have their own place on the page." },
    ],
    phones: { start: "Just as clear", accent: "on a phone." },
    ground: "bg-(image:--ground-nebraska-today)",
  },
  {
    slug: "sumo-world",
    name: "Sumo World",
    text: "The website of a women-led hotel linen supplier in Kathmandu.",
    industry: "Hospitality",
    kinds: ["Design", "Development"],
    image: { src: "/assets/work/sumo-world.webp", width: 1440, height: 920 },
    url: "https://sumoworld.com.np/",
    facts: facts("Sumo World", "Design, Development", "Kathmandu, Nepal", "2026"),
    audience: "Hotels, resorts and homes across Nepal that need bed sheets, towels, table linen and curtains.",
    does: "Visitors browse the collections, add what they need to a list, and send it as one request for a quote.",
    feature: { headline: { start: "Every collection,", accent: "easy to find." }, text: "Six collections sit in one short list, from bedding to curtains and custom orders." },
    details: [
      { title: "Simple facts for hotel buyers", text: "Thread counts, fillings and sizes, in plain words." },
      { title: "Forty towels, drawn", text: "The company began with 40 towels, so the page shows all 40." },
    ],
    phones: { start: "Just as calm", accent: "on a phone." },
    ground: "bg-(image:--ground-sumo-world)",
    ink: true,
  },
];

/** Only what a card needs crosses to the browser. */
export const PROJECT_CARDS: readonly ProjectCard[] = PROJECTS.map(
  ({ slug, name, text, industry, kinds, award, image }) => ({ slug, name, text, industry, kinds, award, image }),
);

export const ALSO = ["Nebraska Agriculture", "Drupal Contribution", "Bhoo.me"] as const;

export const workPage = {
  meta: {
    title: "Our work: websites, platforms and AI products",
    description: "Projects by SumoTech for public institutions, a university, an AI product and a hotel supplier, from Mississippi to Kathmandu.",
  },
  headline: { start: "Ideas turned into", accent: "impact." },
  listTitle: "All projects",
  all: "All work",
  back: "All work",
  next: "Next project",
  labels: { audience: "Who it’s for", does: "What it does", result: "Result" },
  invite: { headline: { start: "Your project", accent: "could be next." }, lead: "Tell us what you want to change. We’ll show you how we would begin." },
} as const;

export const clientsPage = {
  meta: {
    title: "Clients in government, education and business",
    description: "Public institutions, energy teams, a university and product companies work with SumoTech. See who they are and what we built for them.",
  },
  headline: { start: "Trusted by leaders", accent: "from various industries." },
  lead: "Public institutions, energy teams and product companies.",
  listTitle: "Clients",
  also: "Also",
  quotes: {
    headline: { start: "In", accent: "their words." },
    lead: "From leaders who have worked with our CTO, Zoyace Shrestha.",
    items: TESTIMONIALS,
  },
  invite: { headline: { start: "Ready to", accent: "join them?" }, lead: "Tell us what you are working on." },
} as const;
