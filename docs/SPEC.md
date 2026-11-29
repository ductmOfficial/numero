# Numero: specification

Source of truth for scope and behaviour. Change it in the same pull request as the code it
describes. Calculation choices live in `docs/adr/`.

## 1. Goal and users

People curious about Pythagorean numerology ("thần số học") enter a full name and a birth date
and get a clear, good-looking report that shows how every number was worked out, and a share
image. Everything is calculated in the browser; no personal data reaches a server.

| Screen      | Question it answers                                                    |
| ----------- | ---------------------------------------------------------------------- |
| Home        | How do I start?                                                        |
| Report      | What are my numbers, and how were they worked out?                     |
| Number page | What does number _n_ mean?                                             |
| About       | Which method is used, how seriously to take it, where does my data go? |

## 2. Scope

| Level        | Contents                                                                                                                                                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MVP          | Seven numbers: Life Path, Expression, Soul Urge, Personality, Birthday, Personal Year, Personal Month. Birth chart (3×3 grid) with full and empty arrows. Report page, 12 number pages, share image, Vietnamese and English, light and dark themes |
| Should have  | Compare two people · Saved profiles on the device (`localStorage`) · Method switches in the UI · Interpretation per number × indicator pair                                                                                                        |
| Later        | Attitude, Maturity, Pinnacles, combined name + date chart · Accounts and sync · Personalised AI interpretation                                                                                                                                     |
| Out of scope | Decisive advice on health, money or relationships · Predictions · Analytics that identify people                                                                                                                                                   |

Each number (1–9, 11, 22, 33) has one interpretation shared by every indicator; each indicator
adds a one-line introduction. This keeps the content to 24 articles (12 numbers × 2 locales).

## 3. MVP features and definition of done

| Feature            | Done when                                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@numero/core`     | Every hand-worked example in ADR 0001 is a test; coverage > 95 % enforced in CI; an exhaustive test over every date 1900-01-01 – 2100-12-31 yields a value in {1–9, 11, 22, 33}                    |
| Name normalisation | `"Đặng Thị Thủy"` → `DANGTHITHUY`; non-letters dropped; tests for `đ`/`Đ`, precomposed and combining marks                                                                                         |
| Y rule             | `yRule: "vowel" \| "consonant"`, default `"vowel"`, each value tested                                                                                                                              |
| Method             | `method: "total" \| "reduce-parts"`, default `"total"`, each value tested                                                                                                                          |
| Form               | Name must contain a letter; date between 1900-01-01 and today; accessible error messages; component tests                                                                                          |
| Report             | Seven numbers, each with its working; grid and arrows; disclaimer always visible; E2E checks the numbers for a fixture person                                                                      |
| Privacy            | E2E intercepts every request and asserts no URL or body contains the name or the date; input kept only in `sessionStorage`                                                                         |
| Share image        | Drawn with Canvas 2D on the client, 1080×1350, core numbers only: no name, no date, no digit counts (they narrow down the date). Download, plus Web Share where available; E2E checks the download |
| Number pages       | 12 × 2 statically generated pages with metadata, `hreflang`, static Open Graph image (`next/og` at build time); listed in the sitemap                                                              |
| Quality            | axe reports no violations on every page in both themes; Lighthouse SEO and accessibility ≥ 95                                                                                                      |

## 4. Screens

| Route                   | Contents                                                                                                                                |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                     | Redirects to `/vi`                                                                                                                      |
| `/[locale]`             | Short introduction, form, links to the 12 numbers                                                                                       |
| `/[locale]/report`      | Seven numbers with working, grid and arrows, personal year and month, share image, edit input, disclaimer. `noindex`                    |
| `/[locale]/numbers/[n]` | Meaning, strengths, things to watch, which indicators can produce it. "I'm a _n_" shares this page's link, which holds no personal data |
| `/[locale]/about`       | Method, Y rule, privacy, disclaimer                                                                                                     |
| 404                     | Localised                                                                                                                               |

The header switches language and theme. Route slugs are English in both locales.

## 5. Data model

No database.

| Type                                               | Fields                                                                 |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| `PersonInput`                                      | `fullName: string`, `birthDate: string` (`YYYY-MM-DD`)                 |
| `CalcOptions`                                      | `yRule: "vowel" \| "consonant"`, `method: "total" \| "reduce-parts"`   |
| `NumberReading`                                    | `value: 1–9 \| 11 \| 22 \| 33`, `working: string`                      |
| `BirthChart`                                       | `counts: Record<1–9, number>`, `fullArrows`, `emptyArrows`, `missing`  |
| `Report`                                           | Seven `NumberReading`s and a `BirthChart`                              |
| `NumberMeaning`                                    | `title`, `summary`, `strengths[]`, `cautions[]`, per locale and number |
| `sessionStorage["numero.input.v1"]`                | One `PersonInput`; gone when the tab closes                            |
| `localStorage["numero.profiles.v1"]` (should have) | `{ id: uuid, label, ...PersonInput }[]`                                |

All numeric values are integers.

## 6. Tech stack

| Choice                             | Version                  | Why                                                                  |
| ---------------------------------- | ------------------------ | -------------------------------------------------------------------- |
| Node, pnpm, Turborepo              | 24, 12.14.0, 2.11.9      | Template                                                             |
| TypeScript                         | ~6.0.3                   | Template                                                             |
| Next.js App Router                 | 16.4.6                   | Static generation for content pages                                  |
| React                              | 19.3.1                   | Matches Next.js                                                      |
| Tailwind CSS                       | 4.3.5                    | Pairs with Sen UI                                                    |
| Sen UI (`@ductmofficial/sen-ui`)   | 0.5.0                    | Shared components; gaps go to "Proposed for Sen UI" in `PROGRESS.md` |
| Vitest, Testing Library            | 5.0.5                    | Template                                                             |
| Playwright, `@axe-core/playwright` | 1.65.1, 4.14.0           | E2E and accessibility                                                |
| i18n                               | Typed dictionaries       | No extra dependency                                                  |
| Content                            | Typed TypeScript objects | Completeness is testable                                             |
| Share image                        | Canvas 2D                | No dependency, nothing leaves the browser                            |
| Open Graph                         | `next/og`                | Built in; build-time only                                            |
| Hosting                            | Vercel, Node 24.x        | Static output plus build-time images                                 |

New dependencies are pinned to exact versions. The template's sample `@repo/ui` package and the
PostgreSQL Compose file are removed.

## 7. Repository layout

```
apps/web              Next.js: routes, UI, content (content/), share image, OG images
packages/core         @numero/core: pure TypeScript, no dependencies, not published
packages/eslint-config · prettier-config · typescript-config
```

## 8. Phases (about 18 hours at 3–5 hours a week)

| Phase | Work                                                                                                                          | Hours | Done when                                                 |
| ----- | ----------------------------------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------- |
| P0    | Repository from the template and ruleset; `@numero/core` and ADR 0001; Next.js shell (locales, theme, Sen UI); Browser CI job | 6     | CI green; core coverage > 95 %; `/vi` and `/en` pass axe  |
| P1    | Form, report, grid and arrows; content for 12 numbers and 8 arrows; share image; privacy E2E                                  | 7     | Section 3 met for the report; Vietnamese content reviewed |
| P2    | Number pages, about page, metadata, `hreflang`, sitemap, robots, OG images, Lighthouse, README; deployment                    | 5     | Lighthouse ≥ 95; production live                          |

## 9. Testing and quality

- Core: hand-worked examples from ADR 0001, the exhaustive date test, one test per option value.
- Web: component tests for the form and report; a test that every number and arrow has content
  in both locales.
- E2E: input to report, language switch, image download, request interception for privacy, axe
  in both themes.
- CI: format, lint (`--max-warnings=0`), typecheck, `test:coverage`, build, Browser.

## 10. Risks, legal, privacy

| Risk                           | Mitigation                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Schools disagree on the method | ADR 0001 records the choice; the about page explains it. 1985-04-29 gives Life Path 11 summed digit by digit and 2 with parts reduced first |
| Content copyright              | Original writing only, reviewed by the maintainer; nothing copied from books or websites                                                    |
| Read as advice                 | Disclaimer on every report; tone rules in `docs/CONTENT.md`                                                                                 |
| Personal data leaks            | Client-only calculation, no data in URLs, no digit counts in the share image, no analytics, report is `noindex`                             |

## 11. Decisions

- Default method `total`: every digit of the date (or every letter value of the name) is summed,
  then reduced, keeping 11, 22 and 33.
- Y counts as a vowel by default.
- Personal Year uses the calendar year and changes on 1 January.
- Method switches are code options in the MVP and documented on the about page.
- Vietnamese content is reviewed in full; English content is reviewed for meaning.
