"use client";

import { useSpringValue } from "@react-spring/web";
import { useEffect, useRef } from "react";

import { useDynamicInView } from "@/hooks/animation/use-dynamic-in-view";

const GROW = { tension: 34, friction: 16, clamp: true };

/** A spring that runs 0 → 1 the first time its box is seen. It rests at 1, so the served page is complete. */
export const useGrowOnce = (order = 0) => {
  const grow = useSpringValue(1);
  const played = useRef(false);
  const [box, inView] = useDynamicInView({ threshold: 0.3 });

  useEffect(() => {
    if (!inView || played.current) return;
    played.current = true;
    void grow.start({ from: 0, to: 1, config: GROW, delay: order * 120 });
  }, [inView, grow, order]);

  return { box, grow };
};
