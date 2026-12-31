import { Headline } from "@/components/ui/headline";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { SERVICES, servicesPage } from "@/data/services";

/** What a team says out loud, matched to the service that fits. */
export const WhereToStart = () => (
  <Section labelledBy="start-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="start-title" text={servicesPage.start.headline} />
    <Reveal tag="p" className="mt-3 text-lead">{servicesPage.start.lead}</Reveal>
    <ul className="mt-8 md:mt-12">
      {SERVICES.map(({ title, href, sentence }) => (
        <li key={title} className="border-b border-line">
          <SiteLink href={href} className="group/row flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between md:gap-6 md:py-6">
            <span className="font-heading text-quote leading-snug text-foreground">{sentence}</span>
            <span className="inline-flex shrink-0 items-center gap-2.5 text-small font-medium text-accent">
              {title}
              <ArrowRight className="size-4 transition-transform duration-[var(--duration-fast)] ease-entrance group-hover/row:translate-x-0.75" />
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  </Section>
);
