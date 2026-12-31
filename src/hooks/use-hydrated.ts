import { useSyncExternalStore } from "react";

const never = () => () => undefined;

/**
 * False in the served HTML and while hydrating, true right after. For markup
 * that depends on the visitor's device: React does not repair attributes that
 * differ from the served HTML.
 */
export const useHydrated = (): boolean =>
  useSyncExternalStore(never, () => true, () => false);
