import { TEAM } from "./team";

export const peoplePage = {
  meta: {
    title: "Our people: senior designers and engineers",
    description: "Meet the designers and engineers at SumoTech in Kathmandu, Nepal. The person you meet is the person who does the work.",
  },
  headline: { start: "Senior people.", accent: "No handoffs." },
  lead: "The person you meet is the person who does the work.",
  listTitle: "The team",
  members: TEAM,
  you: { name: "You, maybe", label: "Work with us", href: "#work-with-us" },
  together: {
    headline: { start: "How we", accent: "work together." },
    items: [
      { title: "Weekly", text: "We show finished work every week, even when it is small." },
      { title: "Written down", text: "Decisions go on the shared board, so nobody has to ask twice." },
      { title: "Reviewed", text: "A second person checks design and code before you see it." },
    ],
  },
  /** Open roles go in `roles` as { title, note, href }. */
  join: {
    headline: { start: "Work", accent: "with us." },
    lead: "We like people who ask good questions and finish what they start.",
    roles: [{ title: "Introduce yourself", note: "Tell us what you do well", href: "/contact" }],
  },
} as const;
