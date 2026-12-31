import type { Metadata } from "next";
import Image from "next/image";

import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { LineList, SplitSection } from "@/components/ui/split-section";
import { TextLink } from "@/components/ui/text-link";
import { peoplePage } from "@/data/people";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

const PATH = "/our-people";
const { meta, headline, lead, listTitle, members, you, together, join } = peoplePage;
const ROUND = "aspect-square w-full rounded-full";

export const ourPeopleMetadata: Metadata = generateMetadata({ ...meta, url: PATH });

const Members = () => (
  <Section labelledBy="members-title" className="pb-20 text-center md:pb-24 lg:pb-30">
    <h2 id="members-title" className="sr-only">{listTitle}</h2>
    <ul className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
      {members.map(({ name, role, photo }, i) => (
        <Reveal key={photo} tag="li" order={i % 3}>
          <Image src={photo} alt="" width={392} height={392} sizes="(max-width: 767px) 44vw, 392px" className={`${ROUND} object-cover`} />
          <h3 className="mt-5 text-item font-medium leading-snug text-foreground">{name}</h3>
          <p>{role}</p>
        </Reveal>
      ))}
      <Reveal tag="li" order={2}>
        <div className={`${ROUND} grid place-items-center bg-(image:--ground-post-1)`}>
          <Image src="/assets/brand/mark.svg" alt="" width={88} height={88} className="w-1/4" />
        </div>
        <h3 className="mt-5 text-item font-medium leading-snug text-foreground">{you.name}</h3>
        <TextLink href={you.href} className="-mt-2">{you.label}</TextLink>
      </Reveal>
    </ul>
  </Section>
);

const Join = () => (
  <SplitSection id="work-with-us" name="join-title" headline={join.headline} lead={join.lead}>
    <ul className="border-t border-line">
      {join.roles.map(({ title, note, href }) => (
        <li key={title} className="border-b border-line">
          <SiteLink href={href} className="group/role flex flex-col gap-x-6 py-6 md:flex-row md:items-center md:justify-between">
            <span className="text-item font-medium leading-snug text-foreground">{title}</span>
            <span className="inline-flex items-center gap-3 text-small">
              {note}
              <ArrowRight className="size-4 text-accent transition-transform duration-[var(--duration-fast)] ease-entrance group-hover/role:translate-x-0.75" />
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  </SplitSection>
);

export const OurPeopleView = ({ robot }: ViewProps) => (
  <PageShell path={PATH} robot={robot}>
    <PageTop current={PATH} headline={headline} lead={lead} />
    <Members />
    <SplitSection name="together-title" headline={together.headline} night>
      <LineList items={together.items} />
    </SplitSection>
    <Join />
  </PageShell>
);
