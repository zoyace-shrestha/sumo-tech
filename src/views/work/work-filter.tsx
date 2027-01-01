"use client";

import { animated, useSpring } from "@react-spring/web";
import { useLayoutEffect, useRef, useState } from "react";

import type { ProjectCard } from "@/data/projects";
import { useHydrated } from "@/hooks/use-hydrated";

/** Which projects are shown, by the client's industry. */
export const useWorkFilter = (projects: readonly ProjectCard[], all: string) => {
  const [filter, setFilter] = useState(all);
  const filters = [all, ...new Set(projects.map(({ industry }) => industry))];
  const shown = projects.filter(({ industry }) => filter === all || industry === filter);
  return { filter, setFilter, filters, shown };
};

export interface WorkFilterProps {
  filters: readonly string[];
  filter: string;
  onPick: (name: string) => void;
}

const TAB =
  "min-h-11 shrink-0 border-b-2 text-small -outline-offset-3 transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground in-data-night:hover:text-on-action";
const PICKED = "text-foreground in-data-night:text-on-action";
const LINE = "border-foreground in-data-night:border-on-action";
const SLIDE = { tension: 260, friction: 26 };

/** The filter's tabs. One line under them slides and stretches to the picked one. */
export const WorkFilter = ({ filters, filter, onPick }: WorkFilterProps) => {
  const row = useRef<HTMLDivElement>(null);
  const settled = useRef(false);
  // Until the scripts run, the picked tab carries its own line.
  const hydrated = useHydrated();
  const [{ left, width }, api] = useSpring(() => ({ left: 0, width: 0, config: SLIDE }), []);

  useLayoutEffect(() => {
    const box = row.current;
    const tab = box?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!box || !tab) return;
    const follow = (immediate: boolean) => api.start({ left: tab.offsetLeft, width: tab.offsetWidth, immediate });
    follow(!settled.current);
    if (settled.current) box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    settled.current = true;
    // The font arriving or the window turning changes the tabs' widths.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) follow(true);
      first = false;
    });
    observer.observe(tab);
    return () => observer.disconnect();
  }, [filter, api]);

  return (
    <div ref={row} role="group" aria-label="Show work from" className="relative flex max-w-full gap-6 overflow-x-auto border-b border-line-chip text-soft scrollbar-none in-data-night:border-night-line in-data-night:text-night-text md:gap-7 lg:shrink-0">
      {filters.map((name) => (
        <button key={name} type="button" onClick={() => onPick(name)} aria-pressed={name === filter} className={`${TAB} ${name === filter ? PICKED : ""} ${name === filter && !hydrated ? LINE : "border-transparent"}`}>
          {name}
        </button>
      ))}
      <animated.span aria-hidden="true" style={{ width, x: left }} className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-foreground in-data-night:bg-on-action" />
    </div>
  );
};
