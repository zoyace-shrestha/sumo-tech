import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { why } from "@/data/home";

import { WhyCard } from "./why-card";

export const Why = () => (
  <Section id="why" labelledBy="why-title" className="bg-(image:--ground-haze) py-20 md:py-24 lg:py-30">
    <Headline id="why-title" text={why.headline} center />
    <Reveal tag="p" className="mx-auto mt-4 max-w-150 text-balance text-center text-lead">{why.lead}</Reveal>
    <ul className="mt-10 grid gap-4 md:mt-14 md:gap-6 lg:grid-cols-5">
      {why.items.map((item, i) => <WhyCard key={item.kind} {...item} order={i} />)}
    </ul>
  </Section>
);
