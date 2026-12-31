import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { people } from "@/data/about";

import { Portraits } from "../home-sections/portraits";

export const People = () => (
  <Section labelledBy="people-title">
    <Headline id="people-title" text={people.headline} center />
    <Portraits />
  </Section>
);
