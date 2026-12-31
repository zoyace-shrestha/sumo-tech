import { create } from "zustand";

import { SEEN_KEY, SLOW_LINE } from "./intro-script";

/**
 * The opening film's place in the page.
 * - `still`: the picture and the copy at rest (served HTML, less motion, slow lines)
 * - `intro`: the film plays, the copy waits
 * - `reveal`: the film settles, the copy enters
 * - `loop`: the petals keep turning
 */
export type IntroStage = "still" | "intro" | "reveal" | "loop";

interface IntroState {
  stage: IntroStage;
  /** The film played on this visit, so the headline has an entrance. */
  played: boolean;
}

export const useIntro = create<IntroState>(() => ({ stage: "still", played: false }));

export const introClaimed = () => document.documentElement.hasAttribute("data-intro");
export const releaseIntro = () => document.documentElement.removeAttribute("data-intro");

export const markIntroRunning = () => {
  (window as Window & { __introRuns?: boolean }).__introRuns = true;
};

export const rememberIntro = () => {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Private browsing: the film simply plays again next time.
  }
};

/** Data saver or a slow connection: no film, only pictures. */
export const isSlowLine = (): boolean => {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return Boolean(
    connection?.saveData || new RegExp(SLOW_LINE).test(connection?.effectiveType ?? ""),
  );
};
