"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export type SiteLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "scroll" | "prefetch"
> & { href: string };

/**
 * A link to a page or to a section of one (`/about`, `/#work`, `#top`).
 *
 * On the page it points at, Lenis does the scrolling (`scroll-layout.tsx`);
 * from another page Next opens it and lands on the section. Always a Next link:
 * a plain `<a href="#…">` leaves a history entry Next cannot restore.
 */
export const SiteLink = ({ href, ...props }: SiteLinkProps) => {
  const pathname = usePathname();
  const [path, hash] = href.split("#");
  const samePageSection = Boolean(hash) && (!path || path === pathname);
  return (
    <Link
      {...props}
      href={href}
      scroll={!samePageSection}
      prefetch={samePageSection ? false : undefined}
    />
  );
};
