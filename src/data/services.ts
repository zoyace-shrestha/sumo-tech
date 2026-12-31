/** The five services: the overview, the four detail pages and the home page list. */
import type { FaqItem } from "@/components/site/faq-list";
import type { HeadlineText } from "@/components/ui/headline";
import type { PointText } from "@/components/ui/point";

export interface ServiceDetail {
  headline: HeadlineText;
  lead: string;
  signs: readonly string[];
  /** The service's name inside a sentence. */
  inText: string;
  included: readonly PointText[];
  steps: readonly PointText[];
  /** The slug of a project that shows this service. */
  project?: string;
  faq: readonly FaqItem[];
  metaDescription: string;
}

export interface Service extends PointText {
  href: `/${string}`;
  includes: string;
  linkLabel: string;
  /** What a team says when it needs this. */
  sentence: string;
  /** Embedded teams have their own page, /outsourcing. */
  detail?: ServiceDetail;
}

export const SERVICES: readonly Service[] = [
  {
    title: "Product design",
    text: "For tools people avoid because they are hard to use.",
    href: "/services/product-design",
    includes: "Research, flows, screens and a design system",
    linkLabel: "Explore product design",
    sentence: "“People keep asking how to use it.”",
    detail: {
      headline: { start: "Make the hard thing", accent: "easy to use." },
      lead: "For tools people avoid because they are hard to use. We find where people get stuck, then redesign the screens, words and steps around them.",
      inText: "product design",
      signs: ["Your team keeps a private list of workarounds.", "New starters need a week of training on one tool.", "Support answers the same question every day."],
      included: [
        { title: "Research with real users", text: "Short sessions with the people who use it now." },
        { title: "User flows", text: "Every step mapped, with the unnecessary ones removed." },
        { title: "Interface design", text: "Final screens for phone, tablet and desktop." },
        { title: "Clickable prototype", text: "Something you can test before any code is written." },
        { title: "Design system", text: "Reusable parts, so new screens stay consistent." },
        { title: "Developer handover", text: "Files and notes engineers can build from." },
      ],
      steps: [
        { title: "Watch", text: "We watch people use the product." },
        { title: "Map", text: "We agree which steps matter." },
        { title: "Design", text: "We design and test each week." },
        { title: "Hand over", text: "We support the build." },
      ],
      project: "mississippi-secretary-of-state",
      faq: [
        { question: "Can you redesign a product you did not build?", answer: "Yes. We start by using it ourselves and talking to the people who rely on it." },
        { question: "Do we get the design files?", answer: "Yes. The handover includes the files and the notes engineers can build from." },
        { question: "Can you also build it?", answer: "Yes. We design and build web platforms and custom software too." },
      ],
      metaDescription: "Product design for tools people avoid because they are hard to use: research, user flows, screens, a prototype and a design system.",
    },
  },
  {
    title: "Web platforms",
    text: "For visitors who can’t find what they came for.",
    href: "/services/web-platforms",
    includes: "Content plan, design, build and easy editing",
    linkLabel: "Explore web platforms",
    sentence: "“Nobody can find anything on our site.”",
    detail: {
      headline: { start: "Help visitors find", accent: "what they came for." },
      lead: "For visitors who can’t find what they came for. We plan, design and build websites that stay clear, even with hundreds of pages behind them.",
      inText: "web platforms",
      signs: ["People phone you for answers that are on the site.", "Nobody is sure which pages are out of date.", "A small text change needs a developer."],
      included: [
        { title: "Content plan", text: "What to keep, rewrite, merge or remove." },
        { title: "Site structure", text: "Menus and pages arranged around visitor tasks." },
        { title: "Design and build", text: "Fast pages that work on every screen size." },
        { title: "Simple editing", text: "Your team can change text and images themselves." },
        { title: "Accessibility", text: "Built so more people can use it, including by keyboard." },
        { title: "Safe move", text: "Old links redirected, so visitors still arrive." },
      ],
      steps: [
        { title: "Sort", text: "We review what is there now." },
        { title: "Structure", text: "We plan pages around tasks." },
        { title: "Build", text: "We release working pages weekly." },
        { title: "Move", text: "We switch over and check." },
      ],
      project: "mississippi-secretary-of-state",
      faq: [
        { question: "Will our search rankings survive a new site?", answer: "We list your current pages first, then redirect old addresses to the right new ones and watch the results after launch." },
        { question: "Can our team edit the site?", answer: "Yes. Your team can change text and images themselves." },
        { question: "Who looks after it once it is live?", answer: "We measure how the site is used, improve it, and hand it over with what your team needs to run it." },
      ],
      metaDescription: "Web platforms planned around what visitors came for: a content plan, clear structure, fast pages, simple editing and a safe move.",
    },
  },
  {
    title: "Custom software",
    text: "For processes that still live in spreadsheets.",
    href: "/services/custom-software",
    includes: "Process map, web application and connections",
    linkLabel: "Explore custom software",
    sentence: "“It all lives in one spreadsheet.”",
    detail: {
      headline: { start: "Move the process", accent: "out of the spreadsheet." },
      lead: "For processes that still live in spreadsheets. We turn the way your team already works into one shared system.",
      inText: "custom software",
      signs: ["Two people edited the same file and one version was lost.", "The same order is typed into three places.", "Only one person knows how it all works."],
      included: [
        { title: "Process map", text: "How the work moves today, step by step." },
        { title: "First release plan", text: "The smallest version that is worth using." },
        { title: "Web application", text: "Built around your roles, rules and approvals." },
        { title: "Connections", text: "Links to the tools you want to keep." },
        { title: "Data move", text: "Existing records cleaned up and brought across." },
        { title: "Guides", text: "Plain instructions for your team." },
      ],
      steps: [
        { title: "Follow", text: "We follow one job start to end." },
        { title: "Choose", text: "We pick the first release." },
        { title: "Build", text: "You use it as it grows." },
        { title: "Switch", text: "We retire the old sheet." },
      ],
      faq: [
        { question: "Should we buy a tool instead?", answer: "Sometimes, yes. If a ready-made tool fits, we will say so during discovery." },
        { question: "Where do the code and files live?", answer: "In accounts you control." },
        { question: "Can it connect to our other systems?", answer: "Yes. We link it to the tools you want to keep." },
      ],
      metaDescription: "Custom software for processes that still live in spreadsheets: a process map, one shared web application and links to your other tools.",
    },
  },
  {
    title: "AI and automation",
    text: "For work your team repeats every week.",
    href: "/services/ai-and-automation",
    includes: "Trials, automated steps and human checks",
    linkLabel: "Explore AI and automation",
    sentence: "“We do this by hand every Monday.”",
    detail: {
      headline: { start: "Hand over the work", accent: "you repeat every week." },
      lead: "For work your team repeats every week. We automate the predictable parts and leave the decisions with your people.",
      inText: "AI and automation",
      signs: ["Someone copies details from emails into a form.", "A weekly report takes most of a morning.", "Requests wait because nobody has sorted them."],
      included: [
        { title: "Task review", text: "Which jobs are worth automating, and which are not." },
        { title: "Small trial", text: "One task, tested on your real examples." },
        { title: "Reading and sorting", text: "Documents and messages turned into clean records." },
        { title: "Drafts to approve", text: "Replies and reports ready for a person to check." },
        { title: "Clear limits", text: "Rules for what always needs a human decision." },
        { title: "Checks over time", text: "A regular look at accuracy and mistakes." },
      ],
      steps: [
        { title: "Pick", text: "We choose one repeated task." },
        { title: "Try", text: "We test it on past examples." },
        { title: "Check", text: "Your team reviews the results." },
        { title: "Extend", text: "We add the next task." },
      ],
      project: "youanai",
      faq: [
        { question: "Will AI make decisions for us?", answer: "Only where you say it can. We agree which steps need a person before anything goes live." },
        { question: "How do we know it is accurate?", answer: "We test one task on your real examples first, your team reviews the results, and we keep checking for mistakes." },
      ],
      metaDescription: "AI and automation for work your team repeats every week: a small trial on real examples, drafts to approve and clear human checks.",
    },
  },
  {
    title: "Embedded teams",
    text: "For roadmaps bigger than the team behind them.",
    href: "/outsourcing",
    includes: "Designers and engineers inside your team",
    linkLabel: "See how outsourcing works",
    sentence: "“We have the plan, but not the people.”",
  },
];

export const servicesPage = {
  meta: {
    title: "Software design and development services",
    description: "Product design, web platforms, custom software, AI and automation, and embedded teams. Five ways to work with SumoTech, one partner.",
  },
  headline: { start: "What we do", accent: "for your business." },
  lead: "Five ways to work with us. Most clients begin with one and add another when they need it.",
  start: { headline: { start: "Not sure", accent: "where to start?" }, lead: "Find the sentence that sounds most like your team." },
  invite: { headline: { start: "Tell us", accent: "where it hurts." }, lead: "A short conversation is enough to work out which service fits." },
} as const;

export const servicePage = {
  back: "All services",
  cta: "Talk about your project",
  signs: { start: "You might need this", accent: "if…" },
  included: { start: "What", accent: "you get." },
  includedLead: (name: string) => `We agree the exact list before work begins. This is what ${name} usually includes.`,
  steps: { start: "How the work", accent: "runs." },
  faq: { start: "Questions,", accent: "answered." },
  next: "Next service",
} as const;
