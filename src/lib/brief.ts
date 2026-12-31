/** The contact form's rules, shared by the form and `/api/contact`. No imports: the browser loads this. */
export const BRIEF_KINDS = ["Product design", "Web platform", "Custom software", "AI and automation", "Extra team members", "Not sure yet"] as const;

export type BriefKind = (typeof BRIEF_KINDS)[number];

export const BRIEF_LIMITS = { name: 120, company: 200, email: 200, about: 4000 } as const;
