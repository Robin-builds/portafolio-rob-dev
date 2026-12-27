import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { site } from '../../lib/site.ts';
import { ctaProblems } from '../gates/cta.ts';
import { MISSING_ROUTE, sitemapRoutes } from '../gates/routes.ts';

test('FR-004 todas las rutas del sitemap y la 404 muestran el CTA', async ({ page, request }) => {
  const routes = await sitemapRoutes(request);
  expect(routes).not.toEqual([]);
  for (const route of [...routes, MISSING_ROUTE]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(route === MISSING_ROUTE ? 404 : 200);
    expect(await ctaProblems(page, site.contactHref), route).toEqual([]);
  }
});

test('FR-004 ninguna página queda fuera del sitemap', async ({ request }) => {
  const pages = readdirSync('app', { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => /(^|\/)page\.(tsx|ts|jsx|js)$/.test(file))
    .map((file) => `/${file.replace(/\/?page\.\w+$/, '').replace(/\([^)]*\)\/?/g, '')}`.replace(/(.)\/$/, '$1'));
  const routes = await sitemapRoutes(request);
  expect(pages.filter((route) => !routes.includes(route))).toEqual([]);
});
