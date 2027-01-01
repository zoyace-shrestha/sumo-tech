import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Testimonials } from "@/components/ui/testimonials";
import { quote } from "@/data/home";

export const Quote = () => (
  <Section labelledBy="quote-title" className="bg-(image:--ground-dawn) py-20 md:py-24 lg:py-30">
    <Headline id="quote-title" text={quote.headline} center />
    <Reveal tag="p" className="mx-auto mt-4 max-w-150 text-balance text-center text-lead">{quote.lead}</Reveal>
    <Testimonials items={quote.items} />
  </Section>
);
