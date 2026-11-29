# @numero/core

Pythagorean numerology calculations in plain TypeScript: no UI, no dependencies, no clock.
The method and its worked examples are in
[ADR 0001](../../docs/adr/0001-calculation-method.md).

```ts
import { createReport, validateInput } from "@numero/core";

const today = { year: 2026, month: 11, day: 29 };
const input = { fullName: "Lê Thu Mây", birthDate: "1985-04-29" };

validateInput(input, today); // [] when the input can be read
const report = createReport(input, today);
report.lifePath; // { value: 11, working: "1+9+8+5+0+4+2+9 = 38 → 3+8 = 11" }
```

`createReport` takes an optional third argument, `{ method: "total" | "reduce-parts", yRule:
"vowel" | "consonant" }`; the default is `{ method: "total", yRule: "vowel" }`.

| Command              | What it does                       |
| -------------------- | ---------------------------------- |
| `pnpm build`         | Compiles to `dist/`                |
| `pnpm test`          | Runs the tests                     |
| `pnpm test:coverage` | Tests with a 95 % coverage minimum |
