"use client";

import { animated, useSpring } from "@react-spring/web";

const RISE = { tension: 210, friction: 26, clamp: true };
const TILE = 52;
const TILES = Array.from({ length: 20 }, (_, i) => i * TILE);
/** The brand's circuit as a border: a line that steps up to a dot, over a second one that ends in its own. */
const LINES = TILES.map((x) => `M${x} 8.500H${x + 14}L${x + 19} 3.500H${x + 32}M${x + 27} 8.500H${x + 44}`).join("");
const DOTS = TILES.map((x) => `M${x + 32} 3.500h.01M${x + 44} 8.500h.01`).join("");

/**
 * A thin circuit border that slides up along a button's lower edge while it is `lit`.
 * The button needs `relative isolate overflow-hidden`; `className` is the border's colour.
 */
export const ButtonHem = ({ lit, className }: { lit: boolean; className: string }) => {
  const { y } = useSpring({ y: lit ? 0 : 110, config: RISE });
  return (
    <animated.span aria-hidden="true" style={{ transform: y.to((v) => `translate3d(0, ${v}%, 0)`) }} className={`pointer-events-none absolute inset-x-0 bottom-0 -z-1 h-3 overflow-hidden ${className}`}>
      <svg viewBox="0 0 1040 12" fill="none" stroke="currentColor" strokeLinecap="round" focusable="false" className="absolute left-0 top-0 h-3 w-260 max-w-none">
        <path d={LINES} strokeWidth={1.2} />
        <path d={DOTS} strokeWidth={3.6} />
      </svg>
    </animated.span>
  );
};
