"use client";

import type { ComponentProps } from "react";

import { Inview } from "@/components/common/robot-inview";

const HIDDEN = { opacity: 0, y: 32 };
const SHOWN = { opacity: 1, y: 0 };
const SOFT = { tension: 120, friction: 20 };
const STEP = 70;

export type RevealProps = Omit<
  ComponentProps<typeof Inview>,
  "from" | "to" | "mode" | "config"
> & {
  /** Place in a row of siblings: each one starts a little later. */
  order?: number;
};

/** Rises into place once, the first time it is scrolled into view. */
export const Reveal = ({ order = 0, ...props }: RevealProps) => (
  <Inview
    data-reveal=""
    mode="once"
    from={HIDDEN}
    to={SHOWN}
    config={SOFT}
    delayIn={order * STEP}
    {...props}
  />
);
