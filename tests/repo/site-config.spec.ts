import { expect, test } from '@playwright/test';
import { site } from '../../lib/site.ts';

const CHILEAN_MOBILE = /^\+569\d{8}$/;

test('FR-015 el número configurado es un móvil chileno en E.164', () => {
  expect(site.whatsappNumber).toMatch(CHILEAN_MOBILE);
  expect(new URL(site.contactHref).pathname).toBe(`/${site.whatsappNumber.slice(1)}`);
  expect(site.brand.trim()).not.toBe('');
  expect(site.contactLabel.trim()).not.toBe('');
});

test('FR-015 rechaza un número sin el 9', () => {
  expect('+56' + '12345678').not.toMatch(CHILEAN_MOBILE);
});

test('002-RF-005 el enlace lleva el mensaje prellenado de la configuración', () => {
  expect(site.contactMessage.trim()).not.toBe('');
  expect(new URL(site.contactHref).searchParams.get('text')).toBe(site.contactMessage);
});
