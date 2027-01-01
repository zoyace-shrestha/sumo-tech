/** Every word on the About page. */
export const aboutMeta = {
  title: "About our software studio in Kathmandu",
  description:
    "SumoTech is a design and engineering partner based in Kathmandu, Nepal. Read what we care about, how we work and what we have built so far.",
} as const;

export const aboutHero = {
  headline: { start: "Good business runs on", accent: "better systems." },
  lead: "SumoTech is a software design and development agency in Kathmandu, Nepal. We work with ambitious teams to define, design and build digital products, then stay involved to measure, iterate and scale what works.",
} as const;

/** Rajendra and Sarmila, the whole picture. */
export const founders = {
  src: "/assets/team/rajendra-and-sarmila.webp",
  alt: "Rajendra Shrestha, CEO, and Sarmila Joshi Shrestha, Founder of SumoTech, by the sea",
  width: 886,
  height: 1181,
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

export const fit = {
  headline: { start: "Let’s see if", accent: "we fit." },
  lead: "Tell us what you are working on. We’ll be honest about whether we can help.",
} as const;
