"use client";

import { useState, type ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/data/home";

import { WorkCard } from "./work-card";

export interface WorkListProps {
  title: ReactNode;
  /** The label of the filter that shows everything. */
  all: string;
  projects: readonly Project[];
}

export const WorkList = ({ title, all, projects }: WorkListProps) => {
  const [filter, setFilter] = useState(all);
  const filters = [all, ...new Set(projects.map(({ industry }) => industry))];
  const shown = projects.filter(({ industry }) => filter === all || industry === filter);

  /** The right column hangs lower; a last card on its own fills the row. */
  const place = (i: number) => {
    if (i % 2) return i === shown.length - 1 ? "md:mt-22" : "md:mt-22 md:-mb-22";
    return i > 0 && i === shown.length - 1 ? "md:col-span-2 md:mt-22" : "";
  };

  return (
    <>
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        {title}
        <div role="group" aria-label="Show work from" className="flex max-w-full gap-6 overflow-x-auto border-b border-night-line scrollbar-none md:gap-7 lg:shrink-0">
          {filters.map((name) => (
            <button key={name} type="button" onClick={() => setFilter(name)} aria-pressed={name === filter} className={`min-h-11 shrink-0 border-b-2 text-small -outline-offset-3 transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-on-action ${name === filter ? "border-on-action text-on-action" : "border-transparent"}`}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{`${shown.length} projects shown`}</p>
      <ul className="mt-8 grid items-start gap-6 md:mt-14 md:grid-cols-2 md:gap-10">
        {shown.map((project, i) => (
          <Reveal key={project.name} tag="li" order={i % 2} className={place(i)}>
            <WorkCard {...project} number={i + 1} wide={i > 0 && i % 2 === 0 && i === shown.length - 1} />
          </Reveal>
        ))}
      </ul>
    </>
  );
};
