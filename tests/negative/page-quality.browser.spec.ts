import { expect, test } from '@playwright/test';
import { hasChileanSpanish, hasHorizontalScroll, seriousViolations } from '../gates/page-quality.ts';

const html = (body: string, lang = 'es-CL') =>
  `<!doctype html><html lang="${lang}"><head><title>Caso</title></head><body><main><h1>Caso</h1>${body}</main></body></html>`;

test('FR-009 rechaza una imagen sin texto alternativo', async ({ page }) => {
  await page.setContent(html('<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">'));
  expect(await seriousViolations(page)).toContain('image-alt');
});

test('FR-011 rechaza una página con scroll horizontal', async ({ page }) => {
  await page.setContent(html('<div style="width:500px">ancho</div>'));
  expect(await hasHorizontalScroll(page)).toBe(true);
});

test('FR-013 rechaza otro idioma declarado', async ({ page }) => {
  await page.setContent(html('', 'es'));
  expect(await hasChileanSpanish(page)).toBe(false);
});
