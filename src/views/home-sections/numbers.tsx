import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { numbers } from "@/data/home";

export const Numbers = () => (
  <Section labelledBy="numbers-title" className="bg-(image:--ground-dusk) pb-20 pt-20 md:pt-24 lg:pb-25 lg:pt-30">
    <Headline id="numbers-title" text={numbers.headline} />
    <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-16 md:grid-cols-4 md:gap-x-6">
      {numbers.items.map(({ value, label }, i) => (
        <Reveal key={label} order={i} className="flex flex-col-reverse justify-end gap-2 border-t border-foreground pt-6 text-foreground">
          <dt>{label}</dt>
          <dd className="font-heading text-figure leading-display tracking-tight">{value}</dd>
        </Reveal>
      ))}
    </dl>
  </Section>
);
