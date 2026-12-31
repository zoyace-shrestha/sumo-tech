"use client";

import { useState, type ReactNode } from "react";

import type { PointText } from "@/components/ui/point";
import { Reveal } from "@/components/ui/reveal";

export interface ServicePickerProps {
  items: readonly PointText[];
  /** One decorative drawing per item. */
  drawings: readonly ReactNode[];
  /** Under the list. */
  children?: ReactNode;
}

const QUICK = "transition-colors duration-[var(--duration-fast)] ease-entrance";

export const ServicePicker = ({ items, drawings, children }: ServicePickerProps) => {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-8 flex flex-col gap-12 md:mt-16 lg:flex-row lg:justify-between lg:gap-20">
      <div className="lg:w-[46%]">
        <ul>
        {items.map(({ title, text }, i) => (
          <Reveal key={title} tag="li" order={i} onPointerEnter={() => setActive(i)} className={`border-l-2 py-5 pl-6.5 ${QUICK} ${i === active ? "border-action" : "border-line"}`}>
            <h3>
              <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} className={`text-left text-item font-medium leading-snug ${QUICK} ${i === active ? "text-accent" : "text-foreground"}`}>
                {title}
              </button>
            </h3>
            <p className="mt-1">{text}</p>
          </Reveal>
        ))}
        </ul>
        {children}
      </div>
      <Reveal aria-hidden="true" className="grid h-82 place-items-center rounded-box-lg bg-(image:--ground-art) md:h-120 lg:h-135 lg:w-140 lg:shrink lg:self-center lg:rounded-box-xl">
        {drawings.map((drawing, i) => (
          <div key={items[i].title} className={`col-start-1 row-start-1 size-72 transition-opacity duration-[var(--duration-normal)] ease-entrance md:size-96 lg:size-107 ${i === active ? "opacity-100" : "opacity-0"}`}>
            {drawing}
          </div>
        ))}
      </Reveal>
    </div>
  );
};
