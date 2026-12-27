import { expect, test } from '@playwright/test';
import { jargon } from '../../data/jargon.ts';
import { jargonFound } from '../gates/jargon.ts';

test('002-RF-003 rechaza jerga en el texto y en un alt', async ({ page }) => {
  await page.setContent('<p>Hecho con Supabase</p>');
  expect(await jargonFound(page, jargon)).toEqual(['Supabase']);
  await page.setContent('<img alt="Nuestra API" src="">');
  expect(await jargonFound(page, jargon)).toEqual(['API']);
});

test('002-RF-003 no confunde una palabra que contiene un término', async ({ page }) => {
  await page.setContent('<p>Gestión de apicultura</p>');
  expect(await jargonFound(page, jargon)).toEqual([]);
});
