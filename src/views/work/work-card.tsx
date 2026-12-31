import Image from "next/image";

import { ArrowRight } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";
import type { ProjectCard } from "@/data/projects";

export interface WorkCardProps extends ProjectCard {
  number: number;
  /** A card alone in its row: picture on the left, text on the right. */
  wide?: boolean;
}

export const WorkCard = ({ slug, name, text, industry, kinds, image, number, wide = false }: WorkCardProps) => (
  <article className={`group relative flex flex-col rounded-box-lg border border-night-line bg-night-raised p-4 pb-5 transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-night-accent md:p-6 ${wide ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,34%)] md:grid-rows-[1fr_auto_1fr] md:gap-x-14" : ""}`}>
    <h3 className={`mb-5 font-heading text-card leading-tight tracking-tight text-on-action ${wide ? "md:col-start-2 md:mb-0 md:self-end" : ""}`}>
      {/* The link covers the whole card. */}
      <SiteLink href={`/work/${slug}`} className="flex items-center gap-3.5 after:absolute after:inset-0 after:rounded-box-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-on-action">
        <span aria-hidden="true" className="font-sans text-small font-medium tracking-normal text-night-accent">{String(number).padStart(2, "0")}</span>
        {name}
        <ArrowRight className="ml-auto size-5.5 transition-transform duration-[var(--duration-fast)] ease-entrance group-hover:translate-x-1" />
      </SiteLink>
    </h3>
    <Image {...image} alt={`The ${name} website on a laptop and a phone`} sizes={wide ? "(max-width: 767px) 90vw, 720px" : "(max-width: 767px) 90vw, 552px"} className={`h-auto w-full rounded-box-md ${wide ? "md:col-start-1 md:row-span-3 md:row-start-1" : ""}`} />
    <p className={`mb-4 mt-5 ${wide ? "md:col-start-2 md:mt-3" : ""}`}>{text}</p>
    <ul className={`flex flex-wrap gap-2 ${wide ? "md:col-start-2 md:self-start" : ""}`}>
      {[industry, ...kinds].map((tag) => (
        <li key={tag} className="rounded-full border border-night-line bg-night-chip px-3 py-1 text-small font-medium text-on-action">{tag}</li>
      ))}
    </ul>
  </article>
);
