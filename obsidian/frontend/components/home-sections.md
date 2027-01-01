---
tags: [frontend, components, home]
updated: 2026-12-31
---

# Page sections and shared UI

`src/views/home.tsx` and `src/views/about.tsx` list their sections in order; each
is one file in `home-sections/` or `about-sections/`. Copy lives in
`src/data/home.ts` and `src/data/about.ts`.

## On every page (`src/components/site/`)

`Header` (`current` marks the page in the menu; black logo), `HeaderBar`,
`MegaPanel`, `MobileMenu`, `Footer`. Links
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

Shared between home and About: `HeroPicture`. `Numbers` is on About only and
`Nepal` on Outsourcing only: the owner took both off the home page.

## The home page's order

Hero, Pledge, Services, Work, Quote, Industries, Moves, Why, Insights, Faq, Contact: what we
do, then proof, then how we work. The owner removed "Business as usual", "Why Nepal", "The
numbers" and the team section from it.

- `Industries` + `IndustryList`: five fields, each linking to the project that proves it. On wide
  screens one picture follows the mouse or keyboard; on phones each row has its own.
- `Why` + `WhyCard` + `why-pictures.tsx`: four promises, each with a picture that builds itself once
  (`useGrowOnce`, which also drives `NumberCard`).
- `Testimonials` (`components/ui/`, home and Clients): white cards, each opened by a large blue quote mark.
  The quote text in the data has no quote marks. A whole blue card was turned down.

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
| `ButtonLink` | Pill link to a page or section; `primary` / `secondary` / `white`, `small`. Leans to the mouse, fills with colour |
| `Circuit` | The brand guideline's circuit pattern; `drawn` 0 to 1 draws the lines from their dots |
| `Fill`, `useFill` | The colour that rises through a mega menu row; `data-lit:` colours its words |
| `ButtonHem` | The button hover: the button keeps its colour and a thin circuit border slides up along its lower edge. Two louder versions (a black fill, circuit lines at both ends) were turned down |
| `useLit` | True while a mouse or the keyboard is on an element; `useFill` and the buttons use it |
| `TestimonialAuthor` | Photo, name, role and the company's small grey logo at the card's lower right |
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

The logo is about half the page wide and stays inside the first screen. `Invite` has
its own crop, `invite.webp`, with the bigger crystal.

Returning visitors get the still, then the loop after the page has loaded. To see
the film again, delete `stIntro` from the browser's local storage.

## Clients marquee

`ClientMarquee` runs the logos of `promise.clients` past at 55 px a second and brakes to a
stop under the mouse or a finger. `ClientLogo` is grey at rest; on hover its own colours run
in from the left. The second list is a hidden copy that closes the loop. Reduced motion and
robots get a plain row.

The logos are cut out of the owner's screenshots (`sumo-studio/design/clients/logos/`, with
the script); white lettering became each brand's dark colour, as the page is white. Replace
them with the clients' own files for light grounds when those arrive. `size` in
`data/home.ts` evens out how big they look.

## Services: scroll and dots

`ServicePicker` lets scrolling pick the service; clicking a name scrolls to its stretch.

- **`pinned:` screens** (64rem wide and 44rem tall): the section stands still
  (`position: sticky`) inside a track of `--services-height`. The page's own scrolling is
  never blocked, unlike the scroll lock on cms.sumoworld.com.np, which this follows.
- **Smaller windows:** the drawing stays on top while the list runs under it.
- `ServiceDots` draws everything as one `<path>` of dots, rings and squares included, with no
  box behind it. `DotFlight` gives each dot a near place in the next drawing
  (`dot-shapes.ts`) and moves it on a spring without bounce that keeps its speed, so fast
  scrolling bends the way instead of stopping it. A sixth service needs a sixth shape there,
  and a drawing in `service-drawings.tsx` (still used on the services pages).

## Work cards

Used on the home page and `/work`.

- `WorkFilter`: one line slides to the picked tab.
- `WorkCards`: cards that go fade, cards that stay glide to their new place
  (`WorkSlot`), new ones rise, and the list's height follows. A card alone fills the row.
- `useCardHover`: the picture comes closer; the arrow turns in a blue disc. No "View" disc
  at the mouse (tried, the owner turned it down).

## Four moves

`MovesStage` reads the film's time: eight petals, four seconds each, two per move.
The step buttons seek the film. Robots get all four moves as a plain list.
Three sizes: phone, desktop, and `-large` (2160 px) for sharp screens.

The petals are the owner's glass picture (not 3D, which they turned down), lit by a
soft glow; the frame has room around the logo so the glow can fade out.

Both films are drawn from scenes kept in `sumo-studio/design/` (`hero/source`,
`four-moves/source`; each has a README). Draw them again rather than enlarge them.

## Header logo

`HeaderLogo` shows `logo-black.svg`. With a mouse, `LogoMotion` replaces it once the
page is quiet: on hover the mark turns and its petals open in colour; the name stays still
and black. It does not lean to the mouse like the buttons and menu items (owner's choice).

## Page transition

`Curtain` (mounted by `PageTurn` in the root layout, 2 s after the first load)
rises, names the next page, and lifts once the new page is there. Its ground is
`--curtain` (#1c1d20, the footer's black), its lines `--curtain-line` (#455ce9).

- `SiteLink` asks `turnTo(href)` (`lib/page-turn.ts`); while the curtain is not
  ready, or with reduced motion, links open as usual. Code that navigates should ask too.
- The name comes from `lib/routes.ts`. Browser Back skips the curtain.
- Timers push and lift it even if a spring stalls: nobody gets stuck behind it.

## Mega menu

Services and Work open one; the lists are built in `data/menu.ts` from the
services and projects, so a new entry appears by itself.

- `HeaderBar` holds what is open. Hover opens it; the chevron button does the same
  for keyboard and touch; Escape, a link, or leaving closes it.
- `MegaPanel` lies behind the header, so the bar looks like part of it. Its code
  loads when the pointer or focus first reaches the menu (phones never load it).
- All items' details lie on top of each other, only the picked one visible, so the panel's
  height never changes; `min-h-98` makes Services and Work equally tall.
- The sheet is `--mega` (#1c1d20) with `--mega-line` (#455ce9) for the pattern and
  `--mega-band` under the quick links, so the bar turns white while a menu is open
  (`group-data-menu-open/header:`). Pointing at the logo closes the menu.
  The `small` `ButtonLink` fills with white there; its usual dark fill would vanish.
- A page whose top is `isolate` needs `has-[[data-menu-open]]:z-30`, or the next
  section covers the open panel.

## Mobile menu

The services are listed in two columns under "Services".

A native `<dialog>` with `showModal()`, so it is in the browser's top layer and
needs no portal. Links scroll after the page is unlocked. See [[mobile-menus]].

Related: [[design-system]] · [[robot-form]] · [[decisions-log]] (ADR-0031)

## Why Nepal, numbers, testimonials

- `WorkingDay` + `TwoCities`: one 18-second day. The sun moves from Kathmandu to New York,
  each city wakes in its office hours, the red line and both clocks follow. Still under
  reduced motion and in the robot form.
- `Numbers`: `NumberCard` counts up under a picture showing the same amount
  (`number-pictures.tsx`). The client picture is the logo's eight petals, so it only
  fits while there are eight clients. The owner still has to confirm the numbers.
- `data/testimonials.ts`: real quotes, each one unbroken stretch, never reworded, checked against the
  originals. They are about Zoyace Shrestha in person, and the line above the cards says so.
  Versions that name SumoTech wait for approval: `sumo-studio/design/clients/testimonial-requests.md`. Used on home and Clients.
- `Founders` (About): the whole photo of Rajendra and Sarmila, without words, at the owner's
  request. It replaced the "Why we started" placeholder and the row of cut-out portraits.
- `data/team.ts`: names, roles and square portraits, used by Our people, Outsourcing, `Why` and the
  structured data. Portrait sources: `sumo-studio/design/team/`.
- No prayer flags: the owner turned them down.
- Nebraska Water, Energy and Environment: its pictures come from
  `sumo-studio/design/clients/dwee/make.mjs`, which frames screenshots of the live site.
  The former "Nebraska Environment and Energy" entry is this department, so it counts once.
- `Project.award` puts a gold label with a medal (`AwardTag`) on the work card and at the top of
  the project page.
