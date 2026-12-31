"use client";

import type { ReactNode } from "react";

import { Section } from "@/components/ui/section";
import type { ProjectCard } from "@/data/projects";

import { WorkCards } from "./work-cards";
import { useWorkFilter, WorkFilter } from "./work-filter";

export interface WorkExplorerProps {
  /** The menu, server-rendered. */
  header: ReactNode;
  intro: ReactNode;
  listTitle: string;
  all: string;
  projects: readonly ProjectCard[];
  /** Under the cards. */
  children?: ReactNode;
}

/** The work page: the filter stands on the sky, the cards on the dark ground below. */
export const WorkExplorer = ({ header, intro, listTitle, all, projects, children }: WorkExplorerProps) => {
  const { shown, setFilter, ...filter } = useWorkFilter(projects, all);
  return (
    <>
      <div id="top" className="bg-(image:--ground-sky)">
        {header}
        <section aria-label="Introduction" className="flex flex-col gap-7 px-gutter pb-12 pt-10 md:pb-16 md:pt-[clamp(2.5rem,6vw,5.5rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>{intro}</div>
          <WorkFilter {...filter} onPick={setFilter} />
        </section>
      </div>
      <Section labelledBy="work-list-title" night>
        <h2 id="work-list-title" className="sr-only">{listTitle}</h2>
        <WorkCards projects={shown} />
        {children}
      </Section>
    </>
  );
};
