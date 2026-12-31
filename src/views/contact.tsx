import type { Metadata } from "next";

import { ContactForm } from "@/components/site/contact-form";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageIntro, SkyTop } from "@/components/site/page-top";
import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { Steps } from "@/components/ui/steps";
import { contactPage } from "@/data/support";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

const PATH = "/contact";
const { meta, headline, lead, details, kinds, privacy, steps } = contactPage;

export const contactMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

export const ContactView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <SkyTop current={PATH}>
      <section aria-label="Start a project" className="flex flex-col gap-10 px-gutter pb-14 pt-10 md:pb-20 md:pt-20 lg:flex-row lg:justify-between lg:gap-16">
        <div className="lg:flex-1">
          <PageIntro headline={headline} lead={lead} />
          <dl className="mt-10 border-y border-line-chip md:mt-14">
            {details.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-6 py-4">
                <dt className="text-soft">{label}</dt>
                <dd className="text-right font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-box-lg bg-background px-5 py-7 text-foreground shadow-quote md:p-11 lg:w-165 lg:rounded-box-xl">
          <ContactForm kinds={kinds} long />
          <p className="mt-6 text-small text-soft">
            {privacy.text}{" "}
            <SiteLink href={privacy.href} className="text-foreground underline underline-offset-4 hover:text-accent">{privacy.label}</SiteLink>.
          </p>
        </div>
      </section>
    </SkyTop>
    <Section labelledBy="steps-title">
      <Headline id="steps-title" text={steps.headline} />
      <Steps items={steps.items} />
    </Section>
  </PageShell>
);
