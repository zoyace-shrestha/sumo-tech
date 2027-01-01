import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { promise } from "@/data/home";

import { ClientMarquee } from "./client-marquee";

export const Pledge = () => (
  <Section labelledBy="promise-title" className="pb-20 pt-20 md:pb-24 lg:pb-30 lg:pt-25">
    <Headline id="promise-title" text={promise.headline} center split />
    <Reveal tag="p" className="mx-auto mt-4 max-w-150 text-center text-lead">{promise.lead}</Reveal>
    <Reveal className="mt-12 flex flex-col gap-3 border-y border-line py-4 md:mt-18 md:min-h-22 md:flex-row md:items-center md:gap-8">
      <p className="shrink-0 text-small">{promise.clientsLabel}</p>
      <ClientMarquee logos={promise.clients} />
    </Reveal>
  </Section>
);
