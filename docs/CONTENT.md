# Content guidelines

All interpretation text lives in `apps/web/content/`:

- `types.ts` defines the `Content` shape: one meaning per number (1–9, 11, 22, 33) and one
  text per arrow of the birth chart. Indicator names and intros are interface strings in
  `apps/web/lib/messages/`.
- `vi.ts` is the Vietnamese content, addressing the reader as "bạn".
- `en.ts` is the English content. It carries the same meaning as `vi.ts` but does not have
  to match it word for word.

The tuple lengths in `types.ts` are fixed (3 keywords, 2 detail paragraphs, 3 strengths,
3 cautions), so the compiler rejects missing or extra entries.

## Tone

- Kind and practical. Describe traits and habits as tendencies ("thường", "có xu hướng",
  "tend to"), never as fate.
- No predictions, no luck, no "you will". No decisive advice on health, money,
  relationships or careers. No medical or psychological claims.
- Cautions are habits to notice, each with a constructive angle. They are never warnings
  of misfortune.
- Master numbers 11, 22 and 33 carry the traits of 2, 4 and 6 with more intensity, with
  their own focus: 11 intuition and inspiration, 22 building at scale and practical
  vision, 33 care, teaching and service.
- The "empty" text of an arrow explains, kindly, what may need conscious practice.
- Short sentences. No exclamation marks, no emoji, no markdown inside strings.
- Vietnamese must read naturally, with full diacritics. Arrow and indicator names follow
  common Vietnamese usage ("Mũi tên Kế hoạch", "Đường đời", "Sứ mệnh").

## Review

- Every Vietnamese change is reviewed in full by the maintainer before merge.
- English changes are reviewed for meaning against the Vietnamese text.
- Content is written for this project. Do not copy or closely paraphrase books or websites.

## Tests

A test (`content/content.test.ts`) checks that every number and arrow has non-empty content in both
locales. Adding a key without filling it in both files fails type-checking and the test.
