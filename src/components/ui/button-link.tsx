"use client";

import { animated } from "@react-spring/web";

import { useLit } from "@/hooks/use-lit";
import { useMagnet } from "@/hooks/use-magnet";

import { ButtonHem } from "./button-hem";
import { ArrowRight, ArrowUpRight } from "./icons";
import { SiteLink } from "./site-link";

export interface ButtonLinkProps {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "white";
  /** The compact button in the menu: no arrow, no shadow. */
  small?: boolean;
  className?: string;
  onClick?: () => void;
}

const variants: Record<NonNullable<ButtonLinkProps["variant"]>, { rest: string; hem: string }> = {
  primary: { rest: "bg-action text-on-action", hem: "text-panel-line" },
  secondary: { rest: "inset-ring inset-ring-line bg-background text-foreground", hem: "text-action" },
  white: { rest: "bg-on-action text-foreground", hem: "text-action" },
};

const MagnetLink = animated(SiteLink);

/** A pill link to a page or a section: it leans to the mouse and shows a thin circuit border. */
export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  small = false,
  className = "",
  onClick,
}: ButtonLinkProps) => {
  const { outer, inner, bind: magnet } = useMagnet(small ? 16 : 24);
  const { lit, bind: light } = useLit();
  const Arrow = variant === "primary" ? ArrowUpRight : ArrowRight;
  const size = small ? "min-h-11 px-5 text-small" : "min-h-13 px-6.5 text-base";
  const lift = variant === "primary" && !small ? "shadow-action" : "";
  return (
    <MagnetLink
      href={href}
      onClick={onClick}
      style={outer}
      {...magnet}
      {...light}
      onPointerLeave={() => {
        magnet.onPointerLeave();
        light.onPointerLeave();
      }}
      className={`relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-full font-medium ${size} ${lift} ${variants[variant].rest} ${className}`}
    >
      <ButtonHem lit={lit} className={variants[variant].hem} />
      <animated.span style={inner} className="inline-flex items-center gap-2.5">
        {children}
        {!small && <Arrow />}
      </animated.span>
    </MagnetLink>
  );
};
