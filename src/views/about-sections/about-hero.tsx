import { Header } from "@/components/site/header";
import { Accent } from "@/components/ui/headline";
import { aboutHero } from "@/data/about";

import { HeroPicture } from "../home-sections/hero-picture";

/** The page's top, at rest: the same crystal still as the home page, no film. */
export const AboutHero = () => (
  <div id="top" className="relative isolate has-[[data-menu-open]]:z-30 min-h-(--page-top-height) overflow-clip bg-(image:--ground-sky)">
    <HeroPicture />
    <Header current="/about" />
    <section aria-label="Introduction" className="relative px-gutter pt-10 md:pt-[clamp(2.5rem,6vw,5.5rem)]">
      <h1 className="max-w-[13.5em] text-pretty font-heading text-display leading-[1.18] tracking-tight text-foreground">
        {aboutHero.headline.start} <Accent>{aboutHero.headline.accent}</Accent>
      </h1>
      <p className="mt-4 max-w-190 text-pretty text-lead text-soft md:mt-5">{aboutHero.lead}</p>
    </section>
  </div>
);
