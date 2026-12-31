import { SiteLink } from "@/components/ui/site-link";

export interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export interface FaqListProps {
  items: readonly FaqItem[];
  /** Two columns on a desktop, one answer open at a time. One column has every answer open. */
  columns?: 1 | 2;
}

const SIGN = "absolute left-0 top-1/2 h-0.5 w-3.5 -translate-y-1/2 rounded-full bg-current";

const Question = ({ question, answer, link, open, name }: FaqItem & { open: boolean; name?: string }) => (
  <details name={name} open={open} className="group border-b border-line">
    <summary className="flex list-none items-center justify-between gap-5 py-6 text-foreground group-open:pb-2.5 [&::-webkit-details-marker]:hidden">
      <h3 className="text-lg font-medium leading-snug">{question}</h3>
      <span aria-hidden="true" className="relative size-3.5 shrink-0">
        <span className={SIGN} />
        <span className={`${SIGN} rotate-90 transition-opacity duration-[var(--duration-fast)] ease-entrance group-open:opacity-0`} />
      </span>
    </summary>
    <p className="text-pretty pb-6 pr-6 md:pr-10">
      {answer}
      {link && <>{" "}<SiteLink href={link.href} className="text-foreground underline underline-offset-4 hover:text-accent">{link.label}</SiteLink></>}
    </p>
  </details>
);

export const FaqList = ({ items, columns = 2 }: FaqListProps) => {
  if (columns === 1) {
    return <div>{items.map((item) => <Question key={item.question} {...item} open />)}</div>;
  }
  const half = Math.ceil(items.length / 2);
  return (
    <div className="mt-6 flex flex-col md:mt-10 lg:flex-row lg:gap-16">
      {[items.slice(0, half), items.slice(half)].map((column, c) => (
        <div key={column[0]?.question} className="flex-1">
          {column.map((item, i) => <Question key={item.question} {...item} name="faq" open={c === 0 && i === 0} />)}
        </div>
      ))}
    </div>
  );
};
