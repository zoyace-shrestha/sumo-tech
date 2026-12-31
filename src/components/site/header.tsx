import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { SiteLink } from "@/components/ui/site-link";
import { NAV_LINKS, START_PROJECT } from "@/data/navigation";
import type { RoutePath } from "@/lib/routes";

import { MobileMenu } from "./mobile-menu";

export interface HeaderProps {
  /** The page being shown, marked in the menu. Omitted on the home page. */
  current?: RoutePath;
}

export const Header = ({ current }: HeaderProps) => (
  <header className="relative z-20 flex min-h-18 items-center justify-between gap-6 px-gutter lg:min-h-22">
    <SiteLink href={current ? "/" : "#top"} aria-label="SumoTech, home" className="shrink-0">
      <Image src="/assets/brand/logo.svg" alt="" width={139} height={40} loading="eager" className="h-9 w-auto lg:h-10.5" />
    </SiteLink>
    <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
      <ul className="flex gap-9">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <SiteLink href={href} aria-current={href === current ? "page" : undefined} className="block border-b border-transparent py-2 text-small text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-current aria-[current=page]:font-medium aria-[current=page]:text-accent">
              {label}
            </SiteLink>
          </li>
        ))}
      </ul>
      <ButtonLink href={START_PROJECT.href} small>{START_PROJECT.label}</ButtonLink>
    </nav>
    <MobileMenu current={current} links={NAV_LINKS} action={START_PROJECT} />
  </header>
);
