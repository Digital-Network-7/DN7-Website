import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:4174'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  workers: 2,
  use: {
    baseURL,
    browserName: process.env.DN7_BROWSER === 'firefox' ? 'firefox' : 'chromium',
    channel: process.env.DN7_BROWSER === 'chrome' ? 'chrome' : undefined,
    viewport: { width: 1440, height: 940 },
    trace: 'off',
  },
  webServer: {
    command: 'node scripts/preview.mjs',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 15000,
  },
})
