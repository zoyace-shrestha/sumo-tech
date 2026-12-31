import { ArrowRight } from "@/components/ui/icons";
import { SiteLink } from "@/components/ui/site-link";

export interface NextBandProps {
  label: string;
  title: string;
  href: string;
}

/** The wide link at the end of a page that belongs to a series. */
export const NextBand = ({ label, title, href }: NextBandProps) => (
  <nav aria-label={label} className="bg-surface-haze">
    <SiteLink href={href} className="group/next flex items-center justify-between gap-6 px-gutter py-16 -outline-offset-3 md:py-22">
      <span>
        <span className="block text-small">{label}</span>
        <span className="mt-1 block font-heading text-title leading-tight tracking-tight text-foreground">{title}</span>
      </span>
      <ArrowRight className="size-7 text-foreground transition-transform duration-[var(--duration-fast)] ease-entrance group-hover/next:translate-x-1" />
    </SiteLink>
  </nav>
);
