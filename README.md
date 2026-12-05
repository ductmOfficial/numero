# Numero

[![CI](https://github.com/ductmOfficial/numero/actions/workflows/ci.yml/badge.svg)](https://github.com/ductmOfficial/numero/actions/workflows/ci.yml)

Pythagorean numerology ("thần số học") reports in Vietnamese and English. Enter a full name and a
birth date and get your core numbers, how each one was worked out, your birth chart, and an image
to share. Everything is calculated in the browser: names and birth dates never reach a server.

How the numbers are calculated, with worked examples: [ADR 0001](docs/adr/0001-calculation-method.md).

The readings are for reference and entertainment only.

## Features

| Page                    | What it shows                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| `/vi`, `/en`            | The form (full name, birth date) and links to the twelve numbers                                     |
| `/[locale]/report`      | Seven numbers with their working, the birth chart and its arrows, a 1080×1350 share image. `noindex` |
| `/[locale]/numbers/[n]` | Meaning, strengths and things to watch for 1–9, 11, 22 and 33; share link                            |
| `/[locale]/about`       | Method, the Y rule, the personal year, privacy, how seriously to take it                             |

Interpretation text lives in `apps/web/content/`; tone and review rules are in
[docs/CONTENT.md](docs/CONTENT.md).

### Privacy

- Calculations run in the browser. The input is kept in `sessionStorage` (`numero.input.v1`) for
  the open tab only, never in a URL, a cookie or a request.
- The share image shows the five core numbers only: no name, date or birth chart.
- No analytics. A browser test (`apps/web/e2e/privacy.spec.ts`) records every request and fails
  if the name or the date appears in any form.

## What's inside

| Area        | Tools                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------ |
| Web         | Next.js 16 (App Router, static pages), React 19, Tailwind CSS 4, [Sen UI](https://ductmofficial.github.io/sen-ui/) |
| Monorepo    | [pnpm](https://pnpm.io) workspaces, [Turborepo](https://turborepo.com)                                             |
| Language    | TypeScript 6 (strict), Node.js 24 LTS                                                                              |
| Lint/format | ESLint 10 (flat config, type-aware `typescript-eslint`), Prettier 3                                                |
| Testing     | Vitest 5, Testing Library, v8 coverage                                                                             |
| CI          | GitHub Actions, protected `main` branch (ruleset), Dependabot                                                      |
| Conventions | Conventional Commits (commitlint + husky), PR template, issue forms                                                |

## Structure

```
.
├── apps/
│   └── web/                    # Next.js App Router site: /vi and /en, light and dark themes
├── packages/
│   ├── core/                   # @numero/core: calculations, pure TypeScript, no dependencies
│   ├── eslint-config/          # @repo/eslint-config: `base`, `react`, `next`, `vite` flat configs
│   ├── prettier-config/        # @repo/prettier-config
│   └── typescript-config/      # @repo/typescript-config: base, node, react-library, nextjs, vite-app
├── docs/
│   ├── SPEC.md                 # scope, screens, data model, phases
│   ├── CONVENTIONS.md          # workflow, code, privacy and content rules
│   ├── PROGRESS.md             # build log: steps, decisions, issues
│   └── adr/                    # architecture decision records
└── .github/                    # CI, PR title check, Dependabot, ruleset, templates
```

## Setup

| Tool    | Version                    | Install                                 |
| ------- | -------------------------- | --------------------------------------- |
| Node.js | 24 (`.nvmrc`)              | `nvm install && nvm use` (or `fnm use`) |
| pnpm    | 12.14.0 (`packageManager`) | `corepack enable`                       |

`pnpm install` refuses other Node.js majors (`engineStrict`).

```bash
git clone https://github.com/ductmOfficial/numero.git
cd numero
nvm use
corepack enable
pnpm install          # also installs the commit-msg hook
```

## Commands

| Command                  | What it does                                                     |
| ------------------------ | ---------------------------------------------------------------- |
| `pnpm dev`               | Builds `@numero/core`, runs the site at http://localhost:3000/vi |
| `pnpm build`             | Builds every package and app                                     |
| `pnpm lint`              | ESLint, no warnings allowed                                      |
| `pnpm typecheck`         | TypeScript without emitting                                      |
| `pnpm test`              | Unit and component tests                                         |
| `pnpm test:coverage`     | Tests with coverage thresholds                                   |
| `pnpm format` / `:check` | Prettier write / check                                           |

### Browser tests

End-to-end and accessibility tests run against the production build, on a desktop and a phone
viewport, in light and dark mode:

```bash
pnpm build
pnpm --filter web e2e
```

Playwright uses its own Chromium (`pnpm --filter web exec playwright install chromium` once). To
use an installed Chrome instead, set `CHROME_PATH`, for example
`CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" pnpm --filter web e2e`.

On machines with little memory, add `--concurrency=2` to Turborepo commands, for example
`pnpm turbo run build --concurrency=2`.

## Deployment

Every page, the sitemap and the Open Graph images are generated at build time; only unknown
paths render their 404 on demand. The site runs on Vercel with no environment secrets.

- **Project settings.** Root directory `apps/web`, framework Next.js, **Node.js 24.x**.
- **Build.** `apps/web/vercel.json` sets the build command,
  `cd ../.. && pnpm exec turbo run build --filter=web`, so `@numero/core` is built first.
- **Site address.** Canonical links, the sitemap and Open Graph use `VERCEL_PROJECT_PRODUCTION_URL`,
  which Vercel sets. Set `SITE_URL` (for example `https://numero.example.com`) only for a custom
  domain.

Checked on a local production build with Lighthouse 13 (mobile): performance 96–99,
accessibility 100, best practices 100, SEO 100 on the home, number and about pages. The report
scores lower on SEO on purpose, because it is `noindex`.

## Troubleshooting

| Problem                                                    | Fix                                                                             |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `Cannot find module '@numero/core'` in tests or `next dev` | Build the package once: `pnpm --filter @numero/core build` (`pnpm dev` does it) |
| `ERR_PNPM_UNSUPPORTED_ENGINE`                              | Switch to Node.js 24: `nvm use`                                                 |
| `next start` in the browser tests says there is no build   | Run `pnpm build` first                                                          |
| A number differs from another website                      | Sources differ on adding and on Y; see the about page and ADR 0001              |

## Contributing

Every change goes through a pull request with a Conventional Commits title; CI must be green
before it merges: `Verify` (format, commit messages, lint, typecheck, tests with coverage,
build) and `Browser` (end-to-end and accessibility). See [docs/CONVENTIONS.md](docs/CONVENTIONS.md).

## License

[MIT](LICENSE)
