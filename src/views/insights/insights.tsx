import type { Metadata } from "next";

import { Header } from "@/components/site/header";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageIntro } from "@/components/site/page-top";
import { insightsPage, POSTS } from "@/data/insights";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { PostExplorer } from "./post-explorer";

const PATH = "/insights";
const { meta, headline, lead, latest, listTitle, read, soon } = insightsPage;

export const insightsMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

export const InsightsView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <PostExplorer header={<Header current={PATH} />} intro={<PageIntro headline={headline} lead={lead} />} posts={POSTS} labels={{ latest, listTitle, read, soon }} />
  </PageShell>
);
