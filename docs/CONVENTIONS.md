# Conventions

## Workflow

- One branch and one small pull request per change; each builds on its own.
- Pull requests merge only with `Verify` and `Browser` green, using rebase. Nothing is pushed to
  `main` directly.
- Conventional Commits; commit bodies wrap at 72 characters. Open pull requests with
  `gh pr create --fill-first` so the title passes the title lint.
- Tests are written with the code. Format, lint, typecheck, test and build pass before review;
  rules and tests are never switched off to get there.
- Architecture decisions are recorded in `docs/adr/`. `docs/PROGRESS.md` is updated at the end of
  each phase.

## Code

- Node 24, pnpm through Corepack, TypeScript `strict`. Run Turborepo with `--concurrency=2` on
  machines with little memory.
- Calculation logic lives in `@numero/core`: no React, no Next.js, no dependencies, coverage
  above 95 %.
- Sen UI components first; anything missing is built in the app and listed under "Proposed for
  Sen UI" in `docs/PROGRESS.md`.
- New dependencies are pinned to an exact version at least 14 days old, with the reason in the
  pull request.
- Accessibility target is WCAG 2.2 AA in light and dark themes, Vietnamese and English.

## Privacy

- Names and birth dates never leave the browser: not in URLs, request bodies, logs, error
  reports, page titles or share images.
- Share images show the core numbers only, never the name, the date or the digit counts.
- No real people's data in fixtures; the demo person is "Mây".

## Content

- Interpretation text is original and reviewed before merge; nothing is copied from books or
  other websites.
- Tone: kind, practical, about traits and habits. No predictions and no decisive advice on
  health, money or relationships.
- Every report shows that the content is for reference and entertainment.
