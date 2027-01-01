import type { Ref } from "react";

/** The sun of Nepal's flag: a disc with twelve rays, around 0, 0. */
const SUN = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const r = i % 2 ? 13 : 21;
  return `${(Math.cos(angle) * r).toFixed(1)},${(Math.sin(angle) * r).toFixed(1)}`;
}).join(" ");

const roof = (x: number, y: number, width: number, top: number, height: number) =>
  `M${x - width / 2 - 4} ${y - 5}Q${x - width / 2 + 2} ${y} ${x - width / 2 + 9} ${y}H${x + width / 2 - 9}Q${x + width / 2 - 2} ${y} ${x + width / 2 + 4} ${y - 5}L${x + top / 2} ${y - height}H${x - top / 2}Z`;

/** A three-roofed temple, as on Kathmandu's squares. */
const Temple = ({ x }: { x: number }) => (
  <>
    <path d={`M${x - 46} 180v-6h92v6zM${x - 38} 174v-6h76v6zM${x - 30} 168v-6h60v6z`} className="fill-line-strong" />
    <path d={`M${x - 20} 162v-20h40v20zM${x - 13} 130v-14h26v14zM${x - 8} 106v-12h16v12z`} className="fill-brick" />
    <path d={`M${x - 5} 162v-12h10v12z`} className="fill-night" />
    <path d={roof(x, 145, 78, 30, 16)} className="fill-night" />
    <path d={roof(x, 118, 56, 20, 13)} className="fill-night" />
    <path d={roof(x, 97, 38, 4, 16)} className="fill-night" />
    <path d={`M${x - 3} 82h6l-3 -14z`} className="fill-brand-yellow" />
  </>
);

/** A white stupa with its golden spire. */
const Stupa = ({ x }: { x: number }) => (
  <>
    <path d={`M${x - 58} 180v-8h116v8zM${x - 48} 172v-7h96v7z`} className="fill-line-strong" />
    <path d={`M${x - 42} 165a42 37 0 0 1 84 0z`} className="fill-background stroke-line-strong" />
    <path d={`M${x - 11} 129v-15h22v15z`} className="fill-brand-yellow" />
    <path d={`M${x - 10} 112L${x - 2} 82h4L${x + 10} 112z`} className="fill-brand-yellow" />
    <path d={`M${x - 8} 105h16M${x - 6} 98h12M${x - 4} 91h8`} className="stroke-brick" />
    <path d={`M${x - 6} 82h12l-6 -7z`} className="fill-brand-yellow" />
  </>
);

const TOWERS = [[388, 130, 24], [414, 108, 20], [436, 138, 22], [488, 118, 22], [512, 104, 18], [532, 134, 26], [560, 116, 22]] as const;
const WINDOWS = TOWERS.flatMap(([x, top, width], tower) =>
  Array.from({ length: Math.floor((172 - top) / 9) * 3 }, (_, i) => ({ x: x + 4 + (i % 3) * ((width - 11) / 2), y: top + 6 + Math.floor(i / 3) * 9, on: (i * 7 + tower * 5) % 4 > 0 })),
).filter((window) => window.on);

const NewYork = () => (
  <>
    <path d={TOWERS.map(([x, top, width]) => `M${x} 180V${top}h${width}V180z`).join("")} className="fill-night" />
    <path d="M460 180V96h26v84zM464 96V82h18v14zM468 82V72h10v10zM472.200 72V48h1.600v24zM512 104l9 -22 9 22z" className="fill-night" />
    <path d={WINDOWS.map(({ x, y }) => `M${x.toFixed(1)} ${y}h3v3h-3z`).join("")} className="fill-brand-yellow" />
  </>
);

export interface TwoCitiesProps {
  sun?: Ref<SVGGElement>;
  /** The groups that wake and sleep with their office hours. */
  kathmandu?: Ref<SVGGElement>;
  newYork?: Ref<SVGGElement>;
}

/** Kathmandu under the Himalaya on the left, New York on the right, one sun for both. Decoration only. */
export const TwoCities = ({ sun, kathmandu, newYork }: TwoCitiesProps) => (
  <svg viewBox="0 30 600 151" fill="none" aria-hidden="true" focusable="false" className="block h-auto w-full overflow-hidden rounded-box-sm">
    <g ref={sun} transform="translate(300 62)">
      <polygon points={SUN} className="fill-brand-yellow" />
    </g>
    <path d="M0 150L40 105L62 122L110 60L138 92L160 74L205 128L232 108L285 152L330 180H0Z" className="fill-line-chip" />
    <path d="M110 60L92 83L102 80L110 88L119 79L127 79ZM160 74L150 82L156 82L161 89L170 86ZM40 105L30 116L38 114L43 119L50 113Z" className="fill-background" />
    <g ref={kathmandu}>
      <Temple x={88} />
      <Stupa x={218} />
    </g>
    <g ref={newYork}><NewYork /></g>
    <path d="M0 180.500H600" className="stroke-line-strong" />
  </svg>
);
