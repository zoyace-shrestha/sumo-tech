"use client";

import { useRef } from "react";

import { useRobot } from "@/components/common/robot-view";
import { nepal } from "@/data/home";
import { useLoopInView } from "@/hooks/animation/use-loop-in-view";
import { useHydrated } from "@/hooks/use-hydrated";
import { useMotionOff } from "@/hooks/use-motion-off";
import { createFrameClock, damp, type FrameClock } from "@/lib/scene/per-frame";

import { TwoCities } from "./two-cities";

/** One day on the clock takes this many seconds. */
const DAY = 18;
/** The scale starts at 18:00 in New York; Kathmandu is 10 h 45 min ahead in winter. */
const NEW_YORK = 18 * 60;
const KATHMANDU = NEW_YORK + 10 * 60 + 45;
const ASLEEP = 0.3;

const clockAt = (start: number, day: number) => {
  const minutes = (start + Math.floor((day * 1440) / 5) * 5) % 1440;
  return [Math.floor(minutes / 60), minutes % 60].map((n) => String(n).padStart(2, "0")).join(":");
};

const works = (row: { left: string; width: string }, day: number) => {
  const from = parseFloat(row.left) / 100;
  return day >= from && day <= from + parseFloat(row.width) / 100;
};

/**
 * A day that hands over: the sun goes from Kathmandu to New York, each city
 * wakes for its office hours, and a line runs through both working days.
 */
export const WorkingDay = () => {
  const { summary, rows, marks } = nepal.clock;
  const motionOff = useMotionOff();
  const robot = useRobot();
  const moving = useHydrated() && !motionOff && !robot;
  const box = useRef<HTMLDivElement>(null);
  const sun = useRef<SVGGElement>(null);
  const kathmandu = useRef<SVGGElement>(null);
  const newYork = useRef<SVGGElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const times = useRef<HTMLDivElement>(null);
  const clock = useRef<FrameClock | null>(null);
  const now = useRef({ day: 0.12, awake: [ASLEEP, ASLEEP] });

  useLoopInView(
    box,
    (time) => {
      clock.current ??= createFrameClock();
      const { dt } = clock.current.tick(time);
      if (!moving) return;
      const day = (now.current.day + dt / DAY) % 1;
      const awake = now.current.awake.map((was, i) => damp(was, works(rows[i], day) ? 1 : ASLEEP, 4, dt));
      now.current = { day, awake };
      // It rises behind the Himalaya and is gone at both ends of the scale.
      const y = 62 + 150 * Math.pow(Math.abs(day - 0.52) / 0.52, 4);
      sun.current?.setAttribute("transform", `translate(${(20 + day * 560).toFixed(1)} ${y.toFixed(1)}) rotate(${(day * 360).toFixed(1)})`);
      kathmandu.current?.setAttribute("opacity", awake[0].toFixed(3));
      newYork.current?.setAttribute("opacity", awake[1].toFixed(3));
      if (line.current) line.current.style.transform = `translate3d(${day * 100}%, 0, 0)`;
      [KATHMANDU, NEW_YORK].forEach((start, i) => {
        const label = times.current?.querySelectorAll("[data-time]")[i];
        const text = clockAt(start, day);
        if (label && label.textContent !== text) label.textContent = text;
      });
    },
    { framerate: 0 },
  );

  return (
    <div ref={box} role="img" aria-label={summary} className="my-6 text-foreground">
      <TwoCities sun={sun} kathmandu={kathmandu} newYork={newYork} />
      <div ref={times} className="relative mt-6 grid gap-5">
        {rows.map(({ city, hours, left, width, ours }) => (
          <div key={city} className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
            <span className="relative z-1 flex shrink-0 gap-2 self-start whitespace-nowrap bg-surface-clock pr-2 text-small font-medium md:w-23 md:flex-col md:gap-0 md:self-center md:pr-0">
              {city}
              {moving && <span data-time="" className="font-normal tabular-nums text-muted" />}
            </span>
            <span className="relative h-12 rounded-box-sm bg-surface-track md:h-14 md:flex-1">
              <span style={{ left, width }} className={`absolute inset-y-0 grid place-items-center whitespace-nowrap rounded-box-sm text-small font-medium text-on-action ${ours ? "bg-action" : "bg-night"}`}>
                {hours}
              </span>
            </span>
          </div>
        ))}
        {moving && (
          <span className="pointer-events-none absolute inset-y-0 left-0 right-0 overflow-clip md:left-27">
            <span ref={line} className="block h-full w-full border-l-2 border-brand-crimson" />
          </span>
        )}
      </div>
      <div className="mt-2.5 flex justify-between text-xs text-muted md:ml-27">
        {marks.map((mark, i) => <span key={`${mark}-${i}`}>{mark}</span>)}
      </div>
    </div>
  );
};
