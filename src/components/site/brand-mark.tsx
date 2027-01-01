"use client";

import { animated, type SpringValue } from "@react-spring/web";

import { LOGO_PETALS } from "./logo-paths";

const FILLS = [
  "fill-brand-orange", "fill-brand-crimson", "fill-brand-pink", "fill-brand-violet",
  "fill-brand-blue", "fill-brand-sky", "fill-brand-lime", "fill-brand-yellow",
] as const;
const LAG = 0.09;
const SPAN = 1 - LAG * (LOGO_PETALS.length - 1);

/** How far petal `i` is when the whole flower is at `v`: each opens a little after the last. */
const petalAt = (v: number, i: number) => Math.min(1, Math.max(0, (v - i * LAG) / SPAN));

export interface PetalsProps {
  /** 0 closed, 1 open. */
  open: SpringValue<number>;
  /** One colour for all of them; the brand's eight when left out. */
  className?: string;
  /** Closes as `open` grows. */
  reverse?: boolean;
}

/** The eight petals of the mark, opening one after another. Draw inside a 40 × 40 viewBox. */
export const Petals = ({ open, className, reverse = false }: PetalsProps) =>
  LOGO_PETALS.map((d, i) => (
    <animated.path
      key={d}
      d={d}
      className={`origin-[20px_20px] ${className ?? FILLS[i]}`}
      style={{
        transform: open.to((v) => {
          const t = reverse ? 1 - petalAt(v, i) : petalAt(v, i);
          return `rotate(${(1 - t) * (reverse ? 90 : -90)}deg) scale(${t})`;
        }),
      }}
    />
  ));
