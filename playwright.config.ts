import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PLAYWRIGHT_PORT || 3001);
const MOCK_PORT = Number(process.env.DEMO_MOCK_PORT || 4010);
const BASE_URL = `http://localhost:${PORT}`;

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
      url: `http://127.0.0.1:${MOCK_PORT}/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
      env: {
        DEMO_MOCK_PORT: String(MOCK_PORT),
      },
    },
    {
      command: PORT === 3001 ? "npm run start" : `npx next start -p ${PORT}`,
      url: BASE_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
      env: {
        GROWB_DEMO_API_BASE_URL: `http://127.0.0.1:${MOCK_PORT}`,
        GROWB_DEMO_API_KEY: "local-playwright-demo-key",
      },
    },
  ],
  use: {
    baseURL: BASE_URL,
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
