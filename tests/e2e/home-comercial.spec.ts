import { expect, test } from '@playwright/test';
import { home } from '../../data/home.ts';
import { jargon } from '../../data/jargon.ts';
import { projects } from '../../data/projects.ts';
import { site } from '../../lib/site.ts';
import { unsourcedFigures } from '../gates/figures.ts';
import { jargonFound } from '../gates/jargon.ts';
import { brokenInternalLinks } from '../gates/links.ts';
import { sitemapRoutes } from '../gates/routes.ts';

test('002-RF-001 a 360x640 se ven titular, para quién y contacto sin hacer scroll', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  const cta = (await page.getByTestId('contact-cta').boundingBox())!;
  for (const element of [page.locator('h1'), page.getByText(home.audiencia)]) {
    const box = (await element.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(640);
    expect(box.y + box.height <= cta.y || cta.y + cta.height <= box.y).toBe(true);
  }
  expect(cta.y + cta.height).toBeLessThanOrEqual(640);
});

test('002-RF-002 la sección de servicios muestra cada servicio y su problema', async ({ page }) => {
  await page.goto('/servicios');
  const section = page.locator('#servicios');
  for (const { nombre, problema } of home.servicios) {
    await expect(section.getByText(nombre)).toBeVisible();
    await expect(section.getByText(problema)).toBeVisible();
  }
});

test('002-RF-003 004-RF-014 004-CA-005 la capa de cliente no usa jerga técnica', async ({ page }) => {
  for (const route of ['/', '/servicios', '/proyectos']) {
    await page.goto(route);
    expect(await jargonFound(page, jargon), route).toEqual([]);
  }
});

test('002-RF-004 hay contacto arriba y al cierre, y el de arriba acompaña al hacer scroll', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header').getByTestId('contact-cta')).toBeVisible();
  await expect(page.locator('main > :last-child#contacto').getByTestId('contact-cta-cierre')).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.getByTestId('contact-cta')).toBeInViewport();
});

test('002-RF-005 ambos contactos abren WhatsApp con el destino configurado', async ({ page }) => {
  await page.goto('/');
  for (const id of ['contact-cta', 'contact-cta-cierre']) {
    await expect(page.getByTestId(id)).toHaveAttribute('href', site.contactHref);
  }
});

test('002-RF-006 cada proyecto enlaza su evidencia por plataforma en otra pestaña', async ({ page }) => {
  await page.goto('/proyectos');
  for (const { nombre, evidence } of projects) {
    const article = page.locator('#proyectos article', { has: page.getByRole('heading', { name: nombre }) });
    const links = Object.values(evidence).filter(({ kind }) => kind !== 'screenshot');
    await expect(article.getByRole('link')).toHaveCount(links.length);
    for (const { url } of links) {
      const link = article.locator(`a[href="${url}"]`);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }
});

test('002-RF-009 el bloque quién soy tiene entre 1 y 120 palabras', async ({ page }) => {
  await page.goto('/');
  const words = (await page.locator('#quien-soy p').allInnerTexts()).join(' ').trim().split(/\s+/);
  expect(words.join('')).not.toBe('');
  expect(words.length).toBeLessThanOrEqual(120);
});

test('002-RF-010 GitHub y LinkedIn abren en pestaña nueva', async ({ page }) => {
  await page.goto('/');
  for (const [name, url] of [['GitHub', site.profiles.github], ['LinkedIn', site.profiles.linkedin]]) {
    const link = page.locator('#quien-soy').getByRole('link', { name });
    await expect(link).toHaveAttribute('href', url);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('002-RF-013 la home define título, descripción y vista previa con imagen', async ({ page, request }) => {
  await page.goto('/');
  expect((await page.title()).trim()).not.toBe('');
  for (const selector of ['name="description"', 'property="og:title"', 'property="og:description"']) {
    await expect(page.locator(`meta[${selector}]`)).toHaveAttribute('content', /\S/);
  }
  const image = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!);
  const response = await request.get(`${image.pathname}${image.search}`);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/png');
});

test('002-RF-011 los enlaces internos llevan a algún lado y la navegación tiene nombre', async ({ page, request }) => {
  for (const route of await sitemapRoutes(request)) {
    await page.goto(route);
    expect(await brokenInternalLinks(page, request), route).toEqual([]);
  }
});

test('002-RF-008 la home no muestra cifras sin fuente', async ({ page }) => {
  await page.goto('/');
  expect(await unsourcedFigures(page)).toEqual([]);
});
