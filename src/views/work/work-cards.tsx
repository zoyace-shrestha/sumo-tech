"use client";

import { Reveal } from "@/components/ui/reveal";
import type { ProjectCard } from "@/data/projects";

import { WorkCard } from "./work-card";

/** The staggered cards. The right column hangs lower; a last card on its own fills the row. */
export const WorkCards = ({ projects }: { projects: readonly ProjectCard[] }) => {
  const last = projects.length - 1;
  const place = (i: number) => {
    if (i % 2) return i === last ? "md:mt-22" : "md:mt-22 md:-mb-22";
    return i > 0 && i === last ? "md:col-span-2 md:mt-22" : "";
  };
  return (
    <>
      <p role="status" className="sr-only">{`${projects.length} projects shown`}</p>
      <ul className="grid items-start gap-6 md:grid-cols-2 md:gap-10">
        {projects.map((project, i) => (
          <Reveal key={project.slug} tag="li" order={i % 2} className={place(i)}>
            <WorkCard {...project} number={i + 1} wide={i > 0 && i % 2 === 0 && i === last} />
          </Reveal>
        ))}
      </ul>
    </>
  );
};
