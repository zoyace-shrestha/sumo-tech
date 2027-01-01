/** The services' drawings as rows of dots, all in one 400 x 400 box, so one can fly into the next. */
export type Dot = readonly [x: number, y: number];

export const DOT_BOX = "0 0 400 400";
const GAP = 8.5;
/** Half the size of the little rings and squares where lines meet. */
const JOINT = 14;

const line = ([ax, ay]: Dot, [bx, by]: Dot, gap = GAP): Dot[] => {
  const steps = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / gap));
  return Array.from({ length: steps + 1 }, (_, i) => [ax + ((bx - ax) * i) / steps, ay + ((by - ay) * i) / steps]);
};

const lines = (...points: Dot[]) => points.slice(1).flatMap((point, i) => line(points[i], point));

/** Dots at even steps along any curve `at(0..1)`. */
const along = (at: (t: number) => Dot): Dot[] => {
  const fine = Array.from({ length: 401 }, (_, i) => at(i / 400));
  let walked = 0;
  return fine.filter(([x, y], i) => {
    if (i === 0) return true;
    walked += Math.hypot(x - fine[i - 1][0], y - fine[i - 1][1]);
    if (walked < GAP) return false;
    walked -= GAP;
    return true;
  });
};

/** Part of an ellipse; angles in turns, clockwise from the right. */
const arc = (cx: number, cy: number, rx: number, ry: number, from = 0, to = 1) =>
  along((t) => {
    const angle = (from + (to - from) * t) * Math.PI * 2;
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
  });

const bezier = (a: Dot, b: Dot, c: Dot, d: Dot) =>
  along((t) => {
    const u = 1 - t;
    const mix = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    return [mix(0), mix(1)];
  });

const ring = ([cx, cy]: Dot): Dot[] =>
  Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2;
    return [cx + JOINT * Math.cos(angle), cy + JOINT * Math.sin(angle)];
  });

const square = ([cx, cy]: Dot): Dot[] => {
  const [l, r, t, b] = [cx - JOINT, cx + JOINT, cy - JOINT, cy + JOINT];
  const corners: Dot[] = [[l, t], [r, t], [r, b], [l, b], [l, t]];
  return corners.slice(1).flatMap((corner, i) => line(corners[i], corner, 7).slice(1));
};

/** The lines without the dots that would lie inside a joint. */
const outside = (dots: readonly Dot[], joints: readonly Dot[]) =>
  dots.filter(([x, y]) => joints.every(([jx, jy]) => Math.max(Math.abs(x - jx), Math.abs(y - jy)) > JOINT + 3));

const KNOTS: readonly Dot[] = [[70, 110], [200, 50], [330, 110], [130, 200], [270, 200], [70, 290], [200, 350], [330, 290]];
const THREADS = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [3, 6], [4, 6], [4, 7], [5, 6], [6, 7], [0, 5], [2, 7]] as const;

const PEN = { start: [45, 325], end: [355, 72], left: [132, 48], right: [270, 356], bend: [255, 268] } satisfies Record<string, Dot>;

/** In the order of the services: pen curve, globe, box, network, people. */
export const DOT_SHAPES: readonly (readonly Dot[])[] = [
  [
    ...outside(
      [
        ...line(PEN.start, PEN.left),
        ...bezier(PEN.start, [100, 110], [232, 318], PEN.bend),
        ...bezier(PEN.bend, [272, 228], [330, 176], PEN.end),
        ...line(PEN.end, PEN.right),
      ],
      Object.values(PEN).filter((point) => point !== PEN.bend),
    ),
    ...square(PEN.start),
    ...square(PEN.end),
    ...ring(PEN.left),
    ...ring(PEN.right),
  ],
  [
    ...arc(200, 200, 160, 160),
    ...arc(200, 200, 62, 160),
    ...arc(200, 200, 122, 160),
    ...line([40, 200], [360, 200]),
    ...line([62, 120], [338, 120]),
    ...line([62, 280], [338, 280]),
    ...line([200, 40], [200, 360]),
  ],
  [
    ...lines([200, 40], [340, 120], [340, 280], [200, 360], [60, 280], [60, 120], [200, 40]),
    ...lines([60, 120], [200, 200], [340, 120]),
    ...line([200, 200], [200, 360]),
    ...lines([130, 80], [270, 160], [270, 320]),
    ...lines([270, 80], [130, 160], [130, 320]),
    ...lines([60, 200], [200, 280], [340, 200]),
  ],
  [
    ...outside(THREADS.flatMap(([a, b]) => line(KNOTS[a], KNOTS[b])), KNOTS),
    ...KNOTS.flatMap(ring),
  ],
  [
    ...arc(200, 130, 52, 52),
    ...arc(200, 320, 100, 108, 0.5, 1),
    ...line([100, 320], [300, 320]),
    ...arc(82, 170, 36, 36),
    ...arc(82, 312, 70, 82, 0.5, 0.75),
    ...arc(318, 170, 36, 36),
    ...arc(318, 312, 70, 82, 0.75, 1),
  ],
];
