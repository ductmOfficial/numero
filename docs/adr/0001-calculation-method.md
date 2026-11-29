# ADR 0001: Calculation method

- Status: accepted
- Date: 2026-11-29

## Context

Pythagorean numerology has no single authority. Books and websites disagree on three points
that change results:

1. **How numbers are added.** Either every digit (or letter value) is added at once and the
   total reduced, or each part (day, month, year; each word of a name) is reduced first and the
   results added. Master numbers survive in different places, so the results can differ.
2. **Whether Y is a vowel.** It decides which letters go into Soul Urge and which into
   Personality.
3. **When the personal year starts:** on 1 January or on the birthday.

Users compare their results with other sources, so the method must be stated plainly and
covered by tests.

## Decision

`@numero/core` supports both ways of adding and both Y rules through `CalcOptions`. The
defaults are:

| Option             | Default   | Alternative    |
| ------------------ | --------- | -------------- |
| `method`           | `total`   | `reduce-parts` |
| `yRule`            | `vowel`   | `consonant`    |
| Personal year from | 1 January | none           |

- **Adding `total`** is the form most Vietnamese-language material uses, so results match what
  most users have already seen.
- **Y as a vowel**: in Vietnamese names Y sounds like "i" (Thủy, Duy, Mỹ).
- **Calendar year**: a single rule for everyone; the report says so.

Shared rules, whatever the options:

- Letters: Vietnamese marks are dropped, `đ` becomes `D`, anything outside A–Z is ignored.
  Values: A J S = 1, B K T = 2, C L U = 3, D M V = 4, E N W = 5, F O X = 6, G P Y = 7,
  H Q Z = 8, I R = 9.
- Reducing: add the digits of the total until one digit or a master number (11, 22, 33)
  remains.
- Birthday: the day of the month reduced; days 11, 22 and 29 (→ 11) stay master.
- Personal month: the personal year value plus the calendar month, reduced.
- Birth chart: the digits of `YYYYMMDD` on the grid 3 6 9 / 2 5 8 / 1 4 7; zeros are ignored.
  An arrow is full when its three digits appear and empty when none does.

## Worked examples

Each row is a test in `packages/core/src/*.test.ts`.

### Dates

| Date       | Number                        | `total`                             | `reduce-parts`                                                                |
| ---------- | ----------------------------- | ----------------------------------- | ----------------------------------------------------------------------------- |
| 1985-04-29 | Life path                     | 1+9+8+5+0+4+2+9 = 38 → 3+8 = **11** | (29 → 2+9 = 11) + (4) + (1985 → 1+9+8+5 = 23 → 2+3 = 5) → 11+4+5 = 20 → **2** |
| 1960-12-03 | Life path                     | 1+9+6+0+1+2+0+3 = **22**            | (3) + (12 → 3) + (1960 → 16 → 7) → 3+3+7 = 13 → **4**                         |
| 2000-01-01 | Life path                     | 2+1+1 = **4**                       | **4**                                                                         |
| 1985-04-29 | Birthday                      | 29 → 2+9 = **11**                   | same                                                                          |
| 1985-04-29 | Personal year 2026            | 2+9+4+2+0+2+6 = 25 → **7**          | (29 → 11) + (4) + (2026 → 10 → 1) → 11+4+1 = 16 → **7**                       |
| 1985-04-29 | Personal month, November 2026 | 7+11 = 18 → **9**                   | same                                                                          |

### Names

"Lê Thu Mây" → L E T H U M A Y = 3 5 2 8 3 4 1 7.

| Number      | `total`, Y vowel         | `total`, Y consonant   | `reduce-parts`, Y vowel                                      |
| ----------- | ------------------------ | ---------------------- | ------------------------------------------------------------ |
| Expression  | 3+5+2+8+3+4+1+7 = **33** | **33**                 | (3+5 = 8) + (2+8+3 = 13 → 4) + (4+1+7 = 12 → 3) → 15 → **6** |
| Soul urge   | 5+3+1+7 = 16 → **7**     | 5+3+1 = **9**          | (5) + (3) + (1+7 = 8) → 16 → **7**                           |
| Personality | 3+2+8+4 = 17 → **8**     | 3+2+8+4+7 = 24 → **6** | (3) + (2+8 = 10 → 1) + (4) → **8**                           |

"Đặng Thị Thủy" → DANGTHITHUY: 4+1+5+7+2+8+9+2+8+3+7 = 56 → 5+6 = **11** (expression, `total`).

### Birth charts

| Date       | Digits 1–9 present         | Full arrows  | Empty arrows               |
| ---------- | -------------------------- | ------------ | -------------------------- |
| 1985-04-29 | 1, 2, 4, 5, 8, 9 (9 twice) | 2-5-8, 1-5-9 | none                       |
| 2000-01-01 | 1 (twice), 2               | none         | 4-5-6, 7-8-9, 3-6-9, 3-5-7 |

## Consequences

- The about page explains the defaults and that other sources may give different numbers.
- Switching method in the UI is a later feature; the core already supports it.
- A test walks every date from 1900 to 2100 with both methods and checks every result is one
  of 1–9, 11, 22, 33.
