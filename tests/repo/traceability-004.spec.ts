import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { testTitles } from '../gates/titles.ts';

const spec = readFileSync('specs/004-paginas-y-proyectos/spec.md', 'utf8');
const required = [...spec.matchAll(/^- \*\*(004-RF-\d{3})\*\*/gm)].map(([, id]) => id);

test('004-CA-007 cada requisito de la spec tiene una prueba con su ID', () => {
  const titles = testTitles(['tests']);
  expect(required).toHaveLength(14);
  expect(required.filter((id) => !titles.some((title) => title.includes(id)))).toEqual([]);
});
