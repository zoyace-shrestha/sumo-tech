/** A small label in a pill: a topic, a kind of work. */
export const Tag = ({ children }: { children: string }) => (
  <span className="inline-flex min-h-8 items-center rounded-full border border-line-tag bg-surface-tag px-3.5 text-small font-medium text-accent">
    {children}
  </span>
);
