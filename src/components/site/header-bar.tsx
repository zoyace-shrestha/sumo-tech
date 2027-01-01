"use client";

import { animated, useSpring } from "@react-spring/web";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";

import { ChevronDown } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";
import { useMagnet } from "@/hooks/use-magnet";

// Loaded when someone reaches for the menu: phones never need it.
const MegaPanel = dynamic(() => import("./mega-panel").then((module) => module.MegaPanel));

export interface NavItem {
  label: string;
  href: string;
  /** `page` for the page being shown, `true` for the section it belongs to. */
  current?: "page" | "true";
  /** Opens a mega menu, listed in `data/menu.ts`. */
  menu?: boolean;
}

const OPEN_AFTER = 90;
const CLOSE_AFTER = 220;
const MagnetLink = animated(SiteLink);

const DOT =
  "after:absolute after:bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:scale-0 after:rounded-full after:bg-current after:transition-transform after:duration-[var(--duration-fast)] after:ease-entrance hover:after:scale-100 focus-visible:after:scale-100 data-open:after:scale-100 aria-[current]:after:scale-100 group-hover/nav:not-hover:not-data-open:after:scale-0";

const NavLink = ({ label, href, current, open }: NavItem & { open: boolean }) => {
  const { outer, inner, bind } = useMagnet(20);
  return (
    <MagnetLink href={href} aria-current={current} data-open={open ? "" : undefined} style={outer} {...bind} className={`relative block py-3 text-small text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance group-data-menu-open/header:text-on-action ${DOT}`}>
      <animated.span style={inner} className="block">{label}</animated.span>
    </MagnetLink>
  );
};

export interface HeaderBarProps {
  items: readonly NavItem[];
  logo: ReactNode;
  action: ReactNode;
  /** The phone menu and its button. */
  phone: ReactNode;
}

/** The top bar and its mega menus. */
export const HeaderBar = ({ items, logo, action, phone }: HeaderBarProps) => {
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // The panels are built the first time someone comes near them.
  const [near, setNear] = useState(false);
  const [{ open, swap }, setMenu] = useState<{ open: string | null; swap: boolean }>({ open: null, swap: false });
  const shade = useSpring({ opacity: open ? 1 : 0, config: { tension: 200, friction: 30, clamp: true } });

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (next: string | null) => {
    clearTimeout(timer.current);
    setMenu((now) => (now.open === next ? now : { open: next, swap: Boolean(now.open && next) }));
  };
  const later = (next: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => show(next), wait);
  };
  const isMouse = (event: PointerEvent) => event.pointerType === "mouse";

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    // Focus inside a closing panel would be lost.
    if (document.activeElement?.closest("[data-panel]")) {
      header.current?.querySelector<HTMLElement>(`[aria-controls="${idOf(open)}"]`)?.focus();
    }
    show(null);
  };
  const onBlur = (event: FocusEvent) => {
    if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) show(null);
  };
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) show(null);
  };

  return (
    <>
      <header
        ref={header}
        data-menu-open={open ? "" : undefined}
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={(event) => isMouse(event) && later(null, CLOSE_AFTER)}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        onClick={onClick}
        className="group/header relative z-20 grid min-h-18 grid-cols-[1fr_auto] items-center gap-6 px-gutter lg:min-h-22 lg:grid-cols-[1fr_auto_1fr]"
      >
        {/* The logo opens in its own colours, which need the page behind them. */}
        <div className="justify-self-start" onPointerEnter={() => show(null)} onFocus={() => show(null)}>{logo}</div>
        <nav aria-label="Main" className="hidden lg:block" onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)}>
          <ul className="group/nav flex gap-9">
            {items.map((item) => {
              const { label, href, menu } = item;
              const isOpen = open === href;
              return (
                <li
                  key={href}
                  className="flex items-center"
                  onPointerEnter={(event) => menu && isMouse(event) && later(href, open ? 0 : OPEN_AFTER)}
                  onPointerLeave={(event) => !open && isMouse(event) && clearTimeout(timer.current)}
                >
                  <NavLink {...item} open={isOpen} />
                  {menu && (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={idOf(href)}
                      aria-label={`${label} menu`}
                      onClick={(event) => {
                        // A mouse has opened it already by hovering; Enter and touch switch it.
                        if (event.detail === 0 || !isOpen) show(isOpen ? null : href);
                        else later(null, 0);
                      }}
                      className="-mr-3 grid size-9 place-items-center rounded-full text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance group-data-menu-open/header:text-on-action"
                    >
                      <ChevronDown className={`size-3.5 transition-transform duration-[var(--duration-fast)] ease-entrance ${isOpen ? "-rotate-180" : ""}`} />
                    </button>
                  )}
                  {menu && near && (
                    <div data-panel=""><MegaPanel id={idOf(href)} open={isOpen} swap={swap} menu={href} /></div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden justify-self-end lg:block">{action}</div>
        {phone}
      </header>
      <animated.div
        aria-hidden="true"
        onClick={() => show(null)}
        style={{ opacity: shade.opacity, visibility: shade.opacity.to((v) => (v < 0.01 ? "hidden" : "visible")) }}
        className="fixed inset-0 z-10 hidden bg-foreground/40 lg:block"
      />
    </>
  );
};

const idOf = (href: string) => `menu-${href.slice(1)}`;
