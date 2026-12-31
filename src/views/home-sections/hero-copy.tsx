"use client";

import { animated, useSpring } from "@react-spring/web";
import type { ReactNode } from "react";

import { RobotText as TextEngine } from "@/components/common/robot-text";
import { Accent, type HeadlineText } from "@/components/ui/headline";

import { useIntro } from "./intro";

const SOFT = { tension: 120, friction: 20 };

export interface RiseProps {
  children: ReactNode;
  delay?: number;
  /** Distance travelled in px; negative comes down from above. */
  from?: number;
  className?: string;
}

/** At rest in the served HTML; enters only after the opening film. */
export const Rise = ({ children, delay = 0, from = 24, className }: RiseProps) => {
  const waiting = useIntro((state) => state.stage === "intro");
  const style = useSpring({
    opacity: waiting ? 0 : 1,
    y: waiting ? from : 0,
    immediate: waiting,
    delay: waiting ? 0 : delay,
    config: SOFT,
  });
  return (
    <animated.div style={style} className={`intro:invisible ${className ?? ""}`}>
      {children}
    </animated.div>
  );
};

const TITLE =
  "mx-auto max-w-[14.6em] font-heading text-display leading-[1.18] tracking-tight text-foreground";

/** The `<h1>`: plain text at rest, word by word after the opening film. */
export const HeroTitle = ({ text }: { text: HeadlineText }) => {
  const played = useIntro((state) => state.played);
  const waiting = useIntro((state) => state.stage === "intro");
  if (!played) {
    return (
      <h1 className={`${TITLE} text-pretty intro:invisible`}>
        {text.start} <Accent>{text.accent}</Accent>
      </h1>
    );
  }
  return (
    <TextEngine
      tag="h1"
      mode="once"
      enabled={!waiting}
      overflow
      wordIn={{ y: "0%" }}
      wordOut={{ y: "105%" }}
      columnGap={0.19}
      wordStagger={55}
      wordConfig={SOFT}
      delayIn={140}
      className={`${TITLE} justify-center text-center`}
    >
      {text.start} <Accent>{text.accent}</Accent>
    </TextEngine>
  );
};
