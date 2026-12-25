import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  timeout: 60000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: [
    {
      command: "node scripts/demo-mock-server.mjs",
      url: "http://127.0.0.1:4010/health",
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
    },
    {
      command: "npm run start",
      url: "http://localhost:3001",
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
      env: {
        GROWB_DEMO_API_BASE_URL: "http://127.0.0.1:4010",
        GROWB_DEMO_API_KEY: "local-playwright-demo-key",
      },
    },
  ],
  use: {
    baseURL: "http://localhost:3001",
    trace: "on-first-retry",
    storageState: {
      cookies: [
        {
          name: "growb_ab_hero_headline_v1",
          value: "control",
          domain: "localhost",
          path: "/",
          expires: -1,
          httpOnly: false,
          secure: false,
          sameSite: "Lax",
        },
      ],
      origins: [],
    },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
