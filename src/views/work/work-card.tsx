"use client";

import { animated } from "@react-spring/web";
import Image from "next/image";

import { AwardTag } from "@/components/ui/award-tag";
import { ArrowRight } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";
import type { ProjectCard } from "@/data/projects";

import { useCardHover } from "./use-card-hover";

export interface WorkCardProps extends ProjectCard {
  number: number;
  /** A card alone in its row: picture on the left, text on the right. */
  wide?: boolean;
}

const QUICK = "transition-colors duration-[var(--duration-normal)] ease-entrance";

export const WorkCard = ({ slug, name, text, industry, kinds, award, image, number, wide = false }: WorkCardProps) => {
  const { bind, zoom } = useCardHover();
  return (
    <article {...bind} className={`group relative flex flex-col rounded-box-lg border border-night-line bg-night-raised p-4 pb-5 ${QUICK} hover:border-action focus-within:border-action md:p-6 ${wide ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,34%)] md:grid-rows-[1fr_auto_1fr] md:gap-x-14" : ""}`}>
      <h3 className={`mb-5 font-heading text-card leading-tight tracking-tight text-on-action ${wide ? "md:col-start-2 md:mb-0 md:self-end" : ""}`}>
        {/* The link covers the whole card. */}
        <SiteLink href={`/work/${slug}`} className="flex items-center gap-3.5 after:absolute after:inset-0 after:z-1 after:rounded-box-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-on-action">
          <span aria-hidden="true" className="font-sans text-small font-medium tracking-normal text-night-accent">{String(number).padStart(2, "0")}</span>{" "}
          {name}
          <span className={`ml-auto grid size-11 shrink-0 place-items-center rounded-full border border-night-line ${QUICK} group-hover:border-action group-hover:bg-action group-focus-within:border-action group-focus-within:bg-action`}>
            <ArrowRight className="size-5 transition-transform duration-[var(--duration-normal)] ease-entrance group-hover:-rotate-45 group-focus-within:-rotate-45" />
          </span>
        </SiteLink>
      </h3>
      <div className={`overflow-clip rounded-box-md ${wide ? "md:col-start-1 md:row-span-3 md:row-start-1" : ""}`}>
        <animated.div style={{ scale: zoom }}>
          <Image {...image} alt={`The ${name} website on a laptop and a phone`} sizes={wide ? "(max-width: 767px) 90vw, 720px" : "(max-width: 767px) 90vw, 552px"} className="h-auto w-full" />
        </animated.div>
      </div>
      <p className={`mb-4 mt-5 ${wide ? "md:col-start-2 md:mt-3" : ""}`}>{text}</p>
      <ul className={`flex flex-wrap gap-2 ${wide ? "md:col-start-2 md:self-start" : ""}`}>
        {award && <li><AwardTag>{award}</AwardTag></li>}
        {[industry, ...kinds].map((tag) => (
          <li key={tag} className="rounded-full border border-night-line bg-night-chip px-3 py-1 text-small font-medium text-on-action">{tag}</li>
        ))}
      </ul>
    </article>
  );
};
