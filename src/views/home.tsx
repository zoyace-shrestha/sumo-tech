import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { Footer } from "@/components/site/footer";

import { Contact } from "./home-sections/contact";
import { Faq } from "./home-sections/faq";
import { Hero } from "./home-sections/hero";
import { Industries } from "./home-sections/industries";
import { Insights } from "./home-sections/insights";
import { INTRO_SCRIPT } from "./home-sections/intro-script";
import { Moves } from "./home-sections/moves";
import { Pledge } from "./home-sections/pledge";
import { Quote } from "./home-sections/quote";
import { Services } from "./home-sections/services";
import { Why } from "./home-sections/why";
import { Work } from "./home-sections/work";

/**
 * The home page. `robot` is the form crawlers get (obsidian/frontend/robot-form.md):
 * the same content at rest, without the opening film. Never read `headers()`
 * here: `/` must stay static.
 */
export const HomeView = ({ robot = false }: { robot?: boolean }) => (
  <RobotProvider robot={robot}>
    {robot ? (
      <RobotView />
    ) : (
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
    )}
    <main>
      <Hero />
      <Pledge />
      <Services />
      <Work />
      <Quote />
      <Industries />
      <Moves />
      <Why />
      <Insights />
      <Faq />
      <Contact />
    </main>
    <Footer />
  </RobotProvider>
);
