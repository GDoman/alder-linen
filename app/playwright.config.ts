import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 1,
  reporter: "line",
  use: {
    actionTimeout: 7000,
    baseURL: "http://127.0.0.1:4199",
    browserName: "chromium",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  },
  webServer: {
    command: "node tests/static.mjs",
    url: "http://127.0.0.1:4199",
    reuseExistingServer: false,
  },
});
