/** The gold label of a prize-winning project, with a small medal. */
export const AwardTag = ({ children }: { children: string }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow py-1 pl-2 pr-3 text-small font-medium text-foreground">
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" className="size-5 shrink-0">
      <path d="M4.500 1h4l1.500 4 1.500-4h4l-2.700 6.200a6.500 6.500 0 0 0-5.600 0z" />
      <circle cx="10" cy="13" r="6" />
      <path d="M10 9.500l1.050 2.200 2.450.3-1.800 1.650.48 2.400L10 14.850l-2.180 1.200.48-2.400-1.800-1.650 2.450-.3z" className="fill-brand-yellow" />
    </svg>
    {children}
  </span>
);
