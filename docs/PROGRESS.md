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

⬜ Not started.

## P2 · Content pages, SEO, release

⬜ Not started.

## Decisions

| Decision                                      | Reason                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| No database or server-side storage in the MVP | Names and birth dates stay in the browser; every page is static                      |
| `next-themes` for light and dark              | Sets `data-theme` before the first paint on static pages, so the theme never flashes |
| One interpretation per number                 | 24 articles (12 numbers × 2 locales) instead of 168 keeps the content reviewable     |

## Proposed for Sen UI

| Component                            | Used for                                                              |
| ------------------------------------ | --------------------------------------------------------------------- |
| Toggle button group (`aria-pressed`) | Theme switch in the header; built from `Button` in `apps/web` for now |

## Issues

None yet.
