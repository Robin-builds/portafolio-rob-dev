import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tokens } from '../../lib/tokens.ts';
import { linkTargets, visibleText } from '../gates/visible-text.ts';

const fixture = (name: string) => readFileSync(`tests/fixtures/${name}`, 'utf8').replace(/\r\n/g, '\n').trimEnd();

test('003-CA-008 003-RF-013 el texto visible y los enlaces son los de antes del rediseño', async ({ page }) => {
  await page.goto('/');
  expect(await visibleText(page)).toBe(fixture('home-text.txt'));
  expect(await linkTargets(page)).toBe(fixture('home-links.txt'));
});

const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

test('003-CA-002 003-RF-002 las fuentes salen del propio sitio y no ocultan el texto', async ({ page, baseURL }) => {
  const requests: { url: string; type: string }[] = [];
  page.on('request', (request) => requests.push({ url: request.url(), type: request.resourceType() }));
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(requests.filter(({ url }) => !url.startsWith(`${baseURL}/`))).toEqual([]);
  expect(requests.some(({ type }) => type === 'font')).toBe(true);
  const blocking = await page.evaluate(() =>
    [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter((rule) => rule instanceof CSSFontFaceRule)
      .filter((rule) => rule.style.getPropertyValue('src').includes('url('))
      .filter((rule) => rule.style.getPropertyValue('font-display') !== 'swap').length,
  );
  expect(blocking).toBe(0);
});

test('003-RF-003 la escala tipográfica tiene cuatro niveles y el cuerpo mide al menos 16 px', async ({ page }) => {
  await page.goto('/');
  const size = (selector: string) =>
    page.locator(selector).first().evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  const [titular, subtitulo, cuerpo, etiqueta] = await Promise.all(['h1', 'h2', 'main p', '#proyecto dt'].map(size));
  expect(titular).toBeGreaterThan(subtitulo);
  expect(subtitulo).toBeGreaterThan(cuerpo);
  expect(cuerpo).toBeGreaterThanOrEqual(16);
  expect(etiqueta).toBe(14);
});

test('003-RF-001 los colores de la home salen de los tokens', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveCSS('color', rgb(tokens.colores.texto));
  await expect(page.locator('html')).toHaveCSS('background-color', rgb(tokens.colores.fondo));
  await expect(page.getByTestId('contact-cta')).toHaveCSS('background-color', rgb(tokens.colores.cta));
});
