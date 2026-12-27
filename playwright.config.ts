import { defineConfig } from '@playwright/test';

const PORT = 3100;

// Pruebas con navegador: sitio real y casos negativos que necesitan una página.
export default defineConfig({
  testDir: './tests',
  testMatch: ['e2e/**/*.spec.ts', 'negative/*.browser.spec.ts'],
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 360, height: 740 } },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
