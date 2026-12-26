import { expect, test } from '@playwright/test';
import { site } from '../../lib/site.ts';

const CHILEAN_MOBILE = /^\+569\d{8}$/;

test('FR-015 el número configurado es un móvil chileno en E.164', () => {
  expect(site.whatsappNumber).toMatch(CHILEAN_MOBILE);
  expect(site.contactHref.endsWith(site.whatsappNumber.slice(1))).toBe(true);
  expect(site.brand.trim()).not.toBe('');
  expect(site.contactLabel.trim()).not.toBe('');
});

test('FR-015 rechaza un número sin el 9', () => {
  expect('+56' + '12345678').not.toMatch(CHILEAN_MOBILE);
});
