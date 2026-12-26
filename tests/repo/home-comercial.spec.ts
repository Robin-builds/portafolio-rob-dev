import { expect, test } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

function filesWith(dirs: string[], pattern: RegExp): string[] {
  return dirs.flatMap((dir) =>
    readdirSync(dir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(ts|tsx)$/.test(file))
      .map((file) => path.join(dir, file))
      .filter((file) => pattern.test(readFileSync(file, 'utf8'))),
  );
}

test('002-RF-012 ninguna prueba está saltada ni aislada', () => {
  // Se arma en ejecución para que este archivo no se detecte a sí mismo.
  // Única excepción: un skip condicionado a process.env.CI, que nunca salta en CI.
  const forbidden = new RegExp(
    `\\btest(\\.describe)?\\.(${['skip', 'fixme', 'only'].join('|')})\\b(?![^\\n]*!process\\.env\\.CI)`,
  );
  expect(filesWith(['tests'], forbidden)).toEqual([]);
});

test('002-RF-006 los datos publicados no llevan valores de relleno', () => {
  expect(filesWith(['lib', 'data'], /PENDIENTE|example\.com/)).toEqual([]);
});
