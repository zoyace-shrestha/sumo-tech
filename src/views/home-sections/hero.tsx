import { Header } from "@/components/site/header";
import { ButtonLink } from "@/components/ui/button-link";
import { hero } from "@/data/home";

import { HeroTitle, Rise } from "./hero-copy";
import { HeroFilm } from "./hero-film";
import { HeroPicture } from "./hero-picture";

export const Hero = () => (
  <div id="top" className="relative isolate has-[[data-menu-open]]:z-30 min-h-(--hero-height) overflow-clip bg-(image:--ground-sky)">
    <HeroPicture />
    <HeroFilm />
    <Rise from={-36} className="relative z-20"><Header /></Rise>
    <section aria-label="Introduction" className="relative px-5 pt-7 text-center md:px-6 md:pt-[clamp(1.25rem,3.2vw,3.5rem)]">
      <HeroTitle text={hero.headline} />
      <Rise delay={620}>
        <p className="mx-auto mt-4 max-w-190 text-pretty text-lead text-soft md:mt-5">{hero.lead}</p>
      </Rise>
      <Rise delay={780}>
        <div className="mt-6 flex flex-col justify-center gap-3 md:mt-7 md:flex-row">
          <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
          <ButtonLink href={hero.secondary.href} variant="secondary">{hero.secondary.label}</ButtonLink>
        </div>
      </Rise>
    </section>
  </div>
);
