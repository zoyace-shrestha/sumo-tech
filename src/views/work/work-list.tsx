"use client";

import type { ReactNode } from "react";

import type { ProjectCard } from "@/data/projects";

import { WorkCards } from "./work-cards";
import { useWorkFilter, WorkFilter } from "./work-filter";

export interface WorkListProps {
  title: ReactNode;
  /** The label of the filter that shows everything. */
  all: string;
  projects: readonly ProjectCard[];
}

/** The home page's work: headline, filter and cards on one ground. */
export const WorkList = ({ title, all, projects }: WorkListProps) => {
  const { shown, setFilter, ...filter } = useWorkFilter(projects, all);
  return (
    <>
      <div className="mb-8 flex flex-col gap-7 md:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        {title}
        <WorkFilter {...filter} onPick={setFilter} />
      </div>
      <WorkCards projects={shown} />
    </>
  );
};
