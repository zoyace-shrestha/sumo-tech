import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import { SiteLink } from "./site-link";

export interface TextLinkProps {
  href: string;
  children: string;
  /** `back` puts the arrow first; `out` opens another website in a new tab. */
  kind?: "on" | "back" | "out";
  className?: string;
}

const LINK =
  "group/link inline-flex min-h-11 items-center gap-2.5 text-small font-medium text-accent-deep underline-offset-4 hover:underline";
const NUDGE = "size-4 transition-transform duration-[var(--duration-fast)] ease-entrance";

/** A small blue link with an arrow. */
export const TextLink = ({ href, children, kind = "on", className = "" }: TextLinkProps) => {
  if (kind === "out") {
    return (
      <a href={href} target="_blank" rel="noopener" className={`${LINK} ${className}`}>
        {children}
        <span className="sr-only">(opens in a new tab)</span>
        <ArrowUpRight />
      </a>
    );
  }
  return (
    <SiteLink href={href} className={`${LINK} ${className}`}>
      {kind === "back" && <ArrowLeft className={`${NUDGE} group-hover/link:-translate-x-0.75`} />}
      {children}
      {kind === "on" && <ArrowRight className={`${NUDGE} group-hover/link:translate-x-0.75`} />}
    </SiteLink>
  );
};
