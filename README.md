# SumoTech website

The website of SumoTech (Sumo Technology), a software design and development
studio in Kathmandu. Built with Next.js 16, React 19 and Tailwind CSS 4.

Pages so far: home, About and the privacy policy.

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
| Any words, links, projects or questions on the home page | `src/data/home.ts` |
| Any words on the About page | `src/data/about.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Site name, search description, address | `src/lib/site.ts` |
| Colours, text sizes, spacing | `src/app/globals.css` |
| One part of a page | `src/views/home-sections/`, `src/views/about-sections/` |
| Pictures and films | `public/assets/` |
| Privacy policy text | `src/data/mocks/legal.ts` |

## Before you launch

These are stand-ins and are visible on the page:

- [ ] The four numbers (`00+`, `00%`)
- [ ] The client quote, name, role and photo
- [ ] Five of the six answers under "Questions, answered."
- [ ] The five team photos (home and About)
- [ ] About: why you started, the founder's name and photo
- [ ] The three articles: they have titles, but no pages to open yet

These need a decision or an account:

- [ ] **Where contact messages go.** Set `CONTACT_ENDPOINT` to an address that
      accepts JSON (a form inbox, a CRM or a webhook). Until then the live site
      tells visitors that the message could not be sent, so none is lost silently.
- [ ] **The web address.** Set `NEXT_PUBLIC_SITE_URL` once the domain is chosen.
- [ ] An email address, social links and terms page for the footer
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
`obsidian/README.md`. The decisions specific to this site are ADR-0031 in
`obsidian/meta/decisions-log.md`. The project was cut from
[next16-claude-starter](https://github.com/textura-agency/next16-claude-starter).
