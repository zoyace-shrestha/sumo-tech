# SumoTech website

The website of SumoTech (Sumo Technology), a software design and development
studio in Kathmandu. Built with Next.js 16, React 19 and Tailwind CSS 4.

Every page of the design is built: home, services (and one page per service),
outsourcing, work (and one page per project), clients, about, our people,
insights (and the article), questions, contact, message sent, the privacy policy,
the terms and the "page not found" page.

## See it on your computer

You need Node 22.13 or newer and Yarn. Run these one at a time in this folder:

```bash
yarn install
```

```bash
cp .env.example .env
```

```bash
yarn dev
```

Then open <http://localhost:3000>. The page updates as you save a file.

## Where things are

| To change | Open |
|---|---|
| Words on the home page | `src/data/home.ts` |
| Services | `src/data/services.ts` |
| Outsourcing | `src/data/outsourcing.ts` |
| Projects | `src/data/projects.ts` |
| Clients, quotes and the team | `src/data/people.ts` |
| Articles | `src/data/insights.ts` |
| Questions, contact and message sent | `src/data/support.ts` |
| Any words on the About page | `src/data/about.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Site name, search description, address | `src/lib/site.ts` |
| Colours, text sizes, spacing | `src/app/globals.css` |
| How a page looks | `src/views/` |
| Pictures and films | `public/assets/` |
| Privacy policy and terms text | `src/data/mocks/legal.ts` |

## Before you launch

These are stand-ins and are visible on the page:

- [ ] Confirm the four numbers (`numbers` in `src/data/home.ts`) and the full name of the gold awards
- [ ] Ask Brian Harris and Bob Crisler whether their words may be used (`src/data/testimonials.ts`)
- [ ] Original (larger) photos of Rajendra and Sarmila, if there are any
- [ ] Terms: responsibility and governing law are empty, and a lawyer should read the page
- [ ] Six articles are titles marked "Coming soon"

These were written from the approved page text. Please confirm they are true:

- [ ] The answers on the questions page and the service pages
- [ ] The year, role and location on each project

These are left out until you have them:

- [ ] A result for each project (`result` in `src/data/projects.ts`)
- [ ] Sharper project pictures; today's are cut from the design
- [ ] Open jobs, and a newsletter form (it needs a mailing service)

These need a decision or an account:

- [ ] **Where contact messages go.** Set `CONTACT_ENDPOINT` to an address that
      accepts JSON (a form inbox, a CRM or a webhook). Until then the live site
      tells visitors that the message could not be sent, so none is lost silently.
- [ ] **The web address.** Set `NEXT_PUBLIC_SITE_URL` once the domain is chosen.
- [ ] An email address, phone number and social links
- [ ] Have someone read the privacy policy, and update it if you add analytics
- [ ] Open the site on a real iPhone and a real Android phone

## Checks

```bash
yarn lint
```

```bash
yarn verify
```

```bash
yarn build
```

More tools (speed, accessibility, search, Safari) are in `tools/qa/README.md`.

## Notes for developers

The project's documentation is the `obsidian/` folder; start at
`obsidian/README.md`. The decisions specific to this site are ADR-0031 to 0033 in
`obsidian/meta/decisions-log.md`. The project was cut from
[next16-claude-starter](https://github.com/textura-agency/next16-claude-starter).
