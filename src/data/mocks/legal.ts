/**
 * Copy for the privacy policy the cookie banner and its preferences modal link
 * to (`/privacy-policy`).
 *
 * Not legal advice: plain statements of what this site does today. Have it
 * reviewed before launch, and update it (and `LEGAL_UPDATED`) when analytics,
 * a CRM or any other service is added.
 */
import type { LegalSection } from "@/views/legal/legal-document";

export const LEGAL_UPDATED = "Last updated 30 December 2026";

export const privacyPolicy: {
  title: string;
  intro: string;
  sections: readonly LegalSection[];
} = {
  title: "Privacy Policy",
  intro:
    "This policy explains what we collect when you use this website, why we collect it, and the choices you have.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you send the contact form we receive your name, your email address, the kind of work you chose and the message you wrote.",
        "Like most websites, our hosting provider records standard technical information with each request — IP address, browser and device type, and the pages requested. This is used to keep the site running and secure.",
      ],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "This site sets no cookies and uses no analytics. Your browser remembers one thing on your own device: that the opening film has already played, so it is not shown again.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "We use what you send us to answer you. We do not sell your information, and we do not use it for unrelated marketing without asking first.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep what you send us for as long as we need it to answer you and to meet our legal obligations, then delete it.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask us for a copy of what we hold about you, ask us to correct it, or ask us to delete it. Use the contact form on this site and we will respond.",
      ],
    },
  ],
};
