"use client";

import { useEffect, useRef } from "react";

import { useLoopInView } from "@/hooks/animation/use-loop-in-view";
import { useMotionOff } from "@/hooks/use-motion-off";
import { createFrameClock, type FrameClock } from "@/lib/scene/per-frame";

import { DotFlight, drawShape } from "./dot-flight";
import { DOT_BOX } from "./dot-shapes";

const FIRST = drawShape(0);

/** The drawing of the picked service, all in dots. When the pick changes, they flow into the next drawing. */
export const ServiceDots = ({ active }: { active: number }) => {
  const still = useMotionOff();
  const box = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const flight = useRef<DotFlight | null>(null);
  const clock = useRef<FrameClock | null>(null);
  const shown = useRef(0);

  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    if (still) {
      flight.current = new DotFlight(active);
      path.current?.setAttribute("d", drawShape(active));
      return;
    }
    flight.current ??= new DotFlight(0);
    flight.current.aim(active);
  }, [active, still]);

  useLoopInView(
    box,
    (now) => {
      clock.current ??= createFrameClock();
      const { dt } = clock.current.tick(now);
      if (flight.current?.moving) path.current?.setAttribute("d", flight.current.step(dt));
    },
    { framerate: 0 },
  );

  return (
    <svg ref={box} viewBox={DOT_BOX} fill="none" focusable="false" className="size-full overflow-visible text-drawing">
      <path ref={path} d={FIRST} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};
