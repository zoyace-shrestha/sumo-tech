import { Section } from "@/components/ui/section";
import { Headline } from "@/components/ui/headline";
import { work } from "@/data/home";

import { WorkList } from "./work-list";

export const Work = () => (
  <Section id="work" labelledBy="work-title" night>
    <WorkList title={<Headline id="work-title" text={work.headline} />} all={work.all} projects={work.projects} />
    <p className="mt-10 md:mt-16">{work.also}</p>
  </Section>
);
