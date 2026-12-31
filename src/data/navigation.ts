/** The menu and the footer, shared by every page. */
export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Outsourcing", href: "/outsourcing" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const START_PROJECT = { label: "Start a project", href: "/contact" } as const;
export const SEE_WORK = { label: "See our work", href: "/work" } as const;

export const footer = {
  headline: { start: "We design and build software that moves", accent: "business forward." },
  lists: [
    { title: "Studio", links: [{ label: "Services", href: "/services" }, { label: "Outsourcing", href: "/outsourcing" }, { label: "Our Work", href: "/work" }, { label: "Insights", href: "/insights" }] },
    { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Our People", href: "/our-people" }, { label: "Clients", href: "/clients" }, { label: "Contact", href: "/contact" }] },
    { title: "Resources", links: [{ label: "FAQ", href: "/faq" }, { label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms and Conditions", href: "/terms-and-conditions" }] },
  ],
  owner: "Sumo Technology",
  place: "Kathmandu, Nepal",
} as const;
