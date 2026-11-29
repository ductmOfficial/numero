import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${String(PORT)}`,
    // CI uses the Chrome that the runner image ships; locally, Playwright's Chromium unless
    // CHROME_PATH points at an installed Chrome.
    ...(process.env.CHROME_PATH && { launchOptions: { executablePath: process.env.CHROME_PATH } }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Runs the production build; `pnpm build` first.
  webServer: {
    command: `next start -p ${String(PORT)}`,
    url: `http://localhost:${String(PORT)}/vi`,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
    reuseExistingServer: false,
  },
});
