import { expect, test } from '@playwright/test';
import { tokens } from '../../lib/tokens.ts';
import { paresFallidos, ratio } from '../gates/contrast.ts';

test('003-CA-003 003-RF-009 cada par de texto y superficie cumple AA en el peor fondo', () => {
  expect(ratio('#000000', '#FFFFFF')).toBeCloseTo(21);
  expect(paresFallidos(tokens)).toEqual([]);
});

test('003-CA-003 003-RF-009 un texto del color del fondo no pasa', () => {
  const malos = { ...tokens, colores: { ...tokens.colores, textoSuave: tokens.colores.fondo } };
  expect(paresFallidos(malos).length).toBeGreaterThan(0);
});
