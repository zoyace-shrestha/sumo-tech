"use client";

import { useState, type FocusEvent, type PointerEvent } from "react";

export interface UseLitOptions {
  onLit?: () => void;
  onRest?: () => void;
}

/** True while a mouse is on the element or the keyboard is at it. Spread `bind` on it. */
export const useLit = ({ onLit, onRest }: UseLitOptions = {}) => {
  const [lit, setLit] = useState(false);
  const light = () => {
    setLit(true);
    onLit?.();
  };
  const rest = () => {
    if (!lit) return;
    setLit(false);
    onRest?.();
  };
  const bind = {
    "data-lit": lit ? "" : undefined,
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse" && !lit) light();
    },
    onPointerLeave: rest,
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (!lit && event.currentTarget.matches(":focus-visible")) light();
    },
    onBlur: rest,
  };
  return { lit, bind };
};
