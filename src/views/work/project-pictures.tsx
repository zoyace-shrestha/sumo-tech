import Image from "next/image";

import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import type { Project } from "@/data/projects";

const picture = (slug: string, part: string) => `/assets/projects/${slug}-${part}.webp`;
const FULL = "(max-width: 767px) 92vw, 1240px";

/** The first big picture: it paints with the page. */
export const ProjectHero = ({ slug, name }: Project) => (
  <Image src={picture(slug, "hero")} alt={`The ${name} website on a laptop and a phone`} width={1240} height={720} sizes={FULL} loading="eager" fetchPriority="high" className="mt-9 h-auto w-full rounded-box-md md:mt-12 md:rounded-box-lg" />
);

export const ProjectFeature = ({ slug, name, feature, details }: Project) => (
  <Section labelledBy="feature-title" className="pb-20 pt-14 md:pb-24 md:pt-20 lg:pb-30">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <Headline id="feature-title" text={feature.headline} />
      <Reveal tag="p" className="text-pretty lg:w-122 lg:shrink-0">{feature.text}</Reveal>
    </div>
    <Reveal className="mt-8 md:mt-12">
      <Image src={picture(slug, "feature")} alt={`${feature.headline.start} ${feature.headline.accent} A page of the ${name} website`} width={1240} height={818} sizes={FULL} className="h-auto w-full rounded-box-md md:rounded-box-lg" />
    </Reveal>
    <ul className="mt-4 grid gap-4 md:mt-6 md:gap-6 lg:grid-cols-2">
      {details.map(({ title, text }, i) => {
        const wide = details.length === 1;
        return (
          <Reveal key={title} tag="li" order={i} className={`overflow-clip rounded-box-lg bg-surface-haze ${wide ? "lg:col-span-2" : ""}`}>
            <Image src={picture(slug, `detail-${i + 1}`)} alt="" width={wide ? 1240 : 608} height={wide ? 688 : 415} sizes={wide ? FULL : "(max-width: 1023px) 92vw, 608px"} className="h-auto w-full" />
            <div className={`px-6 pb-8 pt-2 ${wide ? "lg:px-37" : "md:px-9"}`}>
              <h3 className="text-lg font-medium leading-snug text-foreground">{title}</h3>
              <p className="mt-1">{text}</p>
            </div>
          </Reveal>
        );
      })}
    </ul>
  </Section>
);

/** Three phones on the client's own colour; a phone screen shows two of them. */
export const ProjectPhones = ({ slug, name, phones, ground, ink = false }: Project) => {
  if (!phones) return null;
  return (
    <Section labelledBy="phones-title" night={!ink} className={`overflow-clip py-16 md:py-24 ${ground}`}>
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
        <Headline id="phones-title" text={phones} className="lg:max-w-80" />
        <ul className="flex justify-center gap-[4%] md:gap-7 lg:flex-1 lg:justify-end">
          {[1, 2, 3].map((n) => (
            <Reveal key={n} tag="li" order={n} className={`w-[44%] md:w-65.5 ${["", "mt-9 md:mt-18", "hidden md:mt-36 md:block"][n - 1]}`}>
              <Image src={picture(slug, `phone-${n}`)} alt={n === 1 ? `The ${name} website on a phone` : ""} width={262} height={506} sizes="(max-width: 767px) 44vw, 262px" className="h-auto w-full" />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
};
