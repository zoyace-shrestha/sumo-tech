import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { fit } from "@/data/about";

/** The closing invitation: one card with the crystal fading in from the right. */
export const Fit = () => (
  <Section labelledBy="fit-title" className="pb-20 md:pb-24 lg:pb-30">
    <Reveal className="relative isolate overflow-clip rounded-box-lg bg-(image:--ground-invite) px-6 pb-62 pt-11 md:py-18 md:pl-18 lg:rounded-box-xl lg:py-22">
      <Image src="/assets/hero/hero-desktop.webp" alt="" width={1920} height={1360} sizes="(max-width: 767px) 120vw, 760px" className="mask-invite absolute -right-[10%] bottom-0 -z-1 h-64 w-[120%] max-w-none object-cover object-[50%_92%] mix-blend-multiply md:h-full md:w-2/3" />
      <div className="md:max-w-116">
        <Headline id="fit-title" text={fit.headline} />
        <p className="mt-4 text-pretty text-lead">{fit.lead}</p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <ButtonLink href={fit.primary.href}>{fit.primary.label}</ButtonLink>
          <ButtonLink href={fit.secondary.href} variant="secondary">{fit.secondary.label}</ButtonLink>
        </div>
      </div>
    </Reveal>
  </Section>
);
