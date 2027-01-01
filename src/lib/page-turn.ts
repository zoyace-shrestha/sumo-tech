/**
 * The page transition's doorbell. A link rings it; if the curtain is up and
 * running it takes over the navigation, otherwise the link opens as usual.
 */
type Turn = (href: string) => boolean;

let turn: Turn | null = null;

export const setPageTurn = (next: Turn | null) => {
  turn = next;
};

/** True when the curtain will open `href` itself. */
export const turnTo = (href: string): boolean => turn?.(href) ?? false;
