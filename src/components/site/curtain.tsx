"use client";

import { animated, useSpringValue } from "@react-spring/web";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Circuit } from "@/components/ui/circuit";
import { setPageTurn } from "@/lib/page-turn";
import { findRoute } from "@/lib/routes";

import { Petals } from "./brand-mark";

const BELOW = 125;
const COVER = { tension: 170, friction: 26, clamp: true };
const LIFT = { tension: 95, friction: 22, clamp: true };
const DRAW = { tension: 60, friction: 20, clamp: true };
/** Never leave a visitor behind the curtain. */
const COVER_LIMIT = 900;
const WAIT_LIMIT = 6000;

const EDGE = "absolute -left-1/4 h-[24vh] w-[150%] rounded-[50%] bg-curtain";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Rises over the page, shows where you are going, and lifts off the new page. */
export const Curtain = () => {
  const router = useRouter();
  const pathname = usePathname();
  const y = useSpringValue(BELOW);
  const drawn = useSpringValue(0);
  const [label, setLabel] = useState("");
  const state = useRef({ pathname, busy: false, arrived: () => {} });

  useEffect(() => {
    state.current.pathname = pathname;
    state.current.arrived();
  }, [pathname]);

  useEffect(() => {
    const run = async (href: string) => {
      const now = state.current;
      now.busy = true;
      const arrival = new Promise<void>((resolve) => {
        now.arrived = resolve;
      });
      y.set(BELOW);
      drawn.set(0);
      void drawn.start(1, { config: DRAW });
      await Promise.race([y.start(0, { config: COVER }), wait(COVER_LIMIT)]);
      router.push(href);
      // The name stays long enough to be read, also when the page is instant.
      await Promise.all([Promise.race([arrival, wait(WAIT_LIMIT)]), wait(320)]);
      now.arrived = () => {};
      now.busy = false;
      await y.start(-BELOW, { config: LIFT });
    };
    setPageTurn((href) => {
      const { pathname: path } = new URL(href, window.location.href);
      const now = state.current;
      if (now.busy) return true;
      if (path === now.pathname) return false;
      setLabel(findRoute(path)?.label ?? "");
      void run(href);
      return true;
    });
    return () => setPageTurn(null);
  }, [router, y, drawn]);

  return (
    <animated.div
      aria-hidden="true"
      style={{
        transform: y.to((v) => `translate3d(0, ${v}%, 0)`),
        visibility: y.to((v) => (Math.abs(v) > BELOW - 0.5 ? "hidden" : "visible")),
      }}
      className="fixed inset-x-0 top-0 z-60 h-lvh bg-curtain text-on-action"
    >
      <span className={`${EDGE} top-0 -translate-y-1/2`} />
      <span className={`${EDGE} bottom-0 translate-y-1/2`} />
      <Circuit drawn={drawn} className="absolute inset-x-0 top-0 h-3/5 w-full text-curtain-line md:left-auto md:h-full md:w-1/2" />
      <div className="absolute inset-x-0 top-0 flex h-svh flex-col justify-end gap-6 px-gutter pb-[18svh] md:w-1/2 md:justify-center md:pb-0 md:pr-0">
        <svg viewBox="0 0 40 40" className="size-20 md:size-24"><Petals open={drawn} /></svg>
        <p className="text-balance font-heading text-display leading-tight tracking-tight">{label}</p>
      </div>
    </animated.div>
  );
};
