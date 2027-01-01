import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { numbers } from "@/data/home";

import { NumberCard } from "./number-card";

export const Numbers = () => (
  <Section labelledBy="numbers-title" className="bg-(image:--ground-dusk) pb-20 pt-20 md:pt-24 lg:pb-25 lg:pt-30">
    <Headline id="numbers-title" text={numbers.headline} />
    <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
      {(["years", "clients", "projects", "awards"] as const).map((kind, i) => <NumberCard key={kind} kind={kind} order={i} />)}
    </ul>
  </Section>
);
