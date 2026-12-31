import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { difference } from "@/data/home";

/** Where the three loose papers lie. */
const PAPERS = [
  "left-1 top-2.5 -rotate-9 md:left-2.5 md:top-4.5",
  "right-0 top-28 rotate-5 md:left-58.75 md:right-auto md:top-34.5",
  "left-2.5 top-54.5 -rotate-3 md:left-10 md:top-65.5",
];

export const Difference = () => {
  const { headline, before, after, result } = difference;
  return (
    <Section id="difference" labelledBy="difference-title" className="bg-(image:--ground-haze) py-20 md:py-24 lg:py-30">
      <Headline id="difference-title" text={headline} center />
      <div className="mt-8 flex flex-col items-center gap-12 md:mt-16 lg:flex-row lg:justify-between lg:gap-20">
        <div className="relative h-85 w-full max-w-132.5 md:h-98 lg:w-[46%]">
          {PAPERS.map((place, i) => (
            // One paper says it; the other two are the same order typed again.
            <Reveal key={place} order={i} aria-hidden={i > 0} className={`absolute w-62.5 rounded-box-sm bg-background px-5 py-4.5 text-small shadow-paper md:w-72.5 md:px-6 md:py-5.5 ${place}`}>
              <p className="text-lg font-medium leading-snug text-foreground">{before.title}</p>
              <p className="mt-0.5 text-danger">{before.text}</p>
              <div className="mt-3.5 h-1.5 rounded-full bg-surface-mist" />
            </Reveal>
          ))}
        </div>
        <Reveal className="w-full rounded-box-lg bg-(image:--ground-panel) p-6 text-panel-text shadow-panel md:p-9 lg:w-145">
          <h3 className="font-heading text-subtitle leading-tight tracking-tight text-on-action">{after.title}</h3>
          <p className="mt-1">{after.text}</p>
          <dl className="mb-3 mt-6 flex gap-4 rounded-box-sm border border-panel-line bg-panel-figures px-3.5 py-4 text-on-action md:px-5">
            {after.figures.map(({ label, value }) => (
              <div key={label} className="flex-1">
                <dt className="text-small">{label}</dt>
                <dd className="text-lead font-semibold leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="text-on-action">
            {after.lines.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-4 border-b border-on-action/30 py-3">
                <dt>{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <Headline tag="p" text={result} center className="mt-18" />
    </Section>
  );
};
