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

const variants: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary: "border-transparent bg-action text-on-action hover:bg-action-hover",
  secondary: "border-line bg-background text-foreground hover:border-foreground",
  white: "border-transparent bg-on-action text-foreground hover:bg-action-white-hover",
};

/** A pill link to a page or a section. */
export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  small = false,
  className = "",
  onClick,
}: ButtonLinkProps) => {
  const Arrow = variant === "primary" ? ArrowUpRight : ArrowRight;
  const size = small ? "min-h-11 px-5 text-small" : "min-h-13 px-6.5 text-base";
  const lift = variant === "primary" && !small ? "shadow-action" : "";
  return (
    <SiteLink
      href={href}
      onClick={onClick}
      className={`group/button inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border font-medium transition-colors duration-[var(--duration-fast)] ease-entrance ${size} ${lift} ${variants[variant]} ${className}`}
    >
      {children}
      {!small && (
        <Arrow className="size-4 transition-transform duration-[var(--duration-fast)] ease-entrance group-hover/button:translate-x-0.75" />
      )}
    </SiteLink>
  );
};
