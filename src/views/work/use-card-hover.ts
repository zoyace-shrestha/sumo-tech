"use client";

import { useSpring } from "@react-spring/web";
import type { FocusEvent, PointerEvent } from "react";

const ZOOM = { tension: 90, friction: 20 };

/** A work card under the mouse, or with keyboard focus: its picture comes closer. */
export const useCardHover = () => {
  const [{ zoom }, api] = useSpring(() => ({ zoom: 1, config: ZOOM }), []);
  const near = () => {
    api.start({ zoom: 1.06 });
  };
  const rest = () => {
    api.start({ zoom: 1 });
  };
  const bind = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") near();
    },
    onPointerLeave: rest,
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (event.target.matches(":focus-visible")) near();
    },
    onBlur: rest,
  };
  return { bind, zoom };
};
