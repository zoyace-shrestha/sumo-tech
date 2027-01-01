"use client";

import { animated, easings, useSpring } from "@react-spring/web";
import { useCallback, useEffect, useRef, useState } from "react";

import { useDynamicInView } from "@/hooks/animation/use-dynamic-in-view";
import { useMotionOff } from "@/hooks/use-motion-off";

import { Film, usePlayWhile, type FilmSource } from "./film";
import { introClaimed, isSlowLine, markIntroRunning, releaseIntro, rememberIntro, useIntro } from "./intro";

const UPRIGHT = "(max-aspect-ratio: 2999/4000)";
const INTRO: readonly FilmSource[] = [
  { src: "/assets/hero/intro-phone.mp4", media: UPRIGHT },
  { src: "/assets/hero/intro-desktop.mp4" },
];
const LOOP: readonly FilmSource[] = [
  { src: "/assets/hero/rotation-phone.mp4", media: UPRIGHT },
  { src: "/assets/hero/rotation-desktop-large.mp4", media: "(min-width: 2100px), (min-width: 1050px) and (min-resolution: 2dppx)" },
  { src: "/assets/hero/rotation-desktop.mp4" },
];

/** Moments in the opening film, in seconds. */
const LOAD_LOOP_AT = 2.5;
const SETTLE_AT = 6;
const REVEAL_AT = 8.25;
/** A film that has not started by then is not worth waiting for. */
const START_LIMIT_MS = 4000;
const COVER = "absolute inset-0 size-full object-cover object-bottom";
const SETTLE = { duration: 2400, easing: easings.easeInOutQuad };
const QUICK = { tension: 170, friction: 26 };

const enterCopy = () => {
  releaseIntro();
  if (useIntro.getState().stage === "intro") useIntro.setState({ stage: "reveal" });
};

export const HeroFilm = () => {
  const motionOff = useMotionOff();
  const stage = useIntro((state) => state.stage);
  const intro = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const [opening, setOpening] = useState(false);
  const [loadLoop, setLoadLoop] = useState(false);
  const [loopSeen, setLoopSeen] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [box, inView] = useDynamicInView();
  const [{ y }, slide] = useSpring(() => ({ y: 0 }));

  const finish = useCallback((early: boolean) => {
    if (useIntro.getState().stage === "loop") return;
    rememberIntro();
    enterCopy();
    if (early) slide.start({ y: 0, config: QUICK });
    useIntro.setState({ stage: "loop" });
  }, [slide]);

  useEffect(() => {
    if (motionOff || isSlowLine()) {
      releaseIntro();
      return;
    }
    if (!introClaimed()) {
      // The picture is already there; the film waits until the page has loaded.
      let timer = 0;
      const go = () => {
        timer = window.setTimeout(() => useIntro.setState({ stage: "loop" }), 200);
      };
      if (document.readyState === "complete") go();
      else window.addEventListener("load", go, { once: true });
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", go);
        useIntro.setState({ stage: "still", played: false });
      };
    }
    markIntroRunning();
    useIntro.setState({ stage: "intro", played: true });
    // On wide screens the film is taller than the window: centre it first.
    const hero = document.getElementById("top");
    slide.set({ y: -Math.max(0, (hero?.offsetHeight ?? 0) - window.innerHeight) / 2 });
    const timer = window.setTimeout(() => {
      if (!intro.current || intro.current.currentTime < 0.1) finish(true);
    }, START_LIMIT_MS);
    // Someone who scrolls or types wants the page, not the film.
    const skip = () => finish(true);
    const skipKey = (event: KeyboardEvent) => {
      if (!["Tab", "Enter", " ", "Shift"].includes(event.key)) skip();
    };
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchmove", skip, { once: true, passive: true });
    window.addEventListener("keydown", skipKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", skipKey);
      useIntro.setState({ stage: "still", played: false });
    };
  }, [motionOff, finish, slide]);

  const looping = stage === "loop";
  const introOn = !looping && stage !== "still";
  // Kept on top until the loop's first frame is on screen.
  const showIntro = introOn || (opening && !loopSeen);
  usePlayWhile(intro, introOn);
  usePlayWhile(loop, looping && inView && !stopped);

  const onIntroTime = (time: number) => {
    if (!introOn) return;
    if (time > LOAD_LOOP_AT) setLoadLoop(true);
    if (time > SETTLE_AT && y.goal !== 0) slide.start({ y: 0, config: SETTLE });
    if (time > REVEAL_AT) enterCopy();
  };

  return (
    <div ref={box} className="absolute inset-0">
      <animated.div style={{ y }} className="pointer-events-none absolute inset-0">
        {stage !== "still" && (
          <Film
            ref={loop}
            sources={LOOP}
            loop
            preload={loadLoop || looping ? "auto" : "none"}
            onPlaying={() => setLoopSeen(true)}
            className={`${COVER} ${loopSeen ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {showIntro && (
          <Film
            ref={intro}
            sources={INTRO}
            preload="auto"
            onPlaying={() => setOpening(true)}
            onTimeUpdate={(event) => onIntroTime(event.currentTarget.currentTime)}
            onEnded={() => finish(false)}
            onError={(event) => {
              // A <source> for another screen size also reports an error here.
              if (event.target === event.currentTarget) finish(true);
            }}
            className={COVER}
          />
        )}
      </animated.div>
      {/* In the served page, so a first visit sees it before the scripts arrive. */}
      <button
        type="button"
        onClick={() => (looping ? setStopped(!stopped) : finish(true))}
        className={`${stage === "still" ? "hidden intro:block" : ""} absolute bottom-4 right-4 z-10 min-h-11 rounded-full bg-background/85 inset-ring inset-ring-line px-5 text-small font-medium text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-background md:bottom-auto md:right-6 md:top-(--film-button-top)`}
      >
        {!looping ? "Skip intro" : stopped ? "Play film" : "Pause film"}
      </button>
    </div>
  );
};
