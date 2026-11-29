import type { PersonInput } from "@numero/core";
import { useSyncExternalStore } from "react";
import { parseStoredInput, readStoredInput } from "./input";

export type StoredInput =
  { readonly ready: false } | { readonly ready: true; readonly input: PersonInput | undefined };

// Same-tab writes happen right before a navigation, so there is nothing to listen to.
const subscribe = () => () => undefined;

/**
 * The input kept for this tab. Not ready during the server render and hydration, because
 * storage only exists in the browser.
 */
export function useStoredInput(): StoredInput {
  const raw = useSyncExternalStore(
    subscribe,
    () => readStoredInput() ?? "",
    () => undefined,
  );
  return raw === undefined
    ? { ready: false }
    : { ready: true, input: parseStoredInput(raw || null) };
}
