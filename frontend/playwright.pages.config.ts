import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: 'pages-preview.spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:4173/fetchhero-ui/',
    browserName: 'chromium',
    headless: true,
  },
  webServer: {
    command: 'npm run preview:pages -- --host 127.0.0.1',
    url: 'http://127.0.0.1:4173/fetchhero-ui/',
    reuseExistingServer: false,
  },
});
