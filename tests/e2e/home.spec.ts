import { expect, test } from '@playwright/test';
import { site } from '../../lib/site.ts';

test('FR-002 el inicio muestra el CTA con el destino configurado', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.getByTestId('contact-cta')).toHaveAttribute('href', site.contactHref);
});
