import { expect, test } from '@playwright/test';
import { unsourcedFigures } from '../gates/figures.ts';

test('002-RF-008 rechaza una cifra escrita sin fuente', async ({ page }) => {
  await page.setContent('<p>Más de 50 clientes</p>');
  expect(await unsourcedFigures(page)).toEqual(['Más de 50 clientes']);
});

test('002-RF-008 acepta una cifra pintada con su fuente', async ({ page }) => {
  await page.setContent('<p data-cifra>50 clientes</p>');
  expect(await unsourcedFigures(page)).toEqual([]);
});
