import type { ReactNode } from "react";

import { Accent, type HeadlineText } from "@/components/ui/headline";
import { TextLink } from "@/components/ui/text-link";
import type { RoutePath } from "@/lib/routes";

import { Header } from "./header";

/** The sky at the top of a page, with the menu on it. */
export const SkyTop = ({ current, children, className = "" }: { current?: RoutePath | null; children: ReactNode; className?: string }) => (
  <div id="top" className={`bg-(image:--ground-sky) ${className}`}>
    <Header current={current} />
    {children}
  </div>
);

export interface PageIntroProps {
  headline: HeadlineText;
  lead?: string;
  back?: { label: string; href: string };
}

/** The page's one h1, at rest: it is the first thing people wait for. */
export const PageIntro = ({ headline, lead, back }: PageIntroProps) => (
  <>
    {back && <TextLink href={back.href} kind="back" className="mb-3">{back.label}</TextLink>}
    <h1 className="max-w-[17em] text-pretty font-heading text-display leading-[1.18] tracking-tight text-foreground">
      {headline.start} <Accent>{headline.accent}</Accent>
    </h1>
    {lead && <p className="mt-4 max-w-175 text-pretty text-lead text-soft">{lead}</p>}
  </>
);

export interface PageTopProps extends PageIntroProps {
  current?: RoutePath | null;
  /** Under the words: buttons, a date. */
  children?: ReactNode;
  /** Beside the words on a desktop, under them on a phone. */
  aside?: ReactNode;
}

export const PageTop = ({ current, children, aside, ...intro }: PageTopProps) => (
  <SkyTop current={current}>
    <section aria-label="Introduction" className="flex flex-col gap-12 px-gutter pb-16 pt-10 md:pb-24 md:pt-[clamp(2.5rem,6vw,5.5rem)] lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div className={aside ? "lg:flex-1" : ""}>
        <PageIntro {...intro} />
        {children}
      </div>
      {aside}
    </section>
  </SkyTop>
);
