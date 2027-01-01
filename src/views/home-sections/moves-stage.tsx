"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";

import { useRobot } from "@/components/common/robot-view";
import type { Move } from "@/data/home";
import { useDynamicInView } from "@/hooks/animation/use-dynamic-in-view";
import { useHydrated } from "@/hooks/use-hydrated";
import { useMotionOff } from "@/hooks/use-motion-off";

import { Film, usePlayWhile, type FilmSource } from "./film";
import { MoveText } from "./move-text";
import { MovesConnector } from "./moves-connector";
import { MovesSteps } from "./moves-steps";

const FILM: readonly FilmSource[] = [
  { src: "/assets/moves/moves-phone.mp4", media: "(max-width: 767px)" },
  { src: "/assets/moves/moves-desktop-large.mp4", media: "(min-width: 768px) and (min-resolution: 1.5dppx)" },
  { src: "/assets/moves/moves-desktop.mp4" },
];
/** The film lights eight petals for four seconds each; every move owns two. */
const PETALS = 8;
const PETAL_SECONDS = 4;
/** The next petal starts to glow a little before its turn. */
const GLOW_LEAD = 1.5;
/** The petal each step button jumps to. */
const STEP_PETAL = [0, 3, 4, 6];

export interface MovesStageProps {
  title: ReactNode;
  items: readonly Move[];
}

export const MovesStage = ({ title, items }: MovesStageProps) => {
  const robot = useRobot();
  const motionOff = useMotionOff();
  const hydrated = useHydrated();
  const film = useRef<HTMLVideoElement>(null);
  const [petal, setPetal] = useState(0);
  // `null`: follow the visitor's motion setting until they press the button.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [box, inView] = useDynamicInView();
  const playing = choice ?? (hydrated && !motionOff);
  usePlayWhile(film, inView && playing);

  if (robot) {
    return (
      <div className="py-24">
        {title}
        <ol className="mt-14 grid gap-12 md:grid-cols-2">
          {items.map((item) => <li key={item.tag}><MoveText {...item} /></li>)}
        </ol>
      </div>
    );
  }

  const step = petal >> 1;
  const jump = (index: number) => {
    if (film.current) film.current.currentTime = STEP_PETAL[index] * PETAL_SECONDS;
    setPetal(STEP_PETAL[index]);
  };
  const follow = (time: number) =>
    setPetal(Math.floor((time + GLOW_LEAD) / PETAL_SECONDS) % PETALS);

  return (
    <div ref={box} style={{ "--petal": `var(--petal-${petal + 1})` } as CSSProperties} className="relative h-265 md:h-(--moves-height)">
      <div className="absolute left-13.5 top-73.5 size-163 md:left-[calc(46%-2.25rem)] md:top-1/2 md:size-228 md:-translate-y-1/2 lg:left-[calc(50%+6.5rem)] lg:size-288">
        <Film
          ref={film}
          sources={FILM}
          loop
          preload="none"
          poster="/assets/moves/moves.webp"
          onTimeUpdate={(event) => follow(event.currentTarget.currentTime)}
          className="mask-disc size-full object-cover"
        />
      </div>
      <MovesConnector />
      <div className="absolute left-0 top-20 z-10 md:top-[14.4%]">{title}</div>
      <ol className="absolute left-0 top-48 z-10 grid w-full md:top-[42.8%] md:w-2/5 md:max-w-117.5">
        {items.map((item, i) => (
          <li key={item.tag} className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-[var(--duration-normal)] ease-entrance ${i === step ? "visible opacity-100" : "invisible opacity-0"}`}>
            <MoveText {...item} />
          </li>
        ))}
      </ol>
      <MovesSteps names={items.map(({ tag }) => tag)} active={step} playing={playing} onStep={jump} onToggle={() => setChoice(!playing)} />
    </div>
  );
};
