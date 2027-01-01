"use client";

import { animated, useSpring } from "@react-spring/web";
import { useLayoutEffect, useRef, type ReactNode } from "react";

const GLIDE = { tension: 150, friction: 22 };
const GO = { tension: 320, friction: 30, clamp: true };

export interface WorkSlotProps {
  /** Goes up by one each time the cards are dealt again. */
  round: number;
  /** On its way out. */
  leaving: boolean;
  className: string;
  children: ReactNode;
}

/** A card's place in the grid. A card that stays glides from its old place to its new one. */
export const WorkSlot = ({ round, leaving, className, children }: WorkSlotProps) => {
  const slot = useRef<HTMLLIElement>(null);
  const last = useRef({ round, x: 0, y: 0 });
  const [style, api] = useSpring(() => ({ x: 0, y: 0, scale: 1, opacity: 1 }), []);

  useLayoutEffect(() => {
    const { current: el } = slot;
    if (!el) return;
    const [x, y] = [el.offsetLeft, el.offsetTop];
    const before = last.current;
    if (round !== before.round && (x !== before.x || y !== before.y)) {
      api.start({ from: { x: before.x - x, y: before.y - y }, to: { x: 0, y: 0 }, config: GLIDE });
    }
    last.current = { round, x, y };
  });

  useLayoutEffect(() => {
    api.start({ scale: leaving ? 0.92 : 1, opacity: leaving ? 0 : 1, config: GO });
  }, [leaving, api]);

  return (
    <animated.li ref={slot} style={style} className={className}>{children}</animated.li>
  );
};
