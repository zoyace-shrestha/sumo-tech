"use client";

// 📖 Docs: obsidian/frontend/hooks.md

import { useSpringValue } from "@react-spring/web";
import type { PointerEvent } from "react";

import { useMotionOff } from "./use-motion-off";

const FOLLOW = { tension: 220, friction: 24 };
const BOUNCE = { tension: 170, friction: 9 };

/**
 * An element that leans towards the mouse and springs back when it leaves.
 * `outer` goes on the element, `inner` on its words, which travel a little further.
 * Mouse only: a finger has nothing to follow.
 */
export const useMagnet = (strength = 24) => {
  const still = useMotionOff();
  const x = useSpringValue(0);
  const y = useSpringValue(0);

  const move = (toX: number, toY: number, config: typeof FOLLOW) => {
    void x.start(toX, { config });
    void y.start(toY, { config });
  };
  const bind = {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (still || event.pointerType !== "mouse") return;
      const box = event.currentTarget.getBoundingClientRect();
      move(
        ((event.clientX - box.left) / box.width - 0.5) * strength,
        ((event.clientY - box.top) / box.height - 0.5) * strength,
        FOLLOW,
      );
    },
    onPointerLeave: () => move(0, 0, BOUNCE),
  };
  return {
    outer: { x, y },
    inner: { x: x.to((v) => v / 2), y: y.to((v) => v / 2) },
    bind,
  };
};
