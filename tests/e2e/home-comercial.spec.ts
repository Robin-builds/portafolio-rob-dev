import { expect, test } from '@playwright/test';
import { home } from '../../data/home.ts';
import { jargon } from '../../data/jargon.ts';
import { jargonFound } from '../gates/jargon.ts';

test('002-RF-001 a 360x640 se ven titular, para quién y contacto sin hacer scroll', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  const cta = (await page.getByTestId('contact-cta').boundingBox())!;
  for (const element of [page.locator('h1'), page.getByText(home.audiencia)]) {
    const box = (await element.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(640);
    expect(box.y + box.height <= cta.y || cta.y + cta.height <= box.y).toBe(true);
  }
  expect(cta.y + cta.height).toBeLessThanOrEqual(640);
});

test('002-RF-002 la sección de servicios muestra cada servicio y su problema', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#servicios');
  for (const { nombre, problema } of home.servicios) {
    await expect(section.getByText(nombre)).toBeVisible();
    await expect(section.getByText(problema)).toBeVisible();
  }
});

test('002-RF-003 la home no usa jerga técnica', async ({ page }) => {
  await page.goto('/');
  expect(await jargonFound(page, jargon)).toEqual([]);
});
