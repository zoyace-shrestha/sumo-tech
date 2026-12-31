/** The contact form's rules, shared by the form and `/api/contact`. No imports: the browser loads this. */
export const BRIEF_KINDS = ["Product design", "Web platform", "Not sure yet"] as const;

export const BRIEF_LIMITS = { name: 120, email: 200, about: 4000 } as const;
