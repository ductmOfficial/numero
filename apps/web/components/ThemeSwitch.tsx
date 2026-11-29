"use client";

import { Button } from "@ductmofficial/sen-ui";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

export const THEMES = ["system", "light", "dark"] as const;
export type ThemeChoice = (typeof THEMES)[number];

const subscribe = () => () => undefined;

/** True after hydration; the stored theme is only known in the browser. */
const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

interface ThemeSwitchProps {
  readonly label: string;
  readonly names: Readonly<Record<ThemeChoice, string>>;
}

/** Three toggle buttons: follow the system, light or dark. */
export function ThemeSwitch({ label, names }: ThemeSwitchProps) {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();
  return (
    <div role="group" aria-label={label} className="flex gap-1">
      {THEMES.map((choice) => {
        const pressed = hydrated && (theme ?? "system") === choice;
        return (
          <Button
            key={choice}
            variant={pressed ? "primary" : "secondary"}
            aria-pressed={pressed}
            onClick={() => {
              setTheme(choice);
            }}
          >
            {names[choice]}
          </Button>
        );
      })}
    </div>
  );
}
