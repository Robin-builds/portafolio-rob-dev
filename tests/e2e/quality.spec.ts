import { expect, test } from '@playwright/test';
import { hasChileanSpanish, hasHorizontalScroll, seriousViolations } from '../gates/page-quality.ts';
import { MISSING_ROUTE, sitemapRoutes } from '../gates/routes.ts';

test('FR-009 FR-011 FR-013 todas las rutas son accesibles, sin scroll horizontal y en es-CL', async ({ page, request }) => {
  for (const route of [...(await sitemapRoutes(request)), MISSING_ROUTE]) {
    await page.goto(route);
    expect(await seriousViolations(page), route).toEqual([]);
    expect(await hasHorizontalScroll(page), route).toBe(false);
    expect(await hasChileanSpanish(page), route).toBe(true);
  }
});
