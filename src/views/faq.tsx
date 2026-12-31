import type { Metadata } from "next";

import { FaqList } from "@/components/site/faq-list";
import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { SideNav } from "@/components/site/side-nav";
import { FAQ_GROUPS, faqPage } from "@/data/support";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData } from "@/utils/seo/structured-data";

const PATH = "/faq";
const { meta, headline, lead, nav, invite } = faqPage;
const NODES = [getFaqStructuredData(PATH, FAQ_GROUPS.flatMap(({ items }) => items))];

export const faqMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

export const FaqView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot} nodes={NODES}>
    <PageTop current={PATH} headline={headline} lead={lead} />
    <div className="flex flex-col gap-12 px-gutter pb-20 md:pb-28 lg:flex-row lg:gap-20">
      <SideNav label={nav} items={FAQ_GROUPS.map(({ id, title }) => ({ id, title }))} />
      <div className="lg:max-w-215 lg:flex-1">
        {FAQ_GROUPS.map(({ id, title, items }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 not-first:mt-14 md:not-first:mt-18">
            <h2 id={`${id}-title`} className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{title}</h2>
            <FaqList items={items} columns={1} />
          </section>
        ))}
      </div>
    </div>
    <Invite {...invite} />
  </PageShell>
);
