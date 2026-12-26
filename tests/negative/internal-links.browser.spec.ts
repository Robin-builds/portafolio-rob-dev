import { expect, test } from '@playwright/test';
import { brokenInternalLinks } from '../gates/links.ts';

test('002-RF-011 rechaza un ancla inexistente', async ({ page, request }) => {
  await page.setContent('<a href="#nada">Ir</a>');
  expect(await brokenInternalLinks(page, request)).toEqual(['ancla inexistente: #nada']);
});

test('002-RF-011 rechaza una ruta inexistente', async ({ page, request }) => {
  await page.setContent('<a href="/no-existe">Ir</a>');
  expect(await brokenInternalLinks(page, request)).toEqual(['ruta inexistente: /no-existe']);
});

test('002-RF-011 rechaza navegación sin nombre accesible', async ({ page, request }) => {
  await page.setContent('<nav aria-label="Secciones"><a href="#x"></a></nav><p id="x"></p>');
  expect(await brokenInternalLinks(page, request)).toEqual(['sin nombre: a #x']);
});
