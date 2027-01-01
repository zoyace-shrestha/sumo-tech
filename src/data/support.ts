/** FAQ, contact, message sent, terms and the not-found page. */
import type { FaqItem } from "@/components/site/faq-list";
import { BRIEF_KINDS } from "@/lib/brief";

export const FAQ_GROUPS: readonly { id: string; title: string; items: readonly FaqItem[] }[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      { question: "What does SumoTech do?", answer: "SumoTech is a software design and development agency. We design and build websites, web platforms, custom software and AI tools, then stay involved to measure and improve them. We can also add designers and engineers to your own team." },
      { question: "Where is SumoTech based?", answer: "In Kathmandu, Nepal. We work in English with clients in Nepal and the United States, and our working day hands over to yours." },
      { question: "How do engagements usually start?", answer: "With a conversation about the outcome you need. From there we run a short discovery to agree scope, priorities and what to release first." },
    ],
  },
  {
    id: "time-and-cost",
    title: "Time and cost",
    items: [
      { question: "How long does a project take?", answer: "It depends on scope. We agree the release order early, so the most useful part can go live before everything else is finished." },
      { question: "How do you price work?", answer: "Pricing follows the scope we agree in discovery, or the size of the team you need. You see the cost before work begins." },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    items: [
      { question: "Do you work alongside in-house teams?", answer: "Yes. We can own a project end to end, or place designers and engineers inside your team.", link: { label: "See how outsourcing works.", href: "/outsourcing" } },
      { question: "How do you manage delivery?", answer: "Designers and engineers work in one weekly cycle, on a board you can see. You get software you can use, not status reports." },
    ],
  },
  {
    id: "after-launch",
    title: "After launch",
    items: [{ question: "What happens after launch?", answer: "We measure how the system is used, improve it, and hand it over with what your team needs to run it." }],
  },
];

export const faqPage = {
  meta: {
    title: "Questions about working with SumoTech",
    description: "Plain answers about how projects start, how long they take, what they cost, how we work with in-house teams and what happens after launch.",
  },
  headline: { start: "Questions,", accent: "answered." },
  lead: "If yours isn’t here, ask us. We’ll give you a plain answer.",
  nav: "Question groups",
  invite: { headline: { start: "Still", accent: "wondering?" }, lead: "Send us the question. You don’t need a full brief.", label: "Ask a question" },
} as const;

export const contactPage = {
  meta: {
    title: "Contact us and start a project",
    description: "Tell SumoTech where the friction is and we will tell you what we would do about it. A person reads every message, not a bot.",
  },
  headline: { start: "Have something", accent: "worth building?" },
  lead: "Tell us where the friction is. We’ll tell you what we’d do about it.",
  /** Add the email address and phone number here once they are public. */
  details: [{ label: "Studio", value: "Kathmandu, Nepal" }],
  kinds: BRIEF_KINDS,
  privacy: { text: "We only use your details to reply. Read our", label: "Privacy Policy", href: "/privacy-policy" },
  steps: {
    headline: { start: "What happens", accent: "next." },
    items: [
      { title: "We read it properly", text: "A person reads every message, not a bot." },
      { title: "We talk", text: "A short call about the problem and what a good result looks like." },
      { title: "You get a plan", text: "What we would do first, who would do it, and the cost." },
    ],
  },
} as const;

export const sentPage = {
  meta: { title: "Message sent", description: "Your brief is with us. We will reply to the email address you gave us." },
  headline: { start: "Your brief", accent: "is with us." },
  lead: "We’ll reply to the email address you gave us. In the meantime, have a look at what we’ve made.",
  primary: { label: "See our work", href: "/work" },
  secondary: { label: "Back to home", href: "/" },
} as const;

export const missingPage = {
  code: "404, page not found",
  headline: { start: "This page has", accent: "moved on." },
  lead: "The link may be old, or the address may have a typo.",
  primary: { label: "Back to home", href: "/" },
  secondary: { label: "See our work", href: "/work" },
} as const;
