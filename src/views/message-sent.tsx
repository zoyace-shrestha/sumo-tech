import type { Metadata } from "next";

import { Header } from "@/components/site/header";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Accent } from "@/components/ui/headline";
import { sentPage } from "@/data/support";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { HeroPicture } from "./home-sections/hero-picture";

const PATH = "/message-sent";
const { meta, headline, lead, primary, secondary } = sentPage;

export const messageSentMetadata: Metadata = generateMetadata({ ...meta, url: PATH, noIndex: true });

/** Where the contact form lands once a message has really been delivered. */
export const MessageSentView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <div id="top" className="relative isolate has-[[data-menu-open]]:z-30 min-h-(--hero-height) overflow-clip bg-(image:--ground-sky)">
      <HeroPicture />
      <Header current={PATH} />
      <section aria-label="Message sent" className="relative px-gutter pt-12 text-center md:pt-[clamp(2.5rem,5vw,5rem)]">
        <h1 className="text-pretty font-heading text-display leading-[1.18] tracking-tight text-foreground">
          {headline.start} <Accent>{headline.accent}</Accent>
        </h1>
        <p className="mx-auto mt-4 max-w-180 text-pretty text-lead text-soft">{lead}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 md:flex-row">
          <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
          <ButtonLink href={secondary.href} variant="secondary">{secondary.label}</ButtonLink>
        </div>
      </section>
    </div>
  </PageShell>
);
