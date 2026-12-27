import { expect, test } from '@playwright/test';
import { cases, tools } from '../../data/cases.ts';
import { pages } from '../../data/pages.ts';
import { projects } from '../../data/projects.ts';
import { AREA_LABELS, type Area } from '../../lib/cases.ts';
import { STATUS_LABELS } from '../../lib/projects.ts';
import { site } from '../../lib/site.ts';
import { unsourcedFigures } from '../gates/figures.ts';
import { hasHorizontalScroll } from '../gates/page-quality.ts';
import { MISSING_ROUTE, sitemapRoutes } from '../gates/routes.ts';

test('004-CA-001 004-RF-001 cada página tiene un h1, un título y una descripción propios', async ({ page }) => {
  const seen = { h1: new Set<string>(), title: new Set<string>(), description: new Set<string>() };
  for (const { route } of pages) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    seen.h1.add(await page.locator('h1').innerText());
    seen.title.add(await page.title());
    seen.description.add((await page.locator('meta[name="description"]').getAttribute('content'))!);
  }
  for (const values of Object.values(seen)) expect(values.size).toBe(pages.length);
});

test('004-RF-002 el menú lleva a cada página y marca solo la actual', async ({ page, request }) => {
  for (const route of [...(await sitemapRoutes(request)), MISSING_ROUTE]) {
    for (const target of pages) {
      await page.goto(route);
      const nav = page.locator('nav[aria-label="Secciones"]');
      await expect(nav.getByRole('link')).toHaveText(pages.map(({ menu }) => menu));
      const current = pages.filter((entry) => entry.route === route);
      await expect(nav.locator('[aria-current="page"]')).toHaveText(current.map(({ menu }) => menu));
      await nav.getByRole('link', { name: target.menu }).click();
      await expect(page).toHaveURL(target.route);
      const active = nav.locator('[aria-current="page"]');
      await expect(active).toHaveText(target.menu);
      await expect(active).toHaveCSS('text-decoration-line', 'underline');
    }
  }
});

test('004-RF-003 la marca vuelve a la portada', async ({ page }) => {
  for (const { route } of pages) {
    await page.goto(route);
    await page.locator('header').getByRole('link', { name: site.brand }).click();
    await expect(page).toHaveURL('/');
  }
});

test('004-RF-004 las páginas están en el sitemap y cierran con contacto', async ({ page, request }) => {
  const routes = await sitemapRoutes(request);
  for (const { route } of pages) {
    expect(routes).toContain(route);
    await page.goto(route);
    const cta = page.locator('main > :last-child#contacto').getByTestId('contact-cta-cierre');
    await expect(cta).toHaveAttribute('href', site.contactHref);
  }
});

test('004-RF-005 cada proyecto muestra estado, problema, solución, resultado y evidencia', async ({ page, request }) => {
  await page.goto('/proyectos');
  await expect(page.locator('#proyectos article')).toHaveCount(projects.length);
  for (const { nombre, status, problema, solucion, resultado, evidence } of projects) {
    const article = page.locator('#proyectos article', { has: page.getByRole('heading', { name: nombre }) });
    for (const text of [nombre, STATUS_LABELS[status], problema, solucion, resultado]) {
      await expect(article.getByText(text, { exact: true })).toBeVisible();
    }
    for (const proof of Object.values(evidence)) {
      if (proof.kind !== 'screenshot') {
        await expect(article.locator(`a[href="${proof.url}"]`)).toBeVisible();
        continue;
      }
      const image = article.getByRole('img', { name: proof.alt });
      await expect(image).toBeVisible();
      expect((await request.get((await image.getAttribute('src'))!)).status()).toBe(200);
    }
  }
});

test('004-RF-007 Almaceo está en producción y Repartija, si aparece, es prototipo', async ({ page }) => {
  await page.goto('/proyectos');
  const state = (name: string) => page.locator('#proyectos article', { has: page.getByRole('heading', { name }) });
  await expect(state('Almaceo').getByText('En producción', { exact: true })).toBeVisible();
  if (projects.some(({ nombre }) => nombre === 'Repartija')) {
    await expect(state('Repartija').getByText('Prototipo', { exact: true })).toBeVisible();
  }
});

test('004-CA-004 004-RF-008 cada área muestra un caso con problema, solución, proyecto y estado', async ({ page }) => {
  await page.goto('/como-lo-construyo');
  for (const area of Object.keys(AREA_LABELS) as Area[]) {
    const entry = cases.find((item) => item.area === area)!;
    const { status } = projects.find(({ nombre }) => nombre === entry.proyecto)!;
    const article = page.locator(`#casos article[data-area="${area}"]`).first();
    for (const text of [AREA_LABELS[area], entry.problema, entry.solucion, `${entry.proyecto} · ${STATUS_LABELS[status]}`]) {
      await expect(article.getByText(text, { exact: true })).toBeVisible();
    }
  }
});

test('004-RF-010 la página lista las herramientas del contenido', async ({ page }) => {
  await page.goto('/como-lo-construyo');
  await expect(page.locator('#herramientas li')).toHaveText(tools);
});

test('004-RF-011 los casos no llevan direcciones, claves ni cifras', () => {
  for (const { problema, solucion } of cases) {
    expect(`${problema} ${solucion}`).not.toMatch(/https?:|@|sb_|eyJ|\d/);
  }
});

test('004-CA-005 004-RF-012 ninguna página muestra cifras sin fuente', async ({ page, request }) => {
  for (const route of await sitemapRoutes(request)) {
    await page.goto(route);
    expect(await unsourcedFigures(page), route).toEqual([]);
  }
});

test('004-RF-013 la portada reparte hacia las tres páginas', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > [data-card]').evaluateAll((cards) => cards.map((card) => card.id));
  expect(ids).toEqual(['oferta', 'paginas', 'quien-soy', 'contacto']);
  const links = page.locator('#paginas a');
  await expect(links).toHaveCount(pages.length);
  for (const [index, { route, menu, resumen }] of pages.entries()) {
    await expect(links.nth(index)).toHaveAttribute('href', route);
    await expect(links.nth(index)).toContainText(menu);
    await expect(links.nth(index)).toContainText(resumen);
  }
});

test('004-CA-006 la portada no repite párrafos de las páginas interiores', async ({ page }) => {
  const paragraphs = async (route: string) => {
    await page.goto(route);
    return (await page.locator('main p, main dd').allInnerTexts()).map((text) => text.trim());
  };
  const home = await paragraphs('/');
  for (const { route } of pages) {
    const inner = await paragraphs(route);
    expect(inner.filter((text) => home.includes(text)), route).toEqual([]);
  }
});

test('004-CA-002 a 360 px no hay scroll horizontal ni más de 6 superficies con desenfoque', async ({ page, request }) => {
  for (const route of await sitemapRoutes(request)) {
    await page.goto(route);
    expect(await hasHorizontalScroll(page), route).toBe(false);
    const blurred = await page.evaluate(
      () => [...document.querySelectorAll('*')].filter((el) => getComputedStyle(el).backdropFilter !== 'none').length,
    );
    expect(blurred, route).toBeLessThanOrEqual(6);
  }
});

test('004-CA-002 las tarjetas de cada página quedan separadas', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of await sitemapRoutes(request)) {
    await page.goto(route);
    const gaps = await page.locator('main > [data-card]').evaluateAll((cards) => {
      const boxes = cards.map((card) => card.getBoundingClientRect());
      // Con movimiento reducido no hay desplazamiento de entrada que altere la medida.
      return boxes.slice(1).map((box, index) => Math.round(box.top - boxes[index].bottom));
    });
    for (const gap of gaps) expect(gap, route).toBeGreaterThan(0);
  }
});
