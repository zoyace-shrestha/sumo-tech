import type { Metadata } from "next";
import type { ReactNode } from "react";

import type { RoutePath } from "@/lib/routes";

import { AboutView, aboutMetadata } from "./about";
import { ClientsView, clientsMetadata } from "./clients";
import { ContactView, contactMetadata } from "./contact";
import { FaqView, faqMetadata } from "./faq";
import { ArticleView, articleMetadata } from "./insights/article";
import { InsightsView, insightsMetadata } from "./insights/insights";
import { PrivacyPolicyView, privacyPolicyMetadata, TermsView, termsMetadata } from "./legal";
import { MessageSentView, messageSentMetadata } from "./message-sent";
import { OurPeopleView, ourPeopleMetadata } from "./our-people";
import { OutsourcingView, outsourcingMetadata } from "./outsourcing";
import { ServiceView, serviceMetadata } from "./services/service";
import { ServicesView, servicesMetadata } from "./services/services";
import { ProjectView, projectMetadata } from "./work/project";
import { WorkView, workMetadata } from "./work/work";

interface RobotPage {
  /** The same object the page itself exports. */
  metadata: Metadata;
  view: ReactNode;
}

const service = (slug: string): RobotPage => ({ metadata: serviceMetadata(slug), view: <ServiceView slug={slug} robot /> });
const project = (slug: string): RobotPage => ({ metadata: projectMetadata(slug), view: <ProjectView slug={slug} robot /> });
const article = (slug: string): RobotPage => ({ metadata: articleMetadata(slug), view: <ArticleView slug={slug} robot /> });

/**
 * Every page but the home page, as robots get it. The type makes the list
 * complete: a route added to `src/lib/routes.ts` does not compile until it is here.
 */
const ROBOT_PAGES: Readonly<Record<Exclude<RoutePath, "/">, RobotPage>> = {
  "/about": { metadata: aboutMetadata, view: <AboutView robot /> },
  "/services": { metadata: servicesMetadata, view: <ServicesView robot /> },
  "/services/product-design": service("product-design"),
  "/services/web-platforms": service("web-platforms"),
  "/services/custom-software": service("custom-software"),
  "/services/ai-and-automation": service("ai-and-automation"),
  "/outsourcing": { metadata: outsourcingMetadata, view: <OutsourcingView robot /> },
  "/work": { metadata: workMetadata, view: <WorkView robot /> },
  "/work/mississippi-secretary-of-state": project("mississippi-secretary-of-state"),
  "/work/youanai": project("youanai"),
  "/work/nebraska-water-energy-environment": project("nebraska-water-energy-environment"),
  "/work/nebraska-racing-and-gaming": project("nebraska-racing-and-gaming"),
  "/work/nebraska-today": project("nebraska-today"),
  "/work/sumo-world": project("sumo-world"),
  "/clients": { metadata: clientsMetadata, view: <ClientsView robot /> },
  "/our-people": { metadata: ourPeopleMetadata, view: <OurPeopleView robot /> },
  "/insights": { metadata: insightsMetadata, view: <InsightsView robot /> },
  "/insights/how-to-brief-an-outsourced-team": article("how-to-brief-an-outsourced-team"),
  "/faq": { metadata: faqMetadata, view: <FaqView robot /> },
  "/contact": { metadata: contactMetadata, view: <ContactView robot /> },
  "/message-sent": { metadata: messageSentMetadata, view: <MessageSentView robot /> },
  "/privacy-policy": { metadata: privacyPolicyMetadata, view: <PrivacyPolicyView robot /> },
  "/terms-and-conditions": { metadata: termsMetadata, view: <TermsView robot /> },
};

/** The address segments of every page above. */
export const ROBOT_PARAMS = Object.keys(ROBOT_PAGES).map((page) => ({ path: page.slice(1).split("/") }));

export const robotPage = (path: readonly string[]): RobotPage => {
  const page: RobotPage | undefined = ROBOT_PAGES[`/${path.join("/")}` as Exclude<RoutePath, "/">];
  if (!page) throw new Error(`No robot form for "/${path.join("/")}"`);
  return page;
};
