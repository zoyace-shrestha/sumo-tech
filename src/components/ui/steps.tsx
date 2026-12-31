import type { PointText } from "./point";
import { Reveal } from "./reveal";

const COLUMNS: Record<number, string> = { 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" };

/** Numbered steps in a row, each under its own line. */
export const Steps = ({ items }: { items: readonly PointText[] }) => (
  <ol className={`mt-10 grid gap-x-6 gap-y-9 md:mt-14 ${COLUMNS[items.length] ?? "md:grid-cols-2"}`}>
    {items.map(({ title, text }, i) => (
      <Reveal key={title} tag="li" order={i} className="border-t border-line pt-6">
        <span aria-hidden="true" className="text-small font-medium text-accent">{i + 1}</span>
        <h3 className="mt-4 text-item font-medium leading-snug text-foreground">{title}</h3>
        <p className="mt-1 text-pretty">{text}</p>
      </Reveal>
    ))}
  </ol>
);
