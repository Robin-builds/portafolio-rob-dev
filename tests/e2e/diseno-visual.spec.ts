import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { linkTargets, visibleText } from '../gates/visible-text.ts';

const fixture = (name: string) => readFileSync(`tests/fixtures/${name}`, 'utf8').replace(/\r\n/g, '\n').trimEnd();

test('003-CA-008 003-RF-013 el texto visible y los enlaces son los de antes del rediseño', async ({ page }) => {
  await page.goto('/');
  expect(await visibleText(page)).toBe(fixture('home-text.txt'));
  expect(await linkTargets(page)).toBe(fixture('home-links.txt'));
});
