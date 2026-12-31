---
tags: [frontend, components, home]
updated: 2026-12-30
---

# Home page sections and shared UI

`src/views/home.tsx` lists the sections in order; each is one file in
`src/views/home-sections/`. Copy lives in `src/data/home.ts`.

## Shared UI (`src/components/ui/`)

| Component | For |
|---|---|
| `Section` | A `<section>` with gutter, spacing and optional dark ground |
| `Headline` | Heading with a plain start and an emphasised end; `split` breaks between them |
| `ButtonLink` | Pill link to a section; `primary` / `secondary`, `small` |
| `SectionLink` | Text link to a section of the page (keeps Back working) |
| `Reveal` | Spring entrance when scrolled into view; `order` staggers |
| `Point` | Title and text in a list |

## The opening film

State is `useIntro` in `intro.ts`: `still → intro → reveal → loop`.

1. `INTRO_SCRIPT` sets `html[data-intro]` before first paint for a first visit
   (not with a hash, reduced motion, data saver or a slow line).
2. `HeroFilm` plays the film; scrolling, touching, typing or "Skip intro" ends it.
3. At 8.25 s the copy enters (`Rise`, `HeroTitle`); at the end the loop takes over.

Returning visitors get the still, then the loop after the page has loaded. To see
the film again, delete `stIntro` from the browser's local storage.

## Four moves

`MovesStage` reads the film's time: eight petals, four seconds each, two per move.
The step buttons seek the film. Robots get all four moves as a plain list.

## Mobile menu

A native `<dialog>` with `showModal()`, so it is in the browser's top layer and
needs no portal. Links scroll after the page is unlocked. See [[mobile-menus]].

Related: [[design-system]] · [[robot-form]] · [[decisions-log]] (ADR-0031)
