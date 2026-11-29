/** Replaces each `{name}` in `template` with its value: fill("{n} lần", { n: 2 }) → "2 lần". */
export const fill = (template: string, values: Readonly<Record<string, string | number>>): string =>
  template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  );
