"use client";

import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import type { WhyItem } from "@/data/home";
import { useGrowOnce } from "@/hooks/use-grow-once";

import { WhyPicture } from "./why-pictures";

/** One promise with a small picture that builds itself once. */
export const WhyCard = ({ kind, title, text, link, wide = false, order }: WhyItem & { order: number }) => {
  const { box, grow } = useGrowOnce(order % 2);
  return (
    <Reveal tag="li" order={order % 2} className={`flex flex-col gap-8 rounded-box-lg bg-background p-6 shadow-quote md:p-9 ${wide ? "lg:col-span-3 lg:flex-row lg:items-center lg:gap-12" : "lg:col-span-2"}`}>
      <div ref={box} aria-hidden="true" className={`flex min-h-32 items-center ${wide ? "lg:order-2 lg:flex-1" : ""}`}>
        <WhyPicture kind={kind} grow={grow} />
      </div>
      <div className={wide ? "lg:flex-1" : "mt-auto"}>
        <h3 className="text-balance font-heading text-card leading-tight tracking-tight text-foreground">{title}</h3>
        <p className="mt-2 text-pretty">{text}</p>
        <TextLink href={link.href} className="mt-3">{link.label}</TextLink>
      </div>
    </Reveal>
  );
};
