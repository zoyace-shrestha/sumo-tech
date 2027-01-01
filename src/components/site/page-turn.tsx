"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { isRobotView } from "@/components/common/robot-view";

const Curtain = dynamic(() => import("./curtain").then((module) => module.Curtain));

/** Adds the page transition once the first page is quiet; never with reduced motion. */
export const PageTurn = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (isRobotView() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  return ready && <Curtain />;
};
