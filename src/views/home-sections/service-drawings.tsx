import type { ReactNode } from "react";

const KNOTS = [[70, 110], [200, 50], [330, 110], [130, 200], [270, 200], [70, 290], [200, 350], [330, 290]] as const;
const THREADS = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [3, 6], [4, 6], [4, 7], [5, 6], [6, 7], [0, 5], [2, 7]] as const;

const Drawing = ({ children, box = "0 0 400 400" }: { children: ReactNode; box?: string }) => (
  <svg viewBox={box} fill="none" className="size-full text-drawing" focusable="false">{children}</svg>
);

const Dots = ({ children }: { children: ReactNode }) => (
  <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 8">{children}</g>
);

const Joints = ({ children }: { children: ReactNode }) => (
  <g className="fill-drawing-ground" stroke="currentColor" strokeWidth="4">{children}</g>
);

/** Dotted drawings, in the order of the services: curve, globe, box, network, people. */
export const SERVICE_DRAWINGS: readonly ReactNode[] = [
  <Drawing key="curve" box="0 0 520 460">
    <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 9">
      <path d="M60 390C130 110 300 380 330 320S420 200 460 70" />
      <path d="M60 390L170 40" />
      <path d="M460 70L350 430" />
    </g>
    <Joints>
      <rect x="42" y="372" width="36" height="36" rx="4" />
      <rect x="442" y="52" width="36" height="36" rx="4" />
      <circle cx="170" cy="40" r="16" />
      <circle cx="350" cy="430" r="16" />
    </Joints>
  </Drawing>,
  <Drawing key="globe">
    <Dots>
      <circle cx="200" cy="200" r="160" />
      <ellipse cx="200" cy="200" rx="62" ry="160" />
      <ellipse cx="200" cy="200" rx="122" ry="160" />
      <path d="M40 200H360M62 120H338M62 280H338M200 40V360" />
    </Dots>
  </Drawing>,
  <Drawing key="box">
    <Dots>
      <path d="M200 40L340 120V280L200 360L60 280V120Z" />
      <path d="M60 120L200 200L340 120M200 200V360" />
      <path d="M130 80L270 160V320M270 80L130 160V320M60 200L200 280L340 200" />
    </Dots>
  </Drawing>,
  <Drawing key="network">
    <Dots>
      {THREADS.map(([a, b]) => <path key={`${a}-${b}`} d={`M${KNOTS[a].join(" ")}L${KNOTS[b].join(" ")}`} />)}
    </Dots>
    <Joints>
      {KNOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="15" />)}
    </Joints>
  </Drawing>,
  <Drawing key="people">
    <Dots>
      <circle cx="200" cy="130" r="52" />
      <path d="M100 320C100 240 145 212 200 212S300 240 300 320Z" />
      <circle cx="82" cy="170" r="36" />
      <path d="M12 312C12 252 42 230 82 230" />
      <circle cx="318" cy="170" r="36" />
      <path d="M388 312C388 252 358 230 318 230" />
    </Dots>
  </Drawing>,
];
