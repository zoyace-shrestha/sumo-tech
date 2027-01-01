import { ButtonLink } from "@/components/ui/button-link";
import { NAV_LINKS, START_PROJECT } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { findRoute, type RoutePath } from "@/lib/routes";

import { HeaderBar, type NavItem } from "./header-bar";
import { HeaderLogo } from "./header-logo";
import { MobileMenu } from "./mobile-menu";

export interface HeaderProps {
  /**
   * The page being shown. Its menu item, or its parent's, is marked. `null` for a page outside
   * the route list (the 404); omitted on the home page, where the logo scrolls to the top.
   */
  current?: RoutePath | null;
}

const WITH_MENU: readonly string[] = ["/services", "/work"];

const itemsFor = (current?: RoutePath | null): NavItem[] => {
  const parent = current && findRoute(current)?.parent;
  return NAV_LINKS.map(({ label, href }) => ({
    label,
    href,
    current: href === current ? "page" : href === parent ? "true" : undefined,
    menu: WITH_MENU.includes(href),
  }));
};

const SERVICE_LINKS = SERVICES.map(({ title, href }) => ({ label: title, href }));

export const Header = ({ current }: HeaderProps) => {
  const items = itemsFor(current);
  return (
    <HeaderBar
      items={items}
      logo={<HeaderLogo href={current === undefined ? "#top" : "/"} />}
      action={<ButtonLink href={START_PROJECT.href} small>{START_PROJECT.label}</ButtonLink>}
      phone={
        <MobileMenu
          links={items.map(({ label, href, current: mark }) => ({ label, href, current: mark, links: href === "/services" ? SERVICE_LINKS : undefined }))}
          action={START_PROJECT}
        />
      }
    />
  );
};
