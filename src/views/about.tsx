import type { Metadata } from "next";

import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { aboutMeta, fit } from "@/data/about";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { AboutHero } from "./about-sections/about-hero";
import { Founders } from "./about-sections/founders";
import { Values } from "./about-sections/values";
import { Numbers } from "./home-sections/numbers";

const PATH = "/about";

export const aboutMetadata: Metadata = generateMetadata({ ...aboutMeta, url: PATH });

export const AboutView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <AboutHero />
    <Founders />
    <Values />
    <Numbers />
    <Invite {...fit} />
  </PageShell>
);
