import { expect, test } from '@playwright/test';
import { site } from '../../lib/site.ts';
import { ctaProblems } from '../gates/cta.ts';

test('FR-001 FR-005 la vista previa del PR muestra el CTA correcto', async ({ page }) => {
  expect(process.env.PREVIEW_URL, 'falta PREVIEW_URL').toBeTruthy();
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(await ctaProblems(page, site.contactHref)).toEqual([]);
});
