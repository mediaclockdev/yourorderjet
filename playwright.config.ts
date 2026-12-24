import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3200";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    // Uses the installed Google Chrome. Set CHROME_PATH to run another Chromium build instead.
    channel: "chrome",
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run build && npm run start -- -p 3200",
    url: `${baseURL}/setup/profile`,
    timeout: 180_000,
  },
});
