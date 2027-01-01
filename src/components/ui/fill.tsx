"use client";

import { animated, useSpring, type SpringValue } from "@react-spring/web";

import { useLit } from "@/hooks/use-lit";

const BELOW = 76;
const SWEEP = { tension: 150, friction: 24, clamp: true };

/**
 * A round of colour that rises through an element and leaves over the top.
 * Spread `bind` on the element (`relative isolate overflow-hidden`), put
 * `<Fill>` first inside it, and colour the words with `data-lit:`.
 */
export const useFill = () => {
  const [{ y }, api] = useSpring(() => ({ y: BELOW, config: SWEEP }), []);
  const { bind } = useLit({
    onLit: () => api.start({ from: { y: BELOW }, to: { y: 0 } }),
    onRest: () => api.start({ to: { y: -BELOW } }),
  });
  return { y, bind };
};

export interface FillProps {
  y: SpringValue<number>;
  /** The colour that rises: a `bg-*` class. */
  className: string;
}

export const Fill = ({ y, className }: FillProps) => (
  <animated.span
    aria-hidden="true"
    style={{ transform: y.to((v) => `translate3d(0, ${v}%, 0)`) }}
    className={`pointer-events-none absolute -left-1/4 -top-1/2 -z-1 h-[200%] w-[150%] rounded-[50%] ${className}`}
  />
);
