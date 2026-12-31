export const outsourcing = {
  meta: {
    title: "Outsource design and engineering to Nepal",
    description: "Designers and engineers in Kathmandu, Nepal who work as part of your team, in your tools and on your schedule. Three ways to work together.",
  },
  headline: { start: "Your team,", accent: "with more hands." },
  lead: "Designers and engineers in Nepal who work as part of your team, in your tools and on your schedule.",
  primary: { label: "Build your team", href: "/contact" },
  secondary: { label: "Meet our people", href: "/our-people" },
  photos: ["/assets/team/person-1.webp", "/assets/team/person-3.webp", "/assets/team/person-4.webp"],
  ways: {
    headline: { start: "Three ways", accent: "to work together." },
    items: [
      { title: "One specialist", text: "You have a team and need one more skill.", leads: "You, day to day", joins: "A single designer or engineer" },
      { title: "A small team", text: "You need steady progress on a longer plan.", leads: "Shared, with weekly planning", joins: "Designers and engineers together" },
      { title: "A whole project", text: "You want a result, not a team to manage.", leads: "Us, with a weekly release", joins: "Everyone the project needs" },
    ],
  },
  steps: {
    headline: { start: "From first call", accent: "to first release." },
    items: [
      { title: "Tell us the gap", text: "What needs doing, by when, and who is on your side." },
      { title: "Meet the people", text: "You talk to the people who would do the work before you decide." },
      { title: "Start small", text: "A first piece of real work, agreed in writing." },
      { title: "Settle in", text: "Your tools, your standups, one shared board." },
    ],
  },
  yours: {
    headline: { start: "What’s yours", accent: "stays yours." },
    items: [
      { title: "Your accounts", text: "Code and files live in accounts you control." },
      { title: "Your access", text: "You decide who sees what, and can remove it any time." },
      { title: "Your knowledge", text: "Decisions are written down where your team can read them." },
    ],
  },
  faq: {
    headline: { start: "Before you", accent: "decide." },
    items: [
      { question: "Do you work alongside in-house teams?", answer: "Yes. We can own a project end to end, or place designers and engineers inside your team." },
      { question: "Can we start with one person?", answer: "Yes. A single designer or engineer can join your team." },
      { question: "How is our information protected?", answer: "Code and files live in accounts you control. You decide who sees what, and can remove access any time." },
      { question: "How do you price work?", answer: "Pricing follows the scope we agree in discovery, or the size of the team you need. You see the cost before work begins." },
    ],
  },
  invite: { headline: { start: "Who is", accent: "missing from your team?" }, lead: "Tell us the role and the work. We’ll tell you who we would suggest.", label: "Build your team" },
} as const;
