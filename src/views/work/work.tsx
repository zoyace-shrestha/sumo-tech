import type { Metadata } from "next";

import { Header } from "@/components/site/header";
import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageIntro } from "@/components/site/page-top";
import { ALSO, PROJECT_CARDS, workPage } from "@/data/projects";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { WorkExplorer } from "./work-explorer";

const PATH = "/work";

export const workMetadata: Metadata = generateMetadata({ ...workPage.meta, url: PATH });

export const WorkView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <WorkExplorer header={<Header current={PATH} />} intro={<PageIntro headline={workPage.headline} />} listTitle={workPage.listTitle} all={workPage.all} projects={PROJECT_CARDS}>
      <p className="mt-10 md:mt-16">Also: {ALSO.slice(0, -1).join(", ")} and {ALSO.at(-1)}</p>
    </WorkExplorer>
    <Invite {...workPage.invite} alone apart />
  </PageShell>
);
