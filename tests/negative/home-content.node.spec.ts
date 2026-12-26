import { expect, test } from '@playwright/test';
import { defineHome, type HomeContent } from '../../lib/home.ts';

const valid: HomeContent = {
  titular: 'Titular',
  audiencia: 'Para pymes',
  descripcion: 'Descripción',
  servicios: [{ nombre: 'Servicio', problema: 'Problema' }],
  cifras: [],
  quienSoy: { texto: 'Hola' },
};
const service = (problema: string): HomeContent => ({ ...valid, servicios: [{ nombre: 'Servicio', problema }] });
const bio = (words: number): HomeContent => ({ ...valid, quienSoy: { texto: Array(words).fill('a').join(' ') } });

test('002-RF-002 una frase de 140 caracteres pasa y una de 141 falla', () => {
  expect(() => defineHome(service('a'.repeat(140)))).not.toThrow();
  expect(() => defineHome(service('a'.repeat(141)))).toThrow('problema');
});

test('002-RF-009 un bloque de 120 palabras pasa y uno de 121 falla', () => {
  expect(() => defineHome(bio(120))).not.toThrow();
  expect(() => defineHome(bio(121))).toThrow('quienSoy.texto');
  expect(() => defineHome(bio(0))).toThrow('quienSoy.texto');
});

test('002-RF-008 una cifra sin fuente detiene la compilación', () => {
  const figure = { valor: '10', etiqueta: 'años', fuente: ' ' };
  expect(() => defineHome({ ...valid, cifras: [figure] })).toThrow('fuente');
  expect(() => defineHome({ ...valid, cifras: [{ ...figure, fuente: 'Contrato' }] })).not.toThrow();
});

test('002-RF-008 un dígito en un texto libre detiene la compilación', () => {
  expect(() => defineHome({ ...valid, titular: 'Con 10 años' })).toThrow('titular');
  expect(() => defineHome(service('Atiende 24 horas'))).toThrow('problema');
});
