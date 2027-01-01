"use client";

import { animated, useSpring } from "@react-spring/web";
import Image from "next/image";
import { useState } from "react";

import { Circuit } from "@/components/ui/circuit";
import { Fill, useFill } from "@/components/ui/fill";
import { ArrowRight } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";
import { MEGA_MENUS, type MegaItem } from "@/data/menu";

const WIPE = { tension: 190, friction: 28, clamp: true };
const DRAW = { tension: 40, friction: 20, clamp: true };
const SOFT = { tension: 220, friction: 28 };
const ROW = "relative isolate flex items-center justify-between gap-3 overflow-hidden bg-background text-foreground transition-colors duration-[var(--duration-normal)] ease-entrance data-lit:text-on-action";

const ItemLink = ({ item, active, onPick }: { item: MegaItem; active: boolean; onPick: () => void }) => {
  const { y, bind } = useFill();
  return (
    <SiteLink
      href={item.href}
      {...bind}
      onPointerEnter={(event) => {
        bind.onPointerEnter(event);
        onPick();
      }}
      onFocus={(event) => {
        bind.onFocus(event);
        onPick();
      }}
      className={`group/item h-15 rounded-box-md pl-5.5 pr-3.5 font-heading text-item tracking-tight ${active ? "inset-ring-2 inset-ring-action" : ""} ${ROW}`}
    >
      <Fill y={y} className="bg-action" />
      <span className="line-clamp-2 min-w-0 text-balance leading-tight">{item.title}</span>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-action text-on-action transition-colors duration-[var(--duration-normal)] ease-entrance group-data-lit/item:bg-on-action group-data-lit/item:text-action">
        <ArrowRight />
      </span>
    </SiteLink>
  );
};

const QuickLink = ({ label, href }: { label: string; href: string }) => {
  const { y, bind } = useFill();
  return (
    <SiteLink href={href} {...bind} className={`h-11 whitespace-nowrap rounded-box-sm px-4 text-small font-medium ${ROW}`}>
      <Fill y={y} className="bg-foreground" />
      {label}
      <ArrowRight className="size-3.5" />
    </SiteLink>
  );
};

/**
 * One item's words and picture. All items lie on top of each other and only the
 * picked one is visible, so the panel is always as tall as its longest item.
 */
const Detail = ({ item, active }: { item: MegaItem; active: boolean }) => {
  const style = useSpring({ from: { opacity: 0, y: 10 }, to: active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }, immediate: !active, config: SOFT });
  return (
    <div className={`col-start-1 row-start-1 flex min-w-0 gap-2 ${active ? "" : "invisible"}`}>
      <div className={`w-80 shrink-0 rounded-box-lg bg-background p-5 ${item.image ? "max-xl:flex-1" : ""}`}>
        <animated.div style={style} className="flex h-full flex-col">
          <p className="font-heading text-card leading-tight tracking-tight text-accent-deep">{item.title}</p>
          <p className="mt-2 text-small text-soft">{item.text}</p>
          <ul className="mb-4 mt-4 grid gap-1">
            {item.points.map((point) => (
              <li key={point} className="rounded-box-sm bg-surface-haze px-3.5 py-1 text-small text-foreground">{point}</li>
            ))}
          </ul>
          <SiteLink href={item.href} className="mt-auto inline-flex min-h-6 items-center gap-2.5 self-start text-small font-medium text-accent-deep underline-offset-4 hover:underline">
            {item.more} <ArrowRight />
          </SiteLink>
        </animated.div>
      </div>
      {item.image && (
        <animated.div style={style} className="relative hidden min-w-0 flex-1 overflow-hidden rounded-box-lg xl:block">
          <Image src={item.image.src} fill alt="" sizes="480px" className="object-cover object-top" />
        </animated.div>
      )}
    </div>
  );
};

export interface MegaPanelProps {
  id: string;
  /** The menu item it belongs to: a key of `MEGA_MENUS`. */
  menu: string;
  open: boolean;
  /** Another panel takes over: swap at once instead of wiping. */
  swap: boolean;
}

/** The sheet behind the header: it wipes down, choices on the left, details beside them. */
export const MegaPanel = ({ id, menu, open, swap }: MegaPanelProps) => {
  const { items, quick } = MEGA_MENUS[menu];
  const [picked, setPicked] = useState(0);
  const pictures = items.some(({ image }) => image);
  const { wipe } = useSpring({ from: { wipe: 100 }, to: { wipe: open ? 0 : 100 }, immediate: swap, config: WIPE });
  const { drawn } = useSpring({ from: { drawn: 0 }, to: { drawn: open ? 1 : 0 }, immediate: !open, config: DRAW });
  return (
    <div id={id} inert={!open}>
      <animated.div
        style={{
          clipPath: wipe.to((v) => `inset(0 0 ${v}% 0 round var(--corner-lg))`),
          visibility: wipe.to((v) => (v > 99.5 ? "hidden" : "visible")),
        }}
        className="absolute inset-x-3 top-3 -z-1 bg-mega-band [--panel-gutter:calc(var(--gutter)-0.75rem)]"
      >
        <div className="relative isolate overflow-hidden rounded-b-box-lg bg-mega px-(--panel-gutter) pb-6 pt-20">
          {!pictures && <Circuit drawn={drawn} className="absolute inset-y-0 right-0 -z-1 h-full w-1/2 text-mega-line" />}
          <div className="flex min-h-98 gap-2">
            <ul className="grid w-96 shrink-0 grid-cols-1 content-start gap-2">
              {items.map((item, i) => (
                <li key={item.href}><ItemLink item={item} active={i === picked} onPick={() => setPicked(i)} /></li>
              ))}
            </ul>
            <div className="grid min-w-0 flex-1">
              {items.map((item, i) => <Detail key={item.href} item={item} active={i === picked} />)}
            </div>
          </div>
        </div>
        <div className="px-(--panel-gutter) pb-5 pt-4">
          <p className="font-heading text-item leading-tight text-on-action">Quick links</p>
          <ul className="mt-3 grid grid-cols-5 gap-2">
            {quick.map((link) => <li key={link.label}><QuickLink {...link} /></li>)}
          </ul>
        </div>
      </animated.div>
    </div>
  );
};
