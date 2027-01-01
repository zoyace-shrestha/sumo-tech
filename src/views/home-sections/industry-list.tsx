"use client";

import { animated, useSprings } from "@react-spring/web";
import Image from "next/image";
import { useState } from "react";

import { ArrowRight } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";
import type { Industry } from "@/data/home";
import { useMotionOff } from "@/hooks/use-motion-off";

const SWAP = { tension: 200, friction: 28 };
const picture = (slug: string) => `/assets/work/${slug}.webp`;

/** The industries as large links. On wide screens one picture beside them follows the mouse or the keyboard. */
export const IndustryList = ({ items }: { items: readonly Industry[] }) => {
  const [picked, setPicked] = useState(0);
  const motionOff = useMotionOff();
  const springs = useSprings(
    items.length,
    items.map((_, i) => ({ shown: i === picked ? 1 : 0, config: SWAP, immediate: motionOff })),
  );
  return (
    <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <ul className="border-t border-line">
        {items.map(({ title, text, slug }, i) => (
          <li key={slug} className="border-b border-line">
            <SiteLink href={`/work/${slug}`} onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)} className="group/row flex items-center gap-4 py-5 md:gap-6 md:py-6">
              <Image src={picture(slug)} alt="" width={320} height={232} sizes="96px" className="h-18 w-24 shrink-0 rounded-box-sm object-cover lg:hidden" />
              <span className="flex-1">
                <span className={`block font-heading text-card leading-tight tracking-tight transition-colors duration-[var(--duration-fast)] ease-entrance group-hover/row:text-accent ${i === picked ? "text-foreground lg:text-accent" : "text-foreground"}`}>{title}</span>
                <span className="mt-1 block text-pretty">{text}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-accent transition-transform duration-[var(--duration-fast)] ease-entrance group-hover/row:translate-x-0.75" />
            </SiteLink>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="relative hidden aspect-7/5 self-center overflow-clip rounded-box-lg bg-surface-mist lg:block">
        {springs.map(({ shown }, i) => (
          <animated.div key={items[i].slug} style={{ opacity: shown, scale: shown.to([0, 1], [1.05, 1]) }} className="absolute inset-0">
            <Image src={picture(items[i].slug)} alt="" fill sizes="(max-width: 1023px) 1px, 640px" className="object-cover" />
          </animated.div>
        ))}
      </div>
    </div>
  );
};
