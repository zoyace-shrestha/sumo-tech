import type { Metadata } from "next";

import { JsonLd } from "@/components/common/json-ld";
import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { Footer } from "@/components/site/footer";
import { aboutMeta } from "@/data/about";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getBreadcrumbStructuredData, jsonLdGraph } from "@/utils/seo/structured-data";

import { AboutHero } from "./about-sections/about-hero";
import { Fit } from "./about-sections/fit";
import { People } from "./about-sections/people";
import { Story } from "./about-sections/story";
import { Values } from "./about-sections/values";
import { Numbers } from "./home-sections/numbers";

const PATH = "/about";
const breadcrumb = getBreadcrumbStructuredData(PATH);

export const aboutMetadata: Metadata = generateMetadata({ ...aboutMeta, url: PATH });

/** `robot` is the form crawlers get, at rest (obsidian/frontend/robot-form.md). */
export const AboutView = ({ robot = false }: { robot?: boolean }) => (
  <RobotProvider robot={robot}>
    {robot && <RobotView />}
    {breadcrumb && <JsonLd data={jsonLdGraph(breadcrumb)} />}
    <main>
      <AboutHero />
      <Story />
      <Values />
      <Numbers />
      <People />
      <Fit />
    </main>
    <Footer />
  </RobotProvider>
);
