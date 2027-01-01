---
tags: [frontend, stable]
updated: 2026-10-06
---

# Catalog — Hooks

Custom hooks in `src/hooks/`, grouped by domain.

## `hooks/animation/` — `#do-not-modify`

The hooks powering the [[animation-system]]. Consume them through the spring
components — don't call them directly unless extending the engine.

| Hook | File | Role |
|------|------|------|
| `useInViewRef` | `use-in-view-ref.ts` | IntersectionObserver ref for viewport detection |
| `useDynamicInView` | `use-dynamic-in-view.ts` | in-view detection with dynamic targets |
| `useLoopInView` | `use-loop-in-view.ts` | in-view tied to a render loop — takes any `RefObject<Element \| null>` |
| `useProgressTrigger` | `use-progress-trigger.ts` | scroll → 0–1 progress (powers `<SpringTrigger>` / `<ProgressTrigger>`); returns `progress` as a `RefObject<number>` — read `.current` |
| `useSpringTrigger` | `use-spring-trigger.ts` | scroll-driven spring logic |
| `useLoop` | `use-render-loop.ts` | subscribes a callback to the shared rAF ticker (`src/lib/animation/ticker.ts`) |
| `useResizeLoop` | `user-resize-loop.ts` | runs a callback when window width changes (via `useLoop`) |

## `hooks/smooth-scroll/`

| Hook | File | Role |
|------|------|------|
| `useScroll` | `use-scroll.ts` | Zustand store for Lenis + scroll state — see [[smooth-scroll]] |

## `hooks/` (root)

| Hook | File | Role |
|------|------|------|
| `useWindowWidth` / `useWindowHeight` / `useWindowSize` | `use-window-size.ts` | SSR-safe window dimensions — all three share **one** debounced (300 ms) `resize` listener via a `useSyncExternalStore` store |
| `useMotionOff` | `use-motion-off.ts` | `true` under reduced motion **or** on the robot form, correct on the first render. Every looping spring reads it (`loop: !motionOff`) — see [[animation-system]] → Loops |
| `useGrowOnce` | `use-grow-once.ts` | A 0 → 1 spring that runs the first time its box is seen; rests at 1, so the served page is complete |
| `useLit` | `use-lit.ts` | True while a mouse or the keyboard is on an element |
| `useMagnet` | `use-magnet.ts` | An element leans towards the mouse and springs back; `outer` for the element, `inner` for its words. Mouse only, off when `useMotionOff` |
| `useScrollLock` | `use-scroll-lock.ts` | Locks the page (Lenis + native) while a flag is true — one-screen layouts, menus, modals. See [[smooth-scroll]] |
| `useAdaptiveGrid` | `use-adaptive-grid.ts` | Scales the root `<html>` font-size up while the viewport exceeds `baseWidth` — powers `<AdaptiveGrid>`, see [[components/common]] |

> [!note] Shared render loop
> Loop-based hooks (`useLoop`, `useResizeLoop`, `useLoopInView`, the trigger
> hooks) all subscribe to the single app-wide ticker in `src/lib/animation/ticker.ts`
> rather than each starting their own `requestAnimationFrame`. See
> [[animation-system]]. The ticker is **not** `#do-not-modify`.

## Adding a hook

Place it under `hooks/<domain>/`. Data-fetching logic belongs in hooks, not in
presentational components. Use [[templates/hook-note]] to document it here.

## `useHydrated`

`src/hooks/use-hydrated.ts` — false in the served HTML and while hydrating, true
right after. For labels or attributes that depend on the visitor's device.

## Related

[[animation-system]] · [[smooth-scroll]] · [[utils]]
