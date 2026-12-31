import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Point } from "@/components/ui/point";
import { Section } from "@/components/ui/section";
import { team } from "@/data/home";

import { Portraits } from "./portraits";

export const Team = () => (
  <Section id="about" labelledBy="team-title">
    <Headline id="team-title" text={team.headline} center className="max-w-225" />
    <Portraits stagger />
    <ul className="mt-12 flex flex-col gap-7 md:mt-16 md:flex-row md:gap-14">
      {team.points.map((point, i) => <Point key={point.title} {...point} order={i} />)}
    </ul>
    <div className="mt-10 flex justify-center md:mt-14">
      <ButtonLink href={team.link.href} variant="secondary" className="w-full md:w-auto">{team.link.label}</ButtonLink>
    </div>
  </Section>
);
