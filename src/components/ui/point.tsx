import { Reveal } from "./reveal";

export interface PointText {
  title: string;
  text: string;
}

/** A small heading with one sentence under it. */
export const Point = ({ title, text, order }: PointText & { order?: number }) => (
  <Reveal tag="li" order={order} className="flex-1">
    <h3 className="text-item font-medium leading-snug text-foreground">{title}</h3>
    <p className="mt-1.5">{text}</p>
  </Reveal>
);
