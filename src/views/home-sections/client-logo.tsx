"use client";

import { animated, to, useSpring } from "@react-spring/web";
import Image from "next/image";
import { useState } from "react";

import type { ClientLogoImage } from "@/data/home";

const EMPTY = { left: 0, right: 100 };
const SWEEP = { tension: 120, friction: 24, clamp: true };

/** A client's logo, grey at rest; on hover its colours run through it from the left, and out at the right. */
export const ClientLogo = ({ name, src, width, height, size }: ClientLogoImage) => {
  const [lit, setLit] = useState(false);
  const [{ left, right }, api] = useSpring(() => ({ ...EMPTY, config: SWEEP }), []);

  const fill = () => {
    setLit(true);
    api.start({ from: EMPTY, to: { left: 0, right: 0 } });
  };
  const empty = () => {
    if (!lit) return;
    setLit(false);
    api.start({ to: { left: 100 } });
  };
  const picture = { src, width, height, sizes: "280px", className: `w-auto max-w-none ${size}` };
  return (
    <span onPointerEnter={fill} onPointerLeave={empty} className="relative block py-2">
      <span className="block opacity-60 grayscale"><Image {...picture} alt={name} /></span>
      <animated.span
        aria-hidden="true"
        style={{ clipPath: to([left, right], (l, r) => `inset(0 ${r}% 0 ${l}%)`) }}
        className="absolute inset-0 bg-background py-2"
      >
        <Image {...picture} alt="" />
      </animated.span>
    </span>
  );
};
