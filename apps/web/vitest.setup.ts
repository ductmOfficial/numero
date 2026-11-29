import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Testing Library only auto-cleans when Vitest globals are enabled, so unmount here.
afterEach(() => {
  cleanup();
});

// jsdom has no canvas; return no context instead of logging "not implemented".
HTMLCanvasElement.prototype.getContext = () => null;
