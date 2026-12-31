/** The articles. A post without `article` is listed as coming soon and has no page. */
import type { HeadlineText } from "@/components/ui/headline";

export interface Article {
  /** The post's title, with its end emphasised. */
  headline: HeadlineText;
  lead: string;
  published: string;
  publishedLabel: string;
  author: string;
  sections: readonly { heading: string; text: string }[];
  checklist?: { title: string; items: readonly string[] };
  end?: string;
}

export interface Post {
  slug: string;
  topic: string;
  title: string;
  /** For the browser tab, when the title is longer than 45 characters. */
  shortTitle?: string;
  summary: string;
  article?: Article;
}

const soon = (slug: string, topic: string, title: string): Post => ({ slug, topic, title, summary: "" });

export const POSTS: readonly Post[] = [
  {
    slug: "how-to-brief-an-outsourced-team",
    topic: "Outsourcing",
    title: "How to brief an outsourced team so work starts well",
    shortTitle: "How to brief an outsourced team",
    summary: "The first week goes better when everyone agrees what finished looks like. Here is a one-page brief that helps.",
    article: {
      headline: { start: "How to brief an outsourced team", accent: "so work starts well" },
      lead: "A good brief fits on one page. It tells the team what should change, who it is for, and who to ask when something is unclear.",
      published: "2026-12-30",
      publishedLabel: "30 December 2026",
      author: "SumoTech",
      sections: [
        { heading: "Start with the result", text: "Say what should be different when the work is done. “Customers can change their own booking” is more useful than “build a booking page”, because it lets the team suggest a better way to get there." },
        { heading: "Show how it works today", text: "Record your screen while you do the task once. Five minutes of video answers more questions than a long document, and it shows the odd steps you have stopped noticing." },
        { heading: "Name one person who decides", text: "A new team loses the most time waiting. Choose one person who can answer questions within a day, and tell everyone who it is." },
        { heading: "Agree what is not included", text: "List two or three things you are leaving for later. It keeps the first release small, and it stops good ideas from quietly becoming extra work." },
      ],
      checklist: {
        title: "A brief you can copy",
        items: ["What will be different when this is finished?", "Who will use it, and how often?", "What are they doing today instead?", "Who can answer questions within a day?", "What are we leaving for later?"],
      },
      end: "Send it before the first call, not after. The questions you get back will tell you a lot about the team.",
    },
  },
  soon("when-a-spreadsheet-should-become-software", "Product", "When a spreadsheet should become software"),
  soon("where-ai-saves-a-small-team-time", "Technology", "Where AI saves a small team real time"),
  soon("before-you-hire-a-team-in-another-time-zone", "Outsourcing", "What to ask before you hire a team in another time zone"),
  soon("how-to-choose-the-first-thing-to-build", "Business", "How to choose the first thing to build"),
  soon("signs-your-website-has-outgrown-its-menu", "Product", "Five signs your website has outgrown its menu"),
  soon("what-happens-to-a-system-after-launch", "Technology", "What happens to a system after launch"),
];

export const insightsPage = {
  meta: {
    title: "Insights on outsourcing, product and technology",
    description: "Short, practical notes from our projects on outsourcing, product, technology and business. No jargon.",
  },
  headline: { start: "Ideas worth", accent: "passing on." },
  lead: "Short, practical notes from our projects. No jargon.",
  latest: "Latest",
  read: "Read article",
  soon: "Coming soon",
  listTitle: "Coming next",
  back: "All insights",
  next: { start: "Coming", accent: "next." },
} as const;
