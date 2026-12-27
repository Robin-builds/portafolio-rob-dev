import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { testTitles } from '../gates/titles.ts';

const spec = readFileSync('specs/003-diseno-visual/spec.md', 'utf8');
const required = [...spec.matchAll(/^- \*\*(003-RF-\d{3})\*\*/gm)].map(([, id]) => id)
  // Retirado por la spec 004: el texto ya no está congelado.
  .filter((id) => id !== '003-RF-013');
const missing = (ids: string[], dirs: string[]) => {
  const titles = testTitles(dirs);
  return ids.filter((id) => !titles.some((title) => title.includes(id)));
};

test('003-CA-009 cada requisito de la spec tiene una prueba con su ID', () => {
  expect(required).toHaveLength(13);
  expect(missing(required, ['tests'])).toEqual([]);
});

test('003-CA-001 las puertas de color y contraste tienen un caso violador', () => {
  expect(missing(['003-RF-001', '003-RF-009'], ['tests/negative'])).toEqual([]);
});
