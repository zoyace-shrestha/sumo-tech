import { Reveal } from "./reveal";

/** Every SumoTech headline: a plain start and an emphasised end. */
export interface HeadlineText {
  start: string;
  accent: string;
}

export const Accent = ({ children }: { children: string }) => (
  <em className="font-semibold not-italic">{children}</em>
);

export interface HeadlineProps {
  text: HeadlineText;
  id?: string;
  tag?: "h2" | "p";
  center?: boolean;
  /** Puts the emphasised end on its own line. */
  split?: boolean;
  className?: string;
}

export const Headline = ({
  text,
  id,
  tag = "h2",
  center = false,
  split = false,
  className = "",
}: HeadlineProps) => (
  <Reveal
    tag={tag}
    id={id}
    className={`text-pretty font-heading text-title leading-tight tracking-tight text-foreground in-data-night:text-on-action ${center ? "mx-auto text-center" : ""} ${className}`}
  >
    {text.start}{split ? <br /> : " "}
    <Accent>{text.accent}</Accent>
  </Reveal>
);
