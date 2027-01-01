"use client";

import { animated, useTrail } from "@react-spring/web";
import Image from "next/image";
import { useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { SiteLink } from "@/components/ui/site-link";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";
import { useScrollLock } from "@/hooks/use-scroll-lock";

export interface MenuLink {
  label: string;
  href: string;
  /** `page` for the page being shown, `true` for the section it belongs to. */
  current?: "page" | "true";
  /** The pages under it, in two columns. */
  links?: readonly { label: string; href: string }[];
}

export interface MobileMenuProps {
  links: readonly MenuLink[];
  action: MenuLink;
}

const BAR = "h-0.5 w-4 rounded-full bg-current";
const ROUND = "grid size-11 place-content-center rounded-full bg-background text-foreground lg:hidden";

/**
 * The full-screen menu below `lg`. A native `<dialog>`: the browser keeps focus
 * inside, closes it on Escape and draws it above everything, so no portal.
 */
export const MobileMenu = ({ links, action }: MobileMenuProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const target = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  useScrollLock(open);
  const rows = useTrail(links.length + 1, {
    opacity: open ? 1 : 0,
    y: open ? 0 : 20,
    immediate: !open,
    config: { tension: 260, friction: 26 },
  });

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();
  const go = (href: string) => {
    target.current = href;
    close();
  };
  const onClose = () => {
    setOpen(false);
    const [path, hash] = target.current?.split("#") ?? [];
    target.current = null;
    // Another page: the link itself opens it.
    if (!hash || path !== window.location.pathname) return;
    // The page is still locked now; two frames later it can scroll again.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => useScroll.getState().lenis?.scrollTo(`#${hash}`)),
    );
  };

  return (
    <>
      <button type="button" onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-label="Open menu" className={`${ROUND} gap-1.5`}>
        <span className={BAR} />
        <span className={BAR} />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={onClose}
        className="fixed inset-x-0 top-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-menu-surface px-gutter pb-[max(1.75rem,env(safe-area-inset-bottom))] text-menu-foreground lg:hidden"
      >
        <div className="flex min-h-18 items-center justify-between">
          <Image src="/assets/brand/logo-black.svg" alt="SumoTech" width={139} height={40} className="h-9 w-auto" />
          <button type="button" onClick={close} aria-label="Close menu" className={ROUND}>
            <span className={`${BAR} col-start-1 row-start-1 rotate-45`} />
            <span className={`${BAR} col-start-1 row-start-1 -rotate-45`} />
          </button>
        </div>
        <nav aria-label="Menu" className="mt-8">
          <ul>
            {rows.slice(0, links.length).map((style, i) => (
              <animated.li key={links[i].href} style={style}>
                <SiteLink href={links[i].href} aria-current={links[i].current} onClick={() => go(links[i].href)} className="block border-b border-menu-line py-3.5 font-heading text-subtitle leading-tight tracking-tight aria-[current]:text-accent">
                  {links[i].label}
                </SiteLink>
                {links[i].links && (
                  <ul className="grid grid-cols-2 gap-x-5 border-b border-menu-line py-2.5">
                    {links[i].links.map(({ label, href }) => (
                      <li key={href}>
                        <SiteLink href={href} onClick={() => go(href)} className="flex min-h-11 items-center leading-snug">{label}</SiteLink>
                      </li>
                    ))}
                  </ul>
                )}
              </animated.li>
            ))}
          </ul>
          <animated.div style={rows[links.length]} className="mt-7">
            <ButtonLink href={action.href} onClick={() => go(action.href)} className="w-full">{action.label}</ButtonLink>
          </animated.div>
        </nav>
      </dialog>
    </>
  );
};
