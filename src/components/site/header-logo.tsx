"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

import { SiteLink } from "@/components/ui/site-link";

const load = () => import("./logo-motion").then((module) => module.LogoMotion);
const PICTURE = <Image src="/assets/brand/logo-black.svg" alt="" width={139} height={40} loading="eager" className="h-9 w-auto lg:h-10.5" />;
const LogoMotion = dynamic(load, { loading: () => PICTURE });

/** The black logo; under a mouse the mark turns and shows its colours. */
export const HeaderLogo = ({ href }: { href: string }) => {
  const [open, setOpen] = useState(false);
  // Only a computer with a mouse gets the moving one, once the page is quiet.
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const timer = setTimeout(() => void load().then(() => setMoving(true)), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SiteLink
      href={href}
      aria-label="SumoTech, home"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(true)}
      onBlur={() => setOpen(false)}
      className="block shrink-0 transition-[filter] duration-[var(--duration-fast)] ease-entrance group-data-menu-open/header:invert"
    >
      {moving ? <LogoMotion open={open} className="h-9 w-auto lg:h-10.5" /> : PICTURE}
    </SiteLink>
  );
};
