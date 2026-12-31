import type { ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  /** The id of the section's headline, which names it for screen readers. */
  labelledBy: string;
  id?: string;
  /** Dark ground: headlines and focus rings switch to white. */
  night?: boolean;
  className?: string;
}

export const Section = ({
  children,
  labelledBy,
  id,
  night = false,
  className = "py-20 md:py-24 lg:py-30",
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    data-night={night ? "" : undefined}
    className={`relative px-gutter ${night ? "bg-night text-night-text" : ""} ${className}`}
  >
    {children}
  </section>
);
