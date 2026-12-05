# Progress

> Last updated: 2026-11-29
>
> Legend: ✅ done · 🔄 in progress · ⬜ not started

Scope and behaviour are in [SPEC.md](SPEC.md); working rules in [CONVENTIONS.md](CONVENTIONS.md).

## P0 · Foundation

| #   | Step                                                      | Branch                  | Status |
| --- | --------------------------------------------------------- | ----------------------- | ------ |
| 1   | Tailor the monorepo: drop the sample package and database | `chore/tailor-template` | ✅     |
| 2   | `@numero/core` calculations and ADR 0001                  | `feat/core`             | ✅     |
| 3   | Next.js app shell: locales, themes, Sen UI                | `feat/web-shell`        | ✅     |
| 4   | Browser CI job: Playwright and axe                        | `ci/browser`            | ✅     |

At the end of P0: 40 tests in `@numero/core` (100 % coverage), 9 unit and component tests in
`apps/web`, and 21 browser tests (desktop and phone, axe in light and dark).

## P1 · Report and share image

| #   | Step                                                   | Branch             | Status |
| --- | ------------------------------------------------------ | ------------------ | ------ |
| 1   | Input form, kept in `sessionStorage`                   | `feat/input-form`  | ✅     |
| 2   | Report page: seven numbers with their working          | `feat/report`      | ✅     |
| 3   | Content for 12 numbers and 8 arrows, `docs/CONTENT.md` | `feat/content`     | ✅     |
| 4   | Birth chart and arrows on the report                   | `feat/birth-chart` | ✅     |
| 5   | Share image (Canvas 2D, 1080×1350)                     | `feat/share-image` | ✅     |
| 6   | Privacy end-to-end test, axe on a full report          | `test/privacy`     | ✅     |

At the end of P1: 50 unit and component tests in `apps/web`, and 43 browser tests. The privacy
test records every request while a person fills the form, opens the report, downloads the image
and switches language, and checks that no URL or body holds the name or the date in any form.

## P2 · Content pages, SEO, release

| #   | Step                                                             | Branch              | Status |
| --- | ---------------------------------------------------------------- | ------------------- | ------ |
| 1   | Number pages (24 static), share link, links from home and report | `feat/number-pages` | ✅     |
| 2   | About page and footer                                            | `feat/about-page`   | ✅     |
| 3   | Metadata, hreflang, sitemap, robots, Open Graph images           | `feat/seo`          | ✅     |
| 4   | Icon, Vercel build settings, README, Lighthouse                  | `docs/release`      | ✅     |
| 5   | Production deployment on Vercel                                  |                     | ⬜     |

At the end of P2: 60 unit and component tests in `apps/web`, 69 browser tests. Lighthouse 13 on a
local production build (mobile): performance 96–99, accessibility 100, best practices 100, SEO
100 on the home, number and about pages; the report is `noindex` by design.

## Decisions

| Decision                                      | Reason                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| No database or server-side storage in the MVP | Names and birth dates stay in the browser; every page is static                      |
| `next-themes` for light and dark              | Sets `data-theme` before the first paint on static pages, so the theme never flashes |
| One interpretation per number                 | 24 articles (12 numbers × 2 locales) instead of 168 keeps the content reviewable     |
| Native date input                             | A picker on phones and accessible out of the box; the browser sets the day order     |
| Share image shows the five core numbers       | Personal year and month with the birthday narrow the date down; they also go stale   |
| Open Graph images rendered at build time      | No runtime image work; Be Vietnam Pro covers Vietnamese marks the default font lacks |
| Input kept in `sessionStorage`, memory backup | Gone when the tab closes; the copy in memory covers browsers that block storage      |

## Proposed for Sen UI

| Component                            | Used for                                                              |
| ------------------------------------ | --------------------------------------------------------------------- |
| Toggle button group (`aria-pressed`) | Theme switch in the header; built from `Button` in `apps/web` for now |
| Stat card (label, large value, text) | Numbers on the report (`NumberCard`)                                  |

## Issues

| Issue                                                         | Resolution                                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| axe now and then reported low contrast on the theme button    | It measured during the colour transition after hydration; the test now waits   |
| Bold Vietnamese letters rendered regular in Open Graph images | Each font subset is registered as its own family, so fallback keeps the weight |
