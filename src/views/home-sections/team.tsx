import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Point } from "@/components/ui/point";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { team } from "@/data/home";

export const Team = () => (
  <Section id="about" labelledBy="team-title">
    <Headline id="team-title" text={team.headline} center className="max-w-225" />
    <div className="mt-12 flex justify-center md:mt-18">
      {team.photos.map((photo, i) => (
        // Phones show three of the five.
        <Reveal key={photo} order={i} className={`-mx-2 w-37 shrink md:w-62.5 ${i % 2 ? "hidden md:mt-11 md:block" : ""} ${i === 2 ? "mt-7 md:mt-0" : ""}`}>
          <Image src={photo} alt="" width={384} height={384} sizes="(max-width: 767px) 148px, 250px" className="aspect-square w-full rounded-full border-4 border-background object-cover md:border-6" />
        </Reveal>
      ))}
    </div>
    <ul className="mt-12 flex flex-col gap-7 md:mt-16 md:flex-row md:gap-14">
      {team.points.map((point, i) => <Point key={point.title} {...point} order={i} />)}
    </ul>
    <div className="mt-10 flex justify-center md:mt-14">
      <ButtonLink href={team.link.href} variant="secondary" className="w-full md:w-auto">{team.link.label}</ButtonLink>
    </div>
  </Section>
);
