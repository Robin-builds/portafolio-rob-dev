import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tokens } from '../../lib/tokens.ts';
import { hasHorizontalScroll } from '../gates/page-quality.ts';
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

const cards = (page: Page) =>
  page.locator('main > [data-card]').evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { id: element.id, x, y, width, height, radius: getComputedStyle(element).borderRadius };
    }),
  );
const ORDEN = ['oferta', 'servicios', 'proyecto', 'quien-soy', 'contacto'];

test('003-CA-004 003-RF-004 desde 768 px las secciones forman una cuadrícula', async ({ page }) => {
  for (const width of [768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const boxes = await cards(page);
    expect(boxes.map(({ id }) => id)).toEqual(ORDEN);
    expect(new Set(boxes.map((box) => Math.round(box.width))).size).toBeGreaterThan(1);
    const [, , proyecto, quienSoy] = boxes;
    expect(proyecto.width).toBeGreaterThan(quienSoy.width);
    expect(proyecto.height).toBeGreaterThan(quienSoy.height);
    expect(new Set(boxes.map(({ radius }) => radius)).size).toBe(1);
    await expect(page.locator('main')).toHaveCSS('gap', tokens.separacion);
    expect(await hasHorizontalScroll(page)).toBe(false);
  }
});

test('003-CA-004 003-RF-005 bajo 768 px hay una sola columna en orden', async ({ page }) => {
  for (const width of [360, 767]) {
    await page.setViewportSize({ width, height: 740 });
    await page.goto('/');
    const boxes = await cards(page);
    expect(boxes.map(({ id }) => id)).toEqual(ORDEN);
    expect(new Set(boxes.map((box) => `${box.x}/${box.width}`)).size).toBe(1);
    const tops = boxes.map(({ y }) => y);
    expect(tops).toEqual([...tops].sort((a, b) => a - b));
    expect(await hasHorizontalScroll(page)).toBe(false);
  }
});
