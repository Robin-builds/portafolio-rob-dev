import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { testTitles } from '../gates/titles.ts';

// FR-014 es de verificación manual (SC-005).
const MANUAL = ['FR-014'];

test('SC-003 cada requisito de la spec tiene una prueba con su ID', () => {
  const spec = readFileSync('specs/001-puertas-de-calidad/spec.md', 'utf8');
  const required = [...spec.matchAll(/^- \*\*(FR-\d{3})\*\*/gm)].map(([, id]) => id);
  expect(required.length).toBeGreaterThan(0);
  const titles = testTitles(['tests']);
  expect(required.filter((id) => !MANUAL.includes(id) && !titles.some((title) => title.includes(id)))).toEqual([]);
});
