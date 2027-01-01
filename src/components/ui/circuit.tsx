"use client";

import { animated, type SpringValue } from "@react-spring/web";

import { CIRCUIT_BOX, CIRCUIT_LINES } from "./circuit-lines";

export interface CircuitProps {
  /** 0 hidden, 1 drawn: the lines grow out of their dots. */
  drawn: SpringValue<number>;
  className?: string;
}

/** The brand guideline's circuit pattern, in the current text colour. Decoration only. */
export const Circuit = ({ drawn, className = "" }: CircuitProps) => (
  <svg viewBox={CIRCUIT_BOX} preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true" className={`mask-circuit ${className}`}>
    <animated.g stroke="currentColor" strokeWidth={2} strokeDasharray="1 1" style={{ strokeDashoffset: drawn.to((v) => 1 - v) }}>
      {CIRCUIT_LINES.map((points) => <polyline key={points} points={points} pathLength={1} />)}
    </animated.g>
    <animated.g fill="currentColor" style={{ opacity: drawn.to([0, 0.25], [0, 1], "clamp") }}>
      {CIRCUIT_LINES.map((points) => {
        const [x, y] = points.split(" ")[0].split(",");
        return <circle key={points} cx={x} cy={y} r={7.5} />;
      })}
    </animated.g>
  </svg>
);
