import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { industries } from "@/data/home";

import { IndustryList } from "./industry-list";

export const Industries = () => (
  <Section id="industries" labelledBy="industries-title">
    <Headline id="industries-title" text={industries.headline} />
    <Reveal tag="p" className="mt-3 max-w-170 text-pretty text-lead">{industries.lead}</Reveal>
    <IndustryList items={industries.items} />
  </Section>
);
