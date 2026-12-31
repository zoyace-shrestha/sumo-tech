import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { people } from "@/data/about";

import { Portraits } from "../home-sections/portraits";

export const People = () => (
  <Section labelledBy="people-title">
    <Headline id="people-title" text={people.headline} center />
    <Portraits />
    <div className="mt-10 flex justify-center md:mt-14">
      <ButtonLink href={people.link.href} className="w-full md:w-auto">{people.link.label}</ButtonLink>
    </div>
  </Section>
);
