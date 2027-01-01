"use client";

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { ProjectCard } from "@/data/projects";
import { useMotionOff } from "@/hooks/use-motion-off";

import { WorkCard } from "./work-card";
import { WorkSlot } from "./work-slot";

/** How long the cards that go may take before the others move up. */
const LEAVE = 190;
const SETTLE = { tension: 170, friction: 26, clamp: true };

const names = (projects: readonly ProjectCard[]) => projects.map(({ slug }) => slug).join();

/**
 * The staggered cards. The right column hangs lower; a last card on its own
 * fills the row. After a new filter the cards that go fade first, then those
 * that stay glide to their new place and the new ones rise in.
 */
export const WorkCards = ({ projects }: { projects: readonly ProjectCard[] }) => {
  const motionOff = useMotionOff();
  const [{ shown, round }, deal] = useState({ shown: projects, round: 0 });
  const list = useRef<HTMLUListElement>(null);
  const tall = useRef({ round: 0, height: 0 });
  const [{ height }, api] = useSpring(() => ({ height: 0 }), []);
  const [moving, setMoving] = useState(false);

  const wanted = names(projects);
  const changing = wanted !== names(shown);
  useEffect(() => {
    if (!changing) return;
    const timer = setTimeout(() => {
      tall.current.height = list.current?.offsetHeight ?? 0;
      api.set({ height: tall.current.height });
      setMoving(true);
      deal((now) => ({ shown: projects, round: now.round + 1 }));
    }, motionOff ? 0 : LEAVE);
    return () => clearTimeout(timer);
    // `wanted` stands for `projects`, which is a new array on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changing, wanted, motionOff, api]);

  // The page below follows the new height instead of jumping.
  useLayoutEffect(() => {
    if (round === tall.current.round || !list.current) return;
    tall.current.round = round;
    api.start({
      from: { height: tall.current.height },
      to: { height: list.current.offsetHeight },
      config: SETTLE,
      onRest: ({ finished }) => {
        if (finished) setMoving(false);
      },
    });
  }, [round, api]);

  const last = shown.length - 1;
  const place = (i: number) => {
    if (i % 2) return i === last ? "md:mt-22" : "md:mt-22 md:-mb-22";
    if (i !== last) return "";
    return i > 0 ? "md:col-span-2 md:mt-22" : "md:col-span-2";
  };
  return (
    <>
      <p role="status" className="sr-only">{`${projects.length} projects shown`}</p>
      <animated.div style={{ height: moving ? height : "auto" }}>
        <ul ref={list} className="relative grid items-start gap-6 md:grid-cols-2 md:gap-10">
          {shown.map((project, i) => {
            const wide = i % 2 === 0 && i === last;
            return (
              // A card that changes shape is dealt as a new one.
              <WorkSlot key={`${project.slug}-${wide}`} round={round} leaving={changing && !projects.some(({ slug }) => slug === project.slug)} className={place(i)}>
                <Reveal order={i % 2}>
                  <WorkCard {...project} number={i + 1} wide={wide} />
                </Reveal>
              </WorkSlot>
            );
          })}
        </ul>
      </animated.div>
    </>
  );
};
