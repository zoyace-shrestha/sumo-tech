/**
 * Copy for the privacy policy the cookie banner and its preferences modal link
 * to (`/privacy-policy`).
 *
 * Not legal advice: plain statements of what this site does today. Have it
 * reviewed before launch, and update it (and `LEGAL_UPDATED`) when analytics,
 * a CRM or any other service is added.
 */
import type { HeadlineText } from "@/components/ui/headline";
import type { LegalSection } from "@/views/legal/legal-document";

export const LEGAL_UPDATED = "Last updated 30 December 2026";

export interface LegalPage {
  title: string;
  headline: HeadlineText;
  description: string;
  intro: string;
  /** Shown above the text while it is unfinished. */
  notice?: string;
  sections: readonly LegalSection[];
}

export const privacyPolicy: LegalPage = {
  title: "Privacy Policy",
  headline: { start: "Privacy", accent: "Policy" },
  description:
    "What the SumoTech website collects when you use it, why we collect it, how long we keep it, and what you can ask us to do with it.",
  intro: "What we collect, why, and what you can ask us to do with it.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you send the contact form we receive your name, your email address, your company if you give it, the kind of work you chose and the message you wrote.",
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

/** PLACEHOLDER: "Responsibility" and "Governing law" need a lawyer. Until then the page is kept out of search. */
export const terms: LegalPage = {
  title: "Terms and Conditions",
  headline: { start: "Terms and", accent: "Conditions" },
  description:
    "The rules for using the SumoTech website: how you may use it, who owns the content, links to other sites and project work.",
  intro: "The rules for using this website.",
  notice: "Draft. A lawyer still has to check the final wording.",
  sections: [
    { heading: "Using this website", body: ["Anyone may read this website. Please don’t try to break it, overload it, or send false or harmful messages through its form."] },
    { heading: "Our content", body: ["The text, design and SumoTech logo belong to us. Names, logos and screenshots of client projects belong to their owners. Please ask before you reuse any of it."] },
    { heading: "Project work", body: ["Client projects are covered by their own signed agreement, not by this page."] },
    { heading: "Links to other sites", body: ["We link to other websites, such as the projects we worked on. We don’t control them and are not responsible for what they show."] },
    { heading: "Responsibility", body: ["Add the limits of your responsibility. This part needs legal advice."] },
    { heading: "Governing law", body: ["Add which country’s law applies."] },
  ],
};
