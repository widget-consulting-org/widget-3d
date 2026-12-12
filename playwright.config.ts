import { defineConfig, devices } from '@playwright/test';

// BASE_URL lets you test against another port, e.g. while `next dev` holds :3000.
const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const port = new URL(baseURL).port || '3000';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL },
  webServer: { command: `npm run build && npm run start -- -p ${port}`, url: baseURL, reuseExistingServer: true, timeout: 180_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
