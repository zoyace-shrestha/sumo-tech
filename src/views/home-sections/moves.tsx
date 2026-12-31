import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { moves } from "@/data/home";

import { MovesStage } from "./moves-stage";

export const Moves = () => (
  <Section id="moves" labelledBy="moves-title" night className="overflow-clip">
    <MovesStage items={moves.items} title={<Headline id="moves-title" text={moves.headline} />} />
  </Section>
);
