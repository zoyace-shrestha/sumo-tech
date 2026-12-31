import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { PROJECTS } from "@/data/projects";

/** One project that shows the service, on the dark ground. */
export const RelatedProject = ({ slug }: { slug: string }) => {
  const project = PROJECTS.find((entry) => entry.slug === slug);
  if (!project) return null;
  const { name, text, image } = project;
  return (
    <Section labelledBy="related-title" night>
      <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:gap-18">
        <Reveal className="lg:w-[58%] lg:shrink-0">
          <Image {...image} alt={`The ${name} website on a laptop and a phone`} sizes="(max-width: 1023px) 90vw, 720px" className="h-auto w-full rounded-box-lg" />
        </Reveal>
        <div className="lg:flex-1">
          <h2 id="related-title" className="text-pretty font-heading text-title leading-tight tracking-tight text-on-action">{name}</h2>
          <p className="mt-3 text-pretty text-lead">{text}</p>
          <ButtonLink href={`/work/${slug}`} variant="white" className="mt-7 w-full md:w-auto">View project</ButtonLink>
        </div>
      </div>
    </Section>
  );
};
