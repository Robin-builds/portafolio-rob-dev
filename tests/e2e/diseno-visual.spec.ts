import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tokens } from '../../lib/tokens.ts';
import { hasHorizontalScroll, seriousViolations } from '../gates/page-quality.ts';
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

const surfaces = (page: Page) =>
  page.locator('[data-card], header').evaluateAll((elements) =>
    elements.map((element) => {
      const style = getComputedStyle(element);
      // Alfa del color calculado: rgb(...) es opaco; rgba(r, g, b, a) no.
      const alpha = style.backgroundColor.startsWith('rgba') ? Number(style.backgroundColor.split(',')[3].replace(')', '')) : 1;
      return { alpha, blur: style.backdropFilter, border: style.borderBottomWidth };
    }),
  );
const expectSolid = async (page: Page) => {
  const found = await surfaces(page);
  expect(found).toHaveLength(6);
  for (const { alpha } of found) expect(alpha).toBe(1);
  return found;
};

test('003-RF-006 tarjetas y encabezado son de cristal', async ({ page }) => {
  await page.goto('/');
  const found = await surfaces(page);
  expect(found).toHaveLength(6);
  for (const { alpha, blur, border } of found) {
    expect(blur).not.toBe('none');
    expect(alpha).toBeLessThan(1);
    expect(border).toBe('1px');
  }
});

test('003-RF-008 hay como máximo 6 superficies con desenfoque', async ({ page }) => {
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const blurred = await page.evaluate(
      () =>
        [...document.querySelectorAll('*')]
          .flatMap((element) => ['', '::before', '::after'].map((pseudo) => getComputedStyle(element, pseudo)))
          .filter((style) => style.backdropFilter && style.backdropFilter !== 'none').length,
    );
    expect(blurred).toBeLessThanOrEqual(6);
  }
});

test('003-CA-005 003-RF-007 sin desenfoque las superficies son sólidas', async ({ page }) => {
  let rewritten = 0;
  await page.route('**/*.css', async (route) => {
    const response = await route.fetch();
    const css = await response.text();
    if (css.includes('backdrop-filter')) rewritten += 1;
    await route.fulfill({ response, body: css.replaceAll('backdrop-filter', 'x-backdrop-filter') });
  });
  await page.goto('/');
  expect(rewritten).toBeGreaterThan(0);
  await expectSolid(page);
});

test('003-CA-005 003-RF-007 con menos transparencia las superficies son sólidas', async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  });
  await page.goto('/');
  for (const { blur } of await expectSolid(page)) expect(blur).toBe('none');
});

test('003-RF-010 cada enlace muestra un foco visible', async ({ page }) => {
  await page.goto('/');
  const total = await page.locator('a').count();
  for (let i = 0; i < total; i += 1) {
    await page.keyboard.press('Tab');
    const focused = page.locator('a:focus');
    await expect(focused).toHaveCSS('outline-style', 'solid');
    await expect(focused).toHaveCSS('outline-color', rgb(tokens.colores.foco));
    expect(await focused.evaluate((el) => parseFloat(getComputedStyle(el).outlineWidth))).toBeGreaterThanOrEqual(3);
  }
});

test('003-RF-014 con los efectos activos no hay violaciones de axe ni scroll horizontal', async ({ page }) => {
  await page.goto('/');
  expect(await seriousViolations(page)).toEqual([]);
  expect(await hasHorizontalScroll(page)).toBe(false);
});

test('003-RF-011 transiciones y entradas duran 300 ms o menos', async ({ page }) => {
  await page.goto('/');
  const { entering, transition, animation } = await page.evaluate(() => {
    const seconds = (value: string) => value.split(',').map(parseFloat);
    const styles = [...document.querySelectorAll('*')].map((element) => getComputedStyle(element));
    return {
      entering: [...document.querySelectorAll('[data-card]:not(#oferta)')].map((el) => getComputedStyle(el).animationName),
      transition: Math.max(...styles.flatMap((s) => seconds(s.transitionDuration))),
      animation: Math.max(
        ...styles.flatMap((s) => seconds(s.animationDuration).map((d, i) => d + (seconds(s.animationDelay)[i] ?? 0))),
      ),
    };
  });
  expect(entering).toHaveLength(4);
  expect(entering).not.toContain('none');
  for (const longest of [transition, animation]) {
    expect(longest).toBeGreaterThan(0);
    expect(longest).toBeLessThanOrEqual(0.3);
  }
});

test('003-CA-007 003-RF-012 con movimiento reducido no hay animaciones de entrada', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  for (const card of await page.locator('[data-card]').all()) {
    await expect(card).toHaveCSS('animation-name', 'none');
  }
});
