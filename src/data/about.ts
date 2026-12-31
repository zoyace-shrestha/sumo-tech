/**
 * Every word on the About page. PLACEHOLDER marks what still needs the real
 * thing; the list is repeated in README.md → "Before you launch".
 */
import { START_PROJECT } from "./navigation";

export const aboutMeta = {
  title: "About our software studio in Kathmandu",
  description:
    "SumoTech is a design and engineering partner based in Kathmandu, Nepal. Read why we started, what we care about and who you will work with.",
} as const;

export const aboutHero = {
  headline: { start: "Good business runs on", accent: "better systems." },
  lead: "Sumo is a design and engineering partner. We work with ambitious teams to define, design and build digital products, then stay involved to measure, iterate and scale what works.",
} as const;

/** PLACEHOLDER: the story, the founder's name and the photo. */
export const story = {
  headline: { start: "Why we", accent: "started." },
  text: "Add two or three sentences about why you started SumoTech. What did you see going wrong for businesses, and what did you want to do about it?",
  name: "Add founder name",
  role: "Founder",
  photo: "/assets/team/person-2.webp",
} as const;

export const values = {
  headline: { start: "What we", accent: "care about." },
  items: [
    { title: "Plain answers", text: "If something is late, costly or a bad idea, you hear it from us first." },
    { title: "Careful work", text: "We test what we make with the people who will use it." },
    { title: "Nothing kept from you", text: "You can see the board, the files and the decisions at any time." },
    { title: "Leave it running", text: "A project is finished when your team can run it without us." },
  ],
} as const;

/** PLACEHOLDER: the photos (`TEAM_PHOTOS` in home.ts) are stand-ins. */
export const people = {
  headline: { start: "The people", accent: "you’ll work with." },
} as const;

export const fit = {
  headline: { start: "Let’s see if", accent: "we fit." },
  lead: "Tell us what you are working on. We’ll be honest about whether we can help.",
  primary: START_PROJECT,
  secondary: { label: "See our work", href: "/#work" },
} as const;
