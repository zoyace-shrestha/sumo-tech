import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { SiteLink } from "@/components/ui/site-link";
import { NAV_LINKS, START_PROJECT } from "@/data/navigation";
import { findRoute, type RoutePath } from "@/lib/routes";

import { MobileMenu, type MenuLink } from "./mobile-menu";

export interface HeaderProps {
  /**
   * The page being shown. Its menu item, or its parent's, is marked. `null` for a page outside
   * the route list (the 404); omitted on the home page, where the logo scrolls to the top.
   */
  current?: RoutePath | null;
}

const menuFor = (current?: RoutePath | null): MenuLink[] => {
  const parent = current && findRoute(current)?.parent;
  return NAV_LINKS.map(({ label, href }) => ({
    label,
    href,
    current: href === current ? "page" : href === parent ? "true" : undefined,
  }));
};

export const Header = ({ current }: HeaderProps) => {
  const links = menuFor(current);
  return (
  <header className="relative z-20 flex min-h-18 items-center justify-between gap-6 px-gutter lg:min-h-22">
    <SiteLink href={current === undefined ? "#top" : "/"} aria-label="SumoTech, home" className="shrink-0">
      <Image src="/assets/brand/logo.svg" alt="" width={139} height={40} loading="eager" className="h-9 w-auto lg:h-10.5" />
    </SiteLink>
    <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
      <ul className="flex gap-9">
        {links.map(({ label, href, current: mark }) => (
          <li key={href}>
            <SiteLink href={href} aria-current={mark} className="block border-b border-transparent py-2 text-small text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-current aria-[current]:font-medium aria-[current]:text-accent-deep">
              {label}
            </SiteLink>
          </li>
        ))}
      </ul>
      <ButtonLink href={START_PROJECT.href} small>{START_PROJECT.label}</ButtonLink>
    </nav>
    <MobileMenu links={links} action={START_PROJECT} />
  </header>
  );
};
