import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { values } from "@/data/about";

export const Values = () => (
  <Section labelledBy="values-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="values-title" text={values.headline} />
    <ul className="mt-9 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
      {values.items.map(({ title, text }, i) => (
        <Reveal key={title} tag="li" order={i % 2} className="rounded-box-lg bg-background p-6 md:p-10">
          <h3 className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{title}</h3>
          <p className="mt-2 max-w-112 text-pretty text-lg leading-relaxed">{text}</p>
        </Reveal>
      ))}
    </ul>
  </Section>
);
