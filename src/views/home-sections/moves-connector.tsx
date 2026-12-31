interface Line {
  box: string;
  path: string;
  start: readonly [number, number];
  end: readonly [number, number];
  className: string;
}

const LINES: readonly Line[] = [
  { box: "0 0 372 80", path: "M10 68H164L206 12H362", start: [8, 68], end: [364, 12], className: "hidden lg:block lg:left-[calc(50%-5rem)] lg:top-[calc(50%-1.8rem)] lg:h-20 lg:w-93" },
  { box: "0 0 150 190", path: "M8 10V120L62 178H141", start: [8, 8], end: [143, 178], className: "left-3 top-108 h-47.5 w-37.5 md:hidden" },
];

/** The thin line from the text to the lit petal. */
export const MovesConnector = () =>
  LINES.map(({ box, path, start, end, className }) => (
    <svg key={box} viewBox={box} fill="none" aria-hidden="true" className={`absolute z-1 ${className}`}>
      <path d={path} className="stroke-night-text" strokeWidth="1.5" />
      <circle cx={start[0]} cy={start[1]} r="5" strokeWidth="2.5" className="fill-night stroke-(--petal) transition-colors duration-[var(--duration-normal)] ease-entrance" />
      <circle cx={end[0]} cy={end[1]} r="4" className="fill-on-action" />
    </svg>
  ));
