"use client";

import { useState } from "react";

import type { ProjectCard } from "@/data/projects";

/** Which projects are shown, by the client's industry. */
export const useWorkFilter = (projects: readonly ProjectCard[], all: string) => {
  const [filter, setFilter] = useState(all);
  const filters = [all, ...new Set(projects.map(({ industry }) => industry))];
  const shown = projects.filter(({ industry }) => filter === all || industry === filter);
  return { filter, setFilter, filters, shown };
};

export interface WorkFilterProps {
  filters: readonly string[];
  filter: string;
  onPick: (name: string) => void;
}

const TAB =
  "min-h-11 shrink-0 border-b-2 text-small -outline-offset-3 transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground in-data-night:hover:text-on-action";
const PICKED = "border-foreground text-foreground in-data-night:border-on-action in-data-night:text-on-action";

export const WorkFilter = ({ filters, filter, onPick }: WorkFilterProps) => (
  <div role="group" aria-label="Show work from" className="flex max-w-full gap-6 overflow-x-auto border-b border-line-chip text-soft scrollbar-none in-data-night:border-night-line in-data-night:text-night-text md:gap-7 lg:shrink-0">
    {filters.map((name) => (
      <button key={name} type="button" onClick={() => onPick(name)} aria-pressed={name === filter} className={`${TAB} ${name === filter ? PICKED : "border-transparent"}`}>
        {name}
      </button>
    ))}
  </div>
);
