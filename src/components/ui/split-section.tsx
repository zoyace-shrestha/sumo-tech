import type { ReactNode } from "react";

import { Headline, type HeadlineText } from "./headline";
import type { PointText } from "./point";
import { Reveal } from "./reveal";
import { Section, type SectionProps } from "./section";

export interface SplitSectionProps extends Omit<SectionProps, "labelledBy"> {
  /** The headline's id, which names the section. */
  name: string;
  headline: HeadlineText;
  lead?: string;
}

/** A headline on the left and its content on the right. */
export const SplitSection = ({ name, headline, lead, children, ...section }: SplitSectionProps) => (
  <Section labelledBy={name} {...section}>
    <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-20">
      <div className="lg:w-[36%]">
        <Headline id={name} text={headline} />
        {lead && <Reveal tag="p" className="mt-3 max-w-105 text-pretty text-lead">{lead}</Reveal>}
      </div>
      <div className="lg:w-170 lg:shrink">{children}</div>
    </div>
  </Section>
);

/** Points under a line each, in one column or two. */
export const LineList = ({ items, columns = 1 }: { items: readonly PointText[]; columns?: 1 | 2 }): ReactNode => (
  <ul className={`grid gap-x-10 ${columns === 2 ? "md:grid-cols-2" : ""}`}>
    {items.map(({ title, text }, i) => (
      <Reveal key={title} tag="li" order={i % columns} className="border-t border-line py-6 in-data-night:border-night-line md:py-8">
        <h3 className="text-item font-medium leading-snug text-foreground in-data-night:text-on-action">{title}</h3>
        <p className="mt-1.5 text-pretty">{text}</p>
      </Reveal>
    ))}
  </ul>
);
