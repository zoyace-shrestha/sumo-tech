---
tags: [frontend, components, home]
updated: 2026-12-31
---

# Page sections and shared UI

`src/views/home.tsx` and `src/views/about.tsx` list their sections in order; each
is one file in `home-sections/` or `about-sections/`. Copy lives in
`src/data/home.ts` and `src/data/about.ts`.

## On every page (`src/components/site/`)

`Header` (`current` marks the page in the menu), `MobileMenu`, `Footer`. Links
come from `src/data/navigation.ts` and are absolute (`/#work`).

Inner pages are built from:

| Component | For |
|---|---|
| `PageShell` | Header, `<main>`, footer and the robot form; every inner view starts here |
| `PageTop`, `PageIntro`, `SkyTop` | The blue top with back link, headline and text |
| `Invite` | The closing card with the crystal |
| `NextBand` | "Next project" / "Next service" link |
| `FaqList` | Questions as native `<details>` |
| `SideNav` | List of a page's parts; marks the one being read |
| `ContactForm` | The brief form (home and Contact); success opens `/message-sent` |

Shared between home and About: `Numbers`, `Portraits`, `HeroPicture`.

## Pages and their copy

| Pages | Views | Copy |
|---|---|---|
| `/services`, `/services/[slug]` | `views/services/` | `data/services.ts` |
| `/outsourcing` | `views/outsourcing.tsx` | `data/outsourcing.ts` |
| `/work`, `/work/[slug]` | `views/work/` | `data/projects.ts` |
| `/clients`, `/our-people` | `views/clients.tsx`, `views/our-people.tsx` | `data/people.ts` |
| `/insights`, `/insights/[slug]` | `views/insights/` | `data/insights.ts` |
| `/faq`, `/contact`, `/message-sent` | same names in `views/` | `data/support.ts` |
| `/privacy-policy`, `/terms-and-conditions` | `views/legal/` | `data/mocks/legal.ts` |

**To add a project, service or article,** add an entry to its data file; the
page, the lists, the sitemap and the robot form follow. A post without
`article` is listed as "Coming soon". **A whole new page** also needs an entry in
`lib/routes.ts`, `views/robot-pages.tsx` and the `matcher` in `src/proxy.ts`.

## Shared UI (`src/components/ui/`)

| Component | For |
|---|---|
| `Section` | A `<section>` with gutter, spacing and optional dark ground |
| `Headline` | Heading with a plain start and an emphasised end; `split` breaks between them |
| `ButtonLink` | Pill link to a page or section; `primary` / `secondary`, `small` |
| `SiteLink` | Every text link to a page or section (keeps Back working) |
| `Reveal` | Spring entrance when scrolled into view; `order` staggers |
| `Point` | Title and text in a list |
| `TextLink` | Small blue link with an arrow; `back` points left |
| `Steps` | Numbered steps in a row |
| `SplitSection`, `LineList` | Headline on the left, ruled list on the right |
| `Tag` | Small pill label |

## The opening film

State is `useIntro` in `intro.ts`: `still → intro → reveal → loop`.

1. `INTRO_SCRIPT` sets `html[data-intro]` before first paint for a first visit
   (not with a hash, reduced motion, data saver or a slow line).
2. `HeroFilm` plays the film; scrolling, touching, typing or "Skip intro" ends it.
   The button is in the served HTML and shown by the `intro:` variant, so it does
   not wait for the scripts (it is the first screen's largest paint on a phone).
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
