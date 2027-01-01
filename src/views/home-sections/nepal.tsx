import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Point } from "@/components/ui/point";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { nepal } from "@/data/home";

import { WorkingDay } from "./working-day";

/** `beside` is the outsourcing page's form: the headline shares the left column. */
export const Nepal = ({ beside = false }: { beside?: boolean }) => (
  <Section id="outsourcing" labelledBy="nepal-title">
    {!beside && (
      <>
        <Headline id="nepal-title" text={nepal.headline} />
        <Reveal tag="p" className="mt-3 max-w-170 text-lead">{nepal.lead}</Reveal>
      </>
    )}
    <div className={`flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-20 ${beside ? "" : "mt-12 md:mt-16"}`}>
      <div className="lg:w-[40%]">
        {beside && <Headline id="nepal-title" text={nepal.headline} className="mb-7" />}
        <ul className="grid gap-7">
          {nepal.points.map((point, i) => <Point key={point.title} {...point} order={i} />)}
        </ul>
        {!beside && <ButtonLink href={nepal.link.href} variant="secondary" className="mt-8 w-full md:w-auto">{nepal.link.label}</ButtonLink>}
      </div>
      <Reveal className="flex flex-col justify-center rounded-box-lg bg-surface-clock px-5 py-6 md:p-11 lg:w-165 lg:rounded-box-xl">
        <h3 className="text-item font-medium leading-snug text-foreground">{nepal.clock.title}</h3>
        <p className="mt-1 text-small">{nepal.clock.note}</p>
        <WorkingDay />
        <p>{nepal.clock.text}</p>
      </Reveal>
    </div>
  </Section>
);
