"use client";

import { animated, type SpringValue } from "@react-spring/web";

import { Reveal } from "@/components/ui/reveal";
import { numbers } from "@/data/home";
import { useGrowOnce } from "@/hooks/use-grow-once";

import { AwardsPicture, ClientsPicture, ProjectsPicture, YearsPicture } from "./number-pictures";

type Kind = "years" | "clients" | "projects" | "awards";

const Picture = ({ kind, grow }: { kind: Kind; grow: SpringValue<number> }) => {
  if (kind === "years") return <YearsPicture grow={grow} marks={numbers.years.marks} />;
  if (kind === "clients") return <ClientsPicture grow={grow} />;
  if (kind === "projects") return <ProjectsPicture grow={grow} count={numbers.projects.value} />;
  return <AwardsPicture grow={grow} count={numbers.awards.value} />;
};

/** A number that counts up once, under a picture that shows the same amount. */
export const NumberCard = ({ kind, order }: { kind: Kind; order: number }) => {
  const { value, label, note } = numbers[kind];
  const { box, grow } = useGrowOnce(order);

  return (
    <Reveal tag="li" order={order} className="rounded-box-lg bg-background p-6 text-foreground shadow-quote md:p-7">
      <div ref={box} aria-hidden="true" className="flex h-32 items-center"><Picture kind={kind} grow={grow} /></div>
      <animated.p className="mt-4 font-heading text-figure leading-display tracking-tight">{grow.to((v) => Math.round(v * value))}</animated.p>
      <h3 className="mt-1 font-medium">{label}</h3>
      <p className="mt-1 text-small text-muted">{note}</p>
    </Reveal>
  );
};
