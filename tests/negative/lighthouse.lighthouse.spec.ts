import { expect, test } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Aplica la configuración real de la puerta a un reporte fijo.
function assertReport(fixture: string) {
  const root = mkdtempSync(path.join(tmpdir(), 'lhci-'));
  mkdirSync(path.join(root, '.lighthouseci'));
  copyFileSync(path.join('tests/fixtures/lighthouse', fixture), path.join(root, '.lighthouseci', 'lhr-1.json'));
  return spawnSync(
    process.execPath,
    [path.resolve('node_modules/@lhci/cli/src/cli.js'), 'assert', `--config=${path.resolve('lighthouserc.cjs')}`],
    { cwd: root, encoding: 'utf8' },
  );
}

test('FR-010 un puntaje de 0,89 bloquea', () => {
  const run = assertReport('score-089.json');
  expect(run.status).not.toBe(0);
  expect(run.stdout + run.stderr).toContain('categories');
});

test('FR-010 un puntaje igual al umbral pasa', () => {
  expect(assertReport('score-090.json').status).toBe(0);
});

test('003-CA-006 un CLS de 0,11 bloquea', () => {
  const run = assertReport('cls-011.json');
  expect(run.status).not.toBe(0);
  expect(run.stdout + run.stderr).toContain('cumulative-layout-shift');
});
