import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { SERVICES } from "@/data/services";

import { SERVICE_DRAWINGS } from "../home-sections/service-drawings";

export const ServiceRows = ({ label }: { label: string }) => (
  <Section labelledBy="service-rows-title" className="pb-20 lg:pb-30">
    <h2 id="service-rows-title" className="sr-only">{label}</h2>
    <ul>
      {SERVICES.map(({ title, text, includes, href, linkLabel }, i) => (
        <Reveal key={title} tag="li" className="flex flex-col gap-7 border-t border-line py-10 md:flex-row md:items-center md:gap-[7%] md:py-14">
          <div aria-hidden="true" className="grid h-62 shrink-0 place-items-center rounded-box-lg bg-(image:--ground-art) md:h-70 md:w-[34%] lg:h-85">
            <div className="size-50 lg:size-62">{SERVICE_DRAWINGS[i]}</div>
          </div>
          <div>
            <h3 className="font-heading text-title leading-tight tracking-tight text-foreground">{title}</h3>
            <p className="mt-2 text-pretty text-lead">{text}</p>
            <p className="mt-3 text-foreground">{includes}</p>
            <TextLink href={href} className="mt-2">{linkLabel}</TextLink>
          </div>
        </Reveal>
      ))}
    </ul>
  </Section>
);
