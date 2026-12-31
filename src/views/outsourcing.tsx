import type { Metadata } from "next";
import Image from "next/image";

import { FaqList } from "@/components/site/faq-list";
import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { LineList, SplitSection } from "@/components/ui/split-section";
import { Steps } from "@/components/ui/steps";
import { outsourcing } from "@/data/outsourcing";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData, getServiceStructuredData } from "@/utils/seo/structured-data";

import { Nepal } from "./home-sections/nepal";

const PATH = "/outsourcing";
const { meta, headline, lead, primary, secondary, photos, ways, steps, yours, faq, invite } = outsourcing;

export const outsourcingMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

const NODES = [
  getServiceStructuredData({ path: PATH, name: "Outsourcing", description: meta.description, serviceType: "Software development outsourcing" }),
  getFaqStructuredData(PATH, faq.items),
];

const Photos = () => (
  <div className="flex justify-center lg:w-1/2 lg:shrink-0">
    {photos.map((photo, i) => (
      <Image key={photo} src={photo} alt="" width={384} height={384} loading="eager" sizes="(max-width: 767px) 36vw, 226px" className={`-mx-1 aspect-[3/4] w-[36%] max-w-56 shrink rounded-full border-4 border-background object-cover md:border-6 ${i === 1 ? "mt-9 md:mt-14" : "mb-9 md:mb-14"}`} />
    ))}
  </div>
);

const Ways = () => (
  <Section labelledBy="ways-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="ways-title" text={ways.headline} />
    <ul className="mt-9 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-3">
      {ways.items.map(({ title, text, leads, joins }, i) => (
        <Reveal key={title} tag="li" order={i} className="rounded-box-lg bg-background p-6 md:p-9">
          <h3 className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{title}</h3>
          <p className="mt-2 text-pretty text-foreground lg:min-h-13">{text}</p>
          <dl className="mt-6">
            {[["Who leads", leads], ["Who joins", joins]].map(([label, value]) => (
              <div key={label} className="border-t border-line py-4 last:pb-0">
                <dt className="text-small">{label}</dt>
                <dd className="text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      ))}
    </ul>
  </Section>
);

export const OutsourcingView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot} nodes={NODES}>
    <PageTop current={PATH} headline={headline} lead={lead} aside={<Photos />}>
      <div className="mt-8 flex flex-col gap-3 md:flex-row">
        <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
        <ButtonLink href={secondary.href} variant="secondary">{secondary.label}</ButtonLink>
      </div>
    </PageTop>
    <Nepal beside />
    <Ways />
    <Section labelledBy="steps-title">
      <Headline id="steps-title" text={steps.headline} />
      <Steps items={steps.items} />
    </Section>
    <SplitSection name="yours-title" headline={yours.headline} night>
      <LineList items={yours.items} />
    </SplitSection>
    <Section labelledBy="faq-title">
      <Headline id="faq-title" text={faq.headline} />
      <FaqList items={faq.items} />
    </Section>
    <Invite {...invite} />
  </PageShell>
);
