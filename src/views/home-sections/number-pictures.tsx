"use client";

import { animated, type SpringValue } from "@react-spring/web";

import { Petals } from "@/components/site/brand-mark";

/** Every picture grows with `grow` from 0 to 1. */
interface PictureProps {
  grow: SpringValue<number>;
}

/** Item `i` of `n` grows in its own, overlapping part of `grow`. */
export const turn = (grow: SpringValue<number>, i: number, n: number) => {
  const from = (i / n) * 0.6;
  return grow.to([from, from + 0.4], [0, 1], "clamp");
};

/** A line through the years. */
export const YearsPicture = ({ grow, marks }: PictureProps & { marks: readonly string[] }) => (
  <div className="relative flex w-full justify-between">
    <animated.span style={{ scaleX: grow }} className="absolute inset-x-3 top-1.75 h-0.5 origin-left bg-action" />
    {marks.map((mark, i) => (
      <span key={mark} className="relative grid justify-items-center gap-2 text-xs text-muted">
        <animated.span style={{ scale: turn(grow, i, marks.length) }} className={`size-4 rounded-full ring-4 ring-background ${i === marks.length - 1 ? "bg-foreground" : "bg-action"}`} />
        {mark}
      </span>
    ))}
  </div>
);

/** The logo's eight petals: one for each client. */
export const ClientsPicture = ({ grow }: PictureProps) => (
  <svg viewBox="0 0 40 40" focusable="false" className="size-26"><Petals open={grow} /></svg>
);

/** One tile for each project. */
export const ProjectsPicture = ({ grow, count }: PictureProps & { count: number }) => (
  <div className="grid grid-cols-3 gap-2">
    {Array.from({ length: count }, (_, i) => (
      <animated.span key={i} style={{ scale: turn(grow, i, count) }} className={`h-7 w-11 rounded-md ${i % 4 === 0 ? "bg-foreground" : "bg-action"}`} />
    ))}
  </div>
);

const Medal = () => (
  <svg viewBox="0 0 60 84" fill="none" focusable="false" className="h-26 w-auto">
    <path d="M14 0h13l9 32H24z" className="fill-action" />
    <path d="M46 0H33l-9 32h12z" className="fill-action-hover" />
    <circle cx="30" cy="56" r="26" className="fill-brand-yellow" />
    <circle cx="30" cy="56" r="20" className="stroke-background" strokeWidth="2" />
    <path d="M30 43l3.800 8 8.700 1.100-6.400 6 1.700 8.700-7.800-4.300-7.800 4.300 1.700-8.700-6.400-6 8.700-1.100z" className="fill-background" />
  </svg>
);

/** One gold medal for each award. */
export const AwardsPicture = ({ grow, count }: PictureProps & { count: number }) => (
  <div className="flex gap-3">
    {Array.from({ length: count }, (_, i) => (
      <animated.span key={i} className="origin-top" style={{ transform: turn(grow, i, count).to((v) => `rotate(${(1 - v) * (i % 2 ? 40 : -40)}deg) scale(${v})`) }}>
        <Medal />
      </animated.span>
    ))}
  </div>
);
