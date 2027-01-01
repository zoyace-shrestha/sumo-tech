import type { Testimonial } from "@/data/testimonials";

import { Reveal } from "./reveal";
import { TestimonialAuthor } from "./testimonial-author";

/** The large blue mark that opens every quote. */
const QuoteMark = () => (
  <svg viewBox="0 0 64 44" fill="currentColor" aria-hidden="true" focusable="false" className="h-14 w-auto self-start text-action md:h-20">
    <path d="M0 31C0 14 9 3 25 0l3 6.500C19 9.500 14.500 14 14 20h13v24H0Z" />
    <path d="M36 31C36 14 45 3 61 0l3 6.500C55 9.500 50.500 14 50 20h13v24H36Z" />
  </svg>
);

/** White cards, each opened by a large blue quote mark. */
export const Testimonials = ({ items }: { items: readonly Testimonial[] }) => (
  <div className="mt-10 grid gap-4 md:mt-14 md:gap-6 lg:grid-cols-2">
    {items.map(({ text, ...author }, i) => (
      <Reveal key={author.name} tag="article" order={i} className="flex flex-col rounded-box-lg bg-background p-6 shadow-quote md:p-10">
        <QuoteMark />
        <blockquote className="mb-10 mt-6 text-pretty font-heading text-quote leading-snug text-foreground md:mt-8">{text}</blockquote>
        <div className="mt-auto"><TestimonialAuthor {...author} /></div>
      </Reveal>
    ))}
  </div>
);
