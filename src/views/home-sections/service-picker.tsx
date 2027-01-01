"use client";

import { useRef, useState, type ReactNode } from "react";

import { useRobot } from "@/components/common/robot-view";
import type { PointText } from "@/components/ui/point";
import { Reveal } from "@/components/ui/reveal";
import { useProgressTrigger } from "@/hooks/animation/use-progress-trigger";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

import { ServiceDots } from "./service-dots";

export interface ServicePickerProps {
  title: ReactNode;
  items: readonly PointText[];
  /** Under the list. */
  children?: ReactNode;
}

const QUICK = "transition-colors duration-[var(--duration-fast)] ease-entrance";
/** The `pinned:` variant in globals.css: a wide window that is tall enough to hold the section. */
const PINNED = "(min-width: 64rem) and (min-height: 44rem)";
const isPinned = () => window.matchMedia(PINNED).matches;

/**
 * Scrolling picks the service. On a wide screen the section stands still for
 * a while and each stretch of scrolling is one service; on a phone the
 * drawing stays on top and the service in the middle of the screen is picked.
 */
export const ServicePicker = ({ title, items, children }: ServicePickerProps) => {
  const robot = useRobot();
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const lenis = useScroll((state) => state.lenis);

  const pick = (progress: number) => setActive(Math.min(items.length - 1, Math.floor(progress * items.length)));
  useProgressTrigger({
    elementRef: track,
    start: "top top",
    end: "bottom bottom",
    onChange: ({ progress }) => {
      if (isPinned()) pick(progress);
    },
  });
  useProgressTrigger({
    elementRef: list,
    start: "top center",
    end: "bottom center",
    onChange: ({ progress }) => {
      if (!isPinned()) pick(progress);
    },
  });

  /** Picking by hand scrolls to that service's stretch, so the next scroll goes on from there. */
  const goTo = (index: number) => {
    const pinned = isPinned();
    const box = (pinned ? track : list).current?.getBoundingClientRect();
    if (!box) return;
    const share = (index + 0.5) / items.length;
    const top = window.scrollY + box.top + (pinned ? (box.height - window.innerHeight) * share : box.height * share - window.innerHeight / 2);
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top });
  };

  return (
    <div ref={track} className={robot ? "py-20" : "py-20 md:py-24 pinned:h-(--services-height) pinned:py-0"}>
      <div className={robot ? "" : "pinned:sticky pinned:top-0 pinned:flex pinned:h-svh pinned:flex-col pinned:justify-center"}>
        {title}
        <div className="mt-4 flex flex-col lg:mt-14 lg:flex-row lg:justify-between lg:gap-20">
          <div className={`bg-background py-4 lg:order-last lg:w-140 lg:shrink lg:self-start lg:py-0 ${robot ? "" : "sticky top-0 z-10 lg:top-8 pinned:static pinned:self-center"}`}>
            <Reveal aria-hidden="true" className="mx-auto size-60 md:size-88 lg:size-135">
              <ServiceDots active={active} />
            </Reveal>
          </div>
          <div className="lg:w-[46%]">
            <ul ref={list}>
              {items.map(({ title: name, text }, i) => (
                <Reveal key={name} tag="li" order={i} className={`border-l-2 py-7 pl-6.5 lg:py-5 ${QUICK} ${i === active ? "border-action" : "border-line"}`}>
                  <h3>
                    <button type="button" onClick={() => goTo(i)} aria-pressed={i === active} className={`text-left text-item font-medium leading-snug ${QUICK} ${i === active ? "text-accent" : "text-foreground"}`}>
                      {name}
                    </button>
                  </h3>
                  <p className="mt-1">{text}</p>
                </Reveal>
              ))}
            </ul>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
