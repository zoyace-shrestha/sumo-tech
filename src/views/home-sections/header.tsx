import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionLink } from "@/components/ui/section-link";
import { NAV_LINKS, START_PROJECT } from "@/data/home";

import { Rise } from "./hero-copy";
import { MobileMenu } from "./mobile-menu";

export const Header = () => (
  <Rise from={-36} className="relative z-20">
    <header className="flex min-h-18 items-center justify-between gap-6 px-gutter lg:min-h-22">
      <SectionLink href="#top" aria-label="SumoTech, home" className="shrink-0">
        <Image src="/assets/brand/logo.svg" alt="" width={139} height={40} loading="eager" className="h-9 w-auto lg:h-10.5" />
      </SectionLink>
      <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
        <ul className="flex gap-9">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <SectionLink href={href} className="block border-b border-transparent py-2 text-small text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-current">
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
        <ButtonLink href={START_PROJECT.href} small>{START_PROJECT.label}</ButtonLink>
      </nav>
      <MobileMenu links={NAV_LINKS} action={START_PROJECT} />
    </header>
  </Rise>
);
