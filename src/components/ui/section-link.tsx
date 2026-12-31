import Link from "next/link";
import type { ComponentProps } from "react";

export type SectionLinkProps = Omit<ComponentProps<typeof Link>, "scroll" | "prefetch">;

/**
 * A link to a section of this page (`#work`). Next keeps the history entry, so
 * Back works after visiting another page (a plain `<a href="#…">` leaves an
 * entry Next cannot restore). Lenis does the scrolling (`scroll-layout.tsx`).
 */
export const SectionLink = (props: SectionLinkProps) => (
  <Link {...props} scroll={false} prefetch={false} />
);
