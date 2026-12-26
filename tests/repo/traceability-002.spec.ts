import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { testTitles } from '../gates/titles.ts';

const spec = readFileSync('specs/002-home-comercial/spec.md', 'utf8');
const required = [...spec.matchAll(/^- \*\*(002-RF-\d{3})\*\*/gm)].map(([, id]) => id);
const missing = (ids: string[], dirs: string[]) => {
  const titles = testTitles(dirs);
  return ids.filter((id) => !titles.some((title) => title.includes(id)));
};

test('002-CA-007 cada requisito de la spec tiene una prueba con su ID', () => {
  expect(required).toHaveLength(13);
  expect(missing(required, ['tests'])).toEqual([]);
});

test('002-CA-006 cada puerta nueva tiene un caso violador', () => {
  expect(missing(['002-RF-003', '002-RF-008', '002-RF-011'], ['tests/negative'])).toEqual([]);
});
