import type { Metadata } from "next";

import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { servicesPage } from "@/data/services";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { Moves } from "../home-sections/moves";
import { ServiceRows } from "./service-rows";
import { WhereToStart } from "./where-to-start";

const PATH = "/services";

export const servicesMetadata: Metadata = generateMetadata({ ...servicesPage.meta, url: PATH });

export const ServicesView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <PageTop current={PATH} headline={servicesPage.headline} lead={servicesPage.lead} />
    <ServiceRows label="The five services" />
    <WhereToStart />
    <Moves />
    <Invite {...servicesPage.invite} apart />
  </PageShell>
);
