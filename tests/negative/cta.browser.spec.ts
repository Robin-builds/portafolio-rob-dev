import { expect, test } from '@playwright/test';
import { ctaProblems } from '../gates/cta.ts';

const HREF = 'https://example.com/contacto';
const cta = (attrs: string) => `<a data-testid="contact-cta" ${attrs}>Escríbeme</a>`;

const violations: [string, string][] = [
  ['sin CTA', '<p>Hola</p>'],
  ['con otro destino', cta('href="https://example.com/otro"')],
  ['fuera de la pantalla', cta(`href="${HREF}" style="position:absolute;left:400px"`)],
  ['bajo el pliegue', `<div style="height:2000px"></div>${cta(`href="${HREF}"`)}`],
];

for (const [name, body] of violations) {
  test(`FR-004 rechaza una página ${name}`, async ({ page }) => {
    await page.setContent(body);
    expect(await ctaProblems(page, HREF)).not.toEqual([]);
  });
}

test('FR-005 el smoke rechaza una vista previa con CTA incorrecto y acepta la correcta', async ({ page }) => {
  await page.setContent(cta('href="https://example.com/mal"'));
  expect(await ctaProblems(page, HREF)).not.toEqual([]);
  await page.setContent(cta(`href="${HREF}"`));
  expect(await ctaProblems(page, HREF)).toEqual([]);
});
