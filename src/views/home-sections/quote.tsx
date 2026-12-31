import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { quote } from "@/data/home";

export const Quote = () => (
  <Section labelledBy="quote-title" className="bg-(image:--ground-dawn) py-20 md:py-24 lg:py-30">
    <Headline id="quote-title" text={quote.headline} center />
    <Reveal tag="article" className="mx-auto mt-10 max-w-205 rounded-box-lg bg-background px-6 py-7 shadow-quote md:mt-14 md:p-12">
      <blockquote className="font-heading text-quote leading-snug text-foreground">{quote.text}</blockquote>
      <div className="mt-8 flex items-center gap-4">
        <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-surface-mist text-xs">{quote.photoLabel}</span>
        <p>
          <span className="block font-medium text-foreground">{quote.name}</span>
          {quote.role}
        </p>
      </div>
    </Reveal>
  </Section>
);
