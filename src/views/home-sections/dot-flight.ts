import { DOT_SHAPES, type Dot } from "./dot-shapes";

/** Every shape is drawn by the same number of dots; a small shape has some lying on top of each other. */
const COUNT = Math.max(...DOT_SHAPES.map((dots) => dots.length));
/** How eagerly a dot follows its place, per second: it is there after about a second. */
const PULL = 6.5;
const PASSES = 6;

const place = (dots: readonly Dot[]): Float32Array => {
  const out = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) out.set(dots[Math.floor((i * dots.length) / COUNT)], i * 2);
  return out;
};

/** Swaps places until every dot has one close by: no dot crosses the whole drawing. */
const settle = (at: Float32Array, goal: Float32Array) => {
  for (let pass = 0, better = true; better && pass < PASSES; pass++) {
    better = false;
    for (let a = 0; a < COUNT * 2; a += 2) {
      for (let b = a + 2; b < COUNT * 2; b += 2) {
        // Shorter in sum of squares when the two swap places.
        const gain = (at[a] - at[b]) * (goal[a] - goal[b]) + (at[a + 1] - at[b + 1]) * (goal[a + 1] - goal[b + 1]);
        if (gain > -0.01) continue;
        [goal[a], goal[b]] = [goal[b], goal[a]];
        [goal[a + 1], goal[b + 1]] = [goal[b + 1], goal[a + 1]];
        better = true;
      }
    }
  }
  return goal;
};

/** All dots as one path: each is a line of no length with round ends, so one attribute changes per frame. */
const draw = (at: Float32Array) => {
  let path = "";
  for (let i = 0; i < at.length; i += 2) path += `M${at[i].toFixed(2)} ${at[i + 1].toFixed(2)}h.01`;
  return path;
};

export const drawShape = (shape: number) => draw(place(DOT_SHAPES[shape]));

/**
 * The dots on their way to a shape. Each hangs on its own spring without
 * bounce, which keeps its speed when the goal changes halfway: fast
 * scrolling bends their way instead of stopping them.
 */
export class DotFlight {
  private at: Float32Array;
  private goal: Float32Array;
  private speed = new Float32Array(COUNT * 2);
  moving = false;

  constructor(shape: number) {
    this.at = place(DOT_SHAPES[shape]);
    this.goal = this.at.slice();
  }

  aim(shape: number) {
    this.goal = settle(this.at, place(DOT_SHAPES[shape]));
    this.moving = true;
  }

  /** Goes on by `dt` seconds and returns the drawing. */
  step(dt: number): string {
    const { at, goal, speed } = this;
    const fade = Math.exp(-PULL * dt);
    let far = 0;
    for (let i = 0; i < at.length; i++) {
      // The exact path of a critically damped spring, so every screen rate looks the same.
      const gap = at[i] - goal[i];
      const push = speed[i] + PULL * gap;
      at[i] = goal[i] + (gap + push * dt) * fade;
      speed[i] = (speed[i] - PULL * push * dt) * fade;
      far = Math.max(far, Math.abs(gap), Math.abs(speed[i]));
    }
    if (far < 0.05) {
      at.set(goal);
      speed.fill(0);
      this.moving = false;
    }
    return draw(at);
  }
}
