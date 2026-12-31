import type { Metadata } from "next";
import Image from "next/image";

import { Invite } from "@/components/site/invite";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { ALSO, clientsPage, PROJECT_CARDS } from "@/data/projects";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

const PATH = "/clients";
const { meta, headline, lead, listTitle, also, quotes, invite } = clientsPage;

export const clientsMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

const List = () => (
  <Section labelledBy="clients-title" className="pb-20 md:pb-24 lg:pb-30">
    <h2 id="clients-title" className="sr-only">{listTitle}</h2>
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {PROJECT_CARDS.map(({ slug, name, text, image }, i) => {
        const wide = i === PROJECT_CARDS.length - 1 && i % 2 === 0;
        return (
          <Reveal key={slug} tag="li" order={i % 2} className={`relative rounded-box-lg bg-surface-haze p-4 pb-7 md:p-5 md:pb-8 ${wide ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-10" : ""}`}>
            <Image {...image} alt="" sizes="(max-width: 767px) 88vw, 568px" className="h-auto w-full rounded-box-md" />
            <div className="px-2 pt-5">
              <h3 className="text-item font-medium leading-snug text-foreground">
                <SiteLink href={`/work/${slug}`} className="after:absolute after:inset-0 after:rounded-box-lg hover:text-accent focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-action-hover">{name}</SiteLink>
              </h3>
              <p className="mt-1">{text}</p>
            </div>
          </Reveal>
        );
      })}
    </ul>
    <h3 className="mt-14 text-small font-medium text-accent md:mt-18">{also}</h3>
    <ul className="mt-4 grid gap-x-8 gap-y-4 border-y border-line py-8 md:grid-cols-2 lg:grid-cols-4">
      {ALSO.map((name) => <li key={name} className="font-heading text-quote leading-snug text-foreground">{name}</li>)}
    </ul>
  </Section>
);

const Quotes = () => (
  <Section labelledBy="quotes-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="quotes-title" text={quotes.headline} />
    <div className="mt-9 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-[1.4fr_1fr]">
      {quotes.items.map((text, i) => (
        <Reveal key={text} tag="article" order={i} className={`flex flex-col justify-between gap-7 rounded-box-lg p-6 md:p-10 ${i ? "bg-background" : "bg-action text-on-action lg:row-span-2"}`}>
          <blockquote className={`text-pretty font-heading leading-snug ${i ? "text-quote text-foreground" : "text-title"}`}>{text}</blockquote>
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-surface-mist text-xs text-soft">{quotes.photoLabel}</span>
            <p>
              <span className={`block font-medium ${i ? "text-foreground" : ""}`}>{quotes.name}</span>
              {quotes.role}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export const ClientsView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <PageTop current={PATH} headline={headline} lead={lead} />
    <List />
    <Quotes />
    <Invite {...invite} apart />
  </PageShell>
);
