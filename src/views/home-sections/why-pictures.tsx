"use client";

import { animated, type SpringValue } from "@react-spring/web";
import Image from "next/image";

import { TEAM } from "@/data/team";

import { AwardsPicture, turn } from "./number-pictures";

export type WhyKind = "weekly" | "awards" | "people" | "handover";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HEIGHTS = ["h-8", "h-14", "h-20", "h-26", "h-32"];
const HANDED = ["Code", "Design files", "Notes"];

const Tick = ({ className }: { className: string }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" focusable="false" className={className}>
    <path d="M5 10.500l3.500 3.500L15 6.500" />
  </svg>
);

/** The week's work piles up; on Friday it is released. */
const Weekly = ({ grow }: { grow: SpringValue<number> }) => (
  <div className="flex w-full items-end gap-2.5 md:gap-4">
    {DAYS.map((day, i) => {
      const last = i === DAYS.length - 1;
      return (
        <div key={day} className="flex-1 text-center text-xs text-soft">
          <animated.div style={{ scaleY: turn(grow, i, DAYS.length) }} className={`grid origin-bottom place-items-center rounded-box-sm ${HEIGHTS[i]} ${last ? "bg-action text-on-action" : "bg-line-chip"}`}>
            {last && <Tick className="size-8" />}
          </animated.div>
          <span className="mt-2 block">{day}</span>
        </div>
      );
    })}
  </div>
);

const People = ({ grow }: { grow: SpringValue<number> }) => (
  <div className="flex pl-3">
    {TEAM.map(({ name, photo }, i) => (
      <animated.div key={name} style={{ scale: turn(grow, i, TEAM.length) }} className="-ml-3">
        <Image src={photo} alt="" width={900} height={900} sizes="96px" className="size-22 rounded-full border-4 border-background object-cover md:size-24" />
      </animated.div>
    ))}
  </div>
);

const Handover = ({ grow }: { grow: SpringValue<number> }) => (
  <ul className="grid w-full gap-2.5">
    {HANDED.map((item, i) => (
      <li key={item} className="flex items-center justify-between rounded-box-sm bg-surface-haze px-4 py-2.5 font-medium text-foreground">
        {item}
        <animated.span style={{ scale: turn(grow, i, HANDED.length) }} className="grid size-6 place-items-center rounded-full bg-action text-on-action"><Tick className="size-4" /></animated.span>
      </li>
    ))}
  </ul>
);

export const WhyPicture = ({ kind, grow }: { kind: WhyKind; grow: SpringValue<number> }) => {
  if (kind === "weekly") return <Weekly grow={grow} />;
  if (kind === "awards") return <AwardsPicture grow={grow} count={2} />;
  if (kind === "people") return <People grow={grow} />;
  return <Handover grow={grow} />;
};
