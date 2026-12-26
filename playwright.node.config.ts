import { defineConfig } from '@playwright/test';

// Pruebas sin navegador. El sufijo del archivo decide en qué job de CI corre.
export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  timeout: 120_000,
  projects: [
    { name: 'node', testMatch: ['repo/**/*.spec.ts', 'negative/*.node.spec.ts'] },
    { name: 'lighthouse', testMatch: ['negative/*.lighthouse.spec.ts'] },
    { name: 'secrets', testMatch: ['negative/*.secrets.spec.ts'] },
  ],
});
