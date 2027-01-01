"use client";

import { useRef } from "react";

import { useRobot } from "@/components/common/robot-view";
import { useLoopInView } from "@/hooks/animation/use-loop-in-view";
import { useHydrated } from "@/hooks/use-hydrated";
import { useMotionOff } from "@/hooks/use-motion-off";
import type { ClientLogoImage } from "@/data/home";
import { createFrameClock, damp, type FrameClock } from "@/lib/scene/per-frame";

import { ClientLogo } from "./client-logo";

/** Pixels per second. */
const SPEED = 55;
/** How quickly it comes to rest under the mouse, and gets going again. */
const BRAKE = 7;

const Logos = ({ logos, copy = false }: { logos: readonly ClientLogoImage[]; copy?: boolean }) => (
  <ul aria-hidden={copy || undefined} className="flex min-w-full shrink-0 items-center justify-around gap-12 pr-12 md:gap-20 md:pr-20">
    {logos.map((logo) => <li key={logo.name}><ClientLogo {...logo} /></li>)}
  </ul>
);

/** The clients' logos running past; they stop while the mouse or a finger is on them. */
export const ClientMarquee = ({ logos }: { logos: readonly ClientLogoImage[] }) => {
  const robot = useRobot();
  const motionOff = useMotionOff();
  // The served HTML does not know the visitor's motion setting.
  const hydrated = useHydrated();
  const still = robot || (hydrated && motionOff);
  const view = useRef<HTMLDivElement>(null);
  const belt = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const clock = useRef<FrameClock | null>(null);
  const run = useRef({ speed: SPEED, x: 0 });

  useLoopInView(
    view,
    (now) => {
      clock.current ??= createFrameClock();
      const { dt } = clock.current.tick(now);
      if (still || !belt.current) return;
      const speed = damp(run.current.speed, held.current ? 0 : SPEED, BRAKE, dt);
      // Two equal lists: after one list's width it looks the same as at the start.
      const x = (run.current.x + speed * dt) % (belt.current.scrollWidth / 2);
      run.current = { speed, x };
      if (speed > 0.5) belt.current.style.transform = `translate3d(${-x}px, 0, 0)`;
    },
    { framerate: 0 },
  );

  const hold = () => {
    held.current = true;
  };
  const release = () => {
    held.current = false;
  };

  if (still) {
    return (
      <ul className="flex flex-1 flex-wrap items-center gap-x-12 gap-y-4 md:justify-center">
        {logos.map((logo) => <li key={logo.name}><ClientLogo {...logo} /></li>)}
      </ul>
    );
  }
  return (
    <div ref={view} onPointerEnter={hold} onPointerLeave={release} onPointerCancel={release} className="mask-sides min-w-0 flex-1 overflow-clip">
      <div ref={belt} className="flex w-full">
        <Logos logos={logos} />
        <Logos logos={logos} copy />
      </div>
    </div>
  );
};
