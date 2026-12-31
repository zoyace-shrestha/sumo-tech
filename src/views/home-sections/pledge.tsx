import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { promise } from "@/data/home";

export const Pledge = () => (
  <Section labelledBy="promise-title" className="pb-20 pt-20 md:pb-24 lg:pb-30 lg:pt-25">
    <Headline id="promise-title" text={promise.headline} center split />
    <Reveal tag="p" className="mx-auto mt-4 max-w-150 text-center text-lead">{promise.lead}</Reveal>
    <Reveal className="mt-12 flex flex-col gap-3 border-y border-line py-4 md:mt-18 md:min-h-22 md:flex-row md:items-center md:gap-[clamp(1.5rem,5vw,5.375rem)]">
      <p className="shrink-0 text-small">{promise.clientsLabel}</p>
      <ul className="flex flex-1 flex-wrap gap-x-6 gap-y-3 font-heading text-lead leading-snug text-soft md:justify-between md:gap-x-7">
        {promise.clients.map((client) => <li key={client}>{client}</li>)}
      </ul>
    </Reveal>
  </Section>
);
