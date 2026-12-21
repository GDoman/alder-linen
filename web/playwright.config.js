import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  timeout: 25000,
  workers: 1,
  reporter: "line",
  use: {
    baseURL: "http://127.0.0.1:4209",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "node tools/serve.mjs dist",
    url: "http://127.0.0.1:4209",
  },
});
