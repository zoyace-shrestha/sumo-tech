import Image from "next/image";

import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { insights } from "@/data/home";

const GROUNDS = ["bg-(image:--ground-post-1)", "bg-(image:--ground-post-2)", "bg-(image:--ground-post-3)"];

export const Insights = () => (
  <Section id="insights" labelledBy="insights-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="insights-title" text={insights.headline} />
    <ul className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row">
      {insights.posts.map(({ title, topic }, i) => (
        <Reveal key={title} tag="li" order={i} className="flex-1 rounded-box-lg bg-background px-4 pb-7 pt-4">
          <div className={`grid h-52 place-items-center rounded-box-md ${GROUNDS[i % GROUNDS.length]}`}>
            <Image src="/assets/brand/mark.svg" alt="" width={72} height={72} />
          </div>
          <p className="mt-5 inline-flex min-h-8 items-center rounded-full border border-line-tag bg-surface-tag px-3.5 text-small font-medium text-accent">{topic}</p>
          <h3 className="mt-3.5 text-item font-medium leading-snug text-foreground">{title}</h3>
        </Reveal>
      ))}
    </ul>
  </Section>
);
