import { defineConfig } from '@playwright/test';

const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

// Verificación contra la vista previa de Vercel (requiere PREVIEW_URL).
export default defineConfig({
  testDir: './tests/smoke',
  forbidOnly: !!process.env.CI,
  retries: 2,
  use: {
    baseURL: process.env.PREVIEW_URL,
    viewport: { width: 360, height: 740 },
    extraHTTPHeaders: bypass
      ? { 'x-vercel-protection-bypass': bypass, 'x-vercel-set-bypass-cookie': 'true' }
      : {},
  },
});
