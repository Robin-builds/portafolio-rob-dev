import { expect, test } from '@playwright/test';
import { home } from '../../data/home.ts';
import { jargon } from '../../data/jargon.ts';
import { projects } from '../../data/projects.ts';
import { site } from '../../lib/site.ts';
import { unsourcedFigures } from '../gates/figures.ts';
import { jargonFound } from '../gates/jargon.ts';
import { brokenInternalLinks } from '../gates/links.ts';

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
  await page.goto('/');
  const section = page.locator('#servicios');
  for (const { nombre, problema } of home.servicios) {
    await expect(section.getByText(nombre)).toBeVisible();
    await expect(section.getByText(problema)).toBeVisible();
  }
});

test('002-RF-003 la home no usa jerga técnica', async ({ page }) => {
  await page.goto('/');
  expect(await jargonFound(page, jargon)).toEqual([]);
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

test('002-RF-006 la home muestra un único proyecto completo con evidencia por plataforma', async ({ page }) => {
  expect(projects).toHaveLength(1);
  const [{ nombre, problema, solucion, resultado, evidence }] = projects;
  await page.goto('/');
  const section = page.locator('#proyecto');
  for (const text of [nombre, 'En producción', problema, solucion, resultado]) {
    await expect(section.getByText(text, { exact: true })).toBeVisible();
  }
  const links = section.getByRole('link');
  await expect(links).toHaveCount(Object.keys(evidence).length);
  for (const { url } of Object.values(evidence)) {
    const link = section.locator(`a[href="${url}"]`);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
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
  await page.goto('/');
  expect(await brokenInternalLinks(page, request)).toEqual([]);
});

test('002-RF-008 la home no muestra cifras sin fuente', async ({ page }) => {
  await page.goto('/');
  expect(await unsourcedFigures(page)).toEqual([]);
});
