import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { Headline } from "@/components/ui/headline";
import { work } from "@/data/home";

import { WorkList } from "../work/work-list";

export const Work = () => (
  <Section id="work" labelledBy="work-title" night>
    <WorkList title={<Headline id="work-title" text={work.headline} />} all={work.all} projects={work.projects} />
    <div className="mt-10 flex flex-col items-start gap-8 md:mt-16 lg:flex-row lg:items-center lg:justify-between">
      <p>{work.also}</p>
      <ButtonLink href={work.more.href} variant="white" className="w-full md:w-auto">{work.more.label}</ButtonLink>
    </div>
  </Section>
);
