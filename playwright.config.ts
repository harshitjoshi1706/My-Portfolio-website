import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests', fullyParallel: true, retries: process.env.CI ? 1 : 0,
  use: { channel: process.env.PLAYWRIGHT_CHANNEL === 'chrome' ? 'chrome' : undefined, baseURL: 'http://127.0.0.1:3000', trace: 'retain-on-failure' },
  projects: [{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['iPhone 13'],browserName:'chromium'}}],
  webServer: { command:'npm run start',url:'http://127.0.0.1:3000',reuseExistingServer:!process.env.CI },
});
