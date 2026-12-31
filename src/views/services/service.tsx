import type { Metadata } from "next";

import { FaqList } from "@/components/site/faq-list";
import { NextBand } from "@/components/site/next-band";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { LineList, SplitSection } from "@/components/ui/split-section";
import { Steps } from "@/components/ui/steps";
import { START_PROJECT } from "@/data/navigation";
import { SERVICES, servicePage, type Service, type ServiceDetail } from "@/data/services";
import type { RoutePath } from "@/lib/routes";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData, getServiceStructuredData } from "@/utils/seo/structured-data";

import { SERVICE_DRAWINGS } from "../home-sections/service-drawings";
import { RelatedProject } from "./related-project";

type ServicePath = Extract<RoutePath, `/services/${string}`>;
type DetailedService = Service & { detail: ServiceDetail };

const hasDetail = (service: Service): service is DetailedService => Boolean(service.detail);
const pathOf = (slug: string) => `/services/${slug}` as ServicePath;

export const SERVICE_SLUGS = SERVICES.filter(hasDetail).map(({ href }) => href.replace("/services/", ""));

const find = (slug: string): { service: DetailedService; index: number } => {
  const index = SERVICES.findIndex(({ href }) => href === `/services/${slug}`);
  const service = SERVICES[index];
  if (!service || !hasDetail(service)) throw new Error(`No service page for "${slug}"`);
  return { service, index };
};

export const serviceMetadata = (slug: string): Metadata => {
  const { service } = find(slug);
  return generateMetadata({ title: `${service.title} services`, description: service.detail.metaDescription, url: pathOf(slug) });
};

export const ServiceView = ({ slug, robot }: ViewProps & { slug: string }) => {
  const { service, index } = find(slug);
  const { detail, title } = service;
  const next = SERVICES[(index + 1) % SERVICES.length];
  const path = pathOf(slug);
  const nodes = [
    getServiceStructuredData({ path, name: title, description: detail.metaDescription, serviceType: title }),
    getFaqStructuredData(path, detail.faq),
  ];
  return (
    <PageShell path={path} robot={robot} nodes={nodes}>
      <PageTop
        current={path}
        headline={detail.headline}
        lead={detail.lead}
        back={{ label: servicePage.back, href: "/services" }}
        aside={
          <div aria-hidden="true" className="grid h-78 shrink-0 place-items-center rounded-box-lg bg-background/60 md:h-110 lg:h-130 lg:w-135 lg:rounded-box-xl xl:shrink-0">
            <div className="size-60 md:size-80 lg:size-100">{SERVICE_DRAWINGS[index]}</div>
          </div>
        }
      >
        <ButtonLink href={START_PROJECT.href} className="mt-8 w-full md:w-auto">{servicePage.cta}</ButtonLink>
      </PageTop>
      <Section labelledBy="signs-title">
        <Headline id="signs-title" text={servicePage.signs} />
        <ul className="mt-9 grid gap-x-12 gap-y-8 md:mt-14 md:grid-cols-3">
          {detail.signs.map((sign, i) => (
            <Reveal key={sign} tag="li" order={i} className="border-t-2 border-action pt-6">
              <p className="text-pretty font-heading text-quote leading-snug text-foreground">{sign}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <SplitSection name="included-title" headline={servicePage.included} lead={servicePage.includedLead(detail.inText)} className="bg-surface-haze py-20 md:py-24 lg:py-30">
        <LineList items={detail.included} columns={2} />
      </SplitSection>
      <Section labelledBy="steps-title">
        <Headline id="steps-title" text={servicePage.steps} />
        <Steps items={detail.steps} />
      </Section>
      {detail.project && <RelatedProject slug={detail.project} />}
      <Section labelledBy="faq-title" className={detail.project ? undefined : "pb-20 md:pb-24 lg:pb-30"}>
        <Headline id="faq-title" text={servicePage.faq} />
        <FaqList items={detail.faq} />
      </Section>
      <NextBand label={servicePage.next} title={next.title} href={next.href} />
    </PageShell>
  );
};
