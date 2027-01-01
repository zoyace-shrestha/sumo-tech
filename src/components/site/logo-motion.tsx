"use client";

import { animated, useSpringValue } from "@react-spring/web";
import { useEffect } from "react";

import { Petals } from "./brand-mark";
import { LOGO_SUMO, LOGO_TECH } from "./logo-paths";

const OPEN = { tension: 90, friction: 22, clamp: true };

/**
 * The logo that opens: the mark turns while its black petals fold away and the coloured
 * ones unfold. The name stays still and black. The same drawing as `logo-black.svg`.
 */
export const LogoMotion = ({ open, className }: { open: boolean; className: string }) => {
  const progress = useSpringValue(0, { config: OPEN });
  useEffect(() => {
    void progress.start(open ? 1 : 0);
  }, [open, progress]);

  return (
    <svg viewBox="0 0 139 40" aria-hidden="true" className={className}>
      <animated.g className="origin-[20px_20px]" style={{ transform: progress.to((v) => `rotate(${v * 180}deg)`) }}>
        <Petals open={progress} reverse className="fill-logo" />
        <Petals open={progress} />
      </animated.g>
      <g className="fill-logo">
        <path d={LOGO_SUMO} />
        <path d={LOGO_TECH} />
      </g>
    </svg>
  );
};
