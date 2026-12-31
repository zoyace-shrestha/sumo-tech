"use client";

import { useEffect, useState } from "react";

import { SiteLink } from "@/components/ui/site-link";

export interface SideNavProps {
  label: string;
  items: readonly { id: string; title: string }[];
}

/** The contents beside a long page; the part being read is marked. */
export const SideNav = ({ label, items }: SideNavProps) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const parts = items.flatMap(({ id }) => document.getElementById(id) ?? []);
    // Fires as a part crosses a line a quarter down the window; the last part above it is being read.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.25 + 1;
        const passed = parts.filter((part) => part.getBoundingClientRect().top <= line);
        setActive((passed.at(-1) ?? parts[0])?.id);
      },
      { rootMargin: "-25% 0px -75% 0px" },
    );
    parts.forEach((part) => observer.observe(part));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="lg:sticky lg:top-10 lg:w-60 lg:shrink-0 lg:self-start">
      <ul>
        {items.map(({ id, title }) => (
          <li key={id}>
            <SiteLink href={`#${id}`} aria-current={id === active ? "location" : undefined} className="flex min-h-11 items-center border-l-2 border-line pl-4.5 text-small transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground aria-[current]:border-action aria-[current]:font-medium aria-[current]:text-foreground">
              {title}
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
