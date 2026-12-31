/** PLACEHOLDER: the five names, roles and photos. */
const member = (n: number) => ({ name: "Add name", role: "Add role", photo: `/assets/team/person-${n}.webp` });

export const peoplePage = {
  meta: {
    title: "Our people: senior designers and engineers",
    description: "Meet the designers and engineers at SumoTech in Kathmandu, Nepal. The person you meet is the person who does the work.",
  },
  headline: { start: "Senior people.", accent: "No handoffs." },
  lead: "The person you meet is the person who does the work.",
  listTitle: "The team",
  members: [1, 2, 3, 4, 5].map(member),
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
