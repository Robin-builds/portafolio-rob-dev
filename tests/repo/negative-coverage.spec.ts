import { expect, test } from '@playwright/test';
import { testTitles } from '../gates/titles.ts';

const GATES = ['003', '004', '005', '006', '007', '008', '009', '010', '011', '012', '013', '015'];

test('SC-001 cada puerta tiene un caso violador', () => {
  const titles = testTitles(['tests/negative', 'tests/repo/site-config.spec.ts']);
  expect(GATES.filter((id) => !titles.some((title) => title.includes(`FR-${id}`)))).toEqual([]);
});
