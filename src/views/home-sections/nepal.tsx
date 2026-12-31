import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Point } from "@/components/ui/point";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { nepal } from "@/data/home";

const WorkingDay = () => {
  const { summary, rows, marks } = nepal.clock;
  return (
    <div role="img" aria-label={summary} className="my-6 grid gap-5 text-foreground">
      {rows.map(({ city, hours, left, width, ours }) => (
        <div key={city} className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
          <span className="w-23 shrink-0 text-small font-medium">{city}</span>
          <span className="relative h-12 rounded-box-sm bg-surface-track md:h-14 md:flex-1">
            <span style={{ left, width }} className={`absolute inset-y-0 grid place-items-center whitespace-nowrap rounded-box-sm text-small font-medium text-on-action ${ours ? "bg-action" : "bg-night"}`}>
              {hours}
            </span>
          </span>
        </div>
      ))}
      <div className="-mt-2.5 flex justify-between text-xs text-muted md:ml-27">
        {marks.map((mark, i) => <span key={`${mark}-${i}`}>{mark}</span>)}
      </div>
    </div>
  );
};

/** `beside` is the outsourcing page's form: the headline shares the left column. */
export const Nepal = ({ beside = false }: { beside?: boolean }) => (
  <Section id="outsourcing" labelledBy="nepal-title">
    {!beside && (
      <>
        <Headline id="nepal-title" text={nepal.headline} />
        <Reveal tag="p" className="mt-3 max-w-170 text-lead">{nepal.lead}</Reveal>
      </>
    )}
    <div className={`flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-20 ${beside ? "" : "mt-12 md:mt-16"}`}>
      <div className="lg:w-[40%]">
        {beside && <Headline id="nepal-title" text={nepal.headline} className="mb-7" />}
        <ul className="grid gap-7">
          {nepal.points.map((point, i) => <Point key={point.title} {...point} order={i} />)}
        </ul>
        {!beside && <ButtonLink href={nepal.link.href} variant="secondary" className="mt-8 w-full md:w-auto">{nepal.link.label}</ButtonLink>}
      </div>
      <Reveal className="flex flex-col justify-center rounded-box-lg bg-surface-clock px-5 py-6 md:p-11 lg:w-165 lg:rounded-box-xl">
        <h3 className="text-item font-medium leading-snug text-foreground">{nepal.clock.title}</h3>
        <p className="mt-1 text-small">{nepal.clock.note}</p>
        <WorkingDay />
        <p>{nepal.clock.text}</p>
      </Reveal>
    </div>
  </Section>
);
