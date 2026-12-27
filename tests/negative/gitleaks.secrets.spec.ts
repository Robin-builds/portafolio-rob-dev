import { expect, test } from '@playwright/test';
import { execFileSync, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const gitleaks = process.env.GITLEAKS_BIN || 'gitleaks';
const installed = spawnSync(gitleaks, ['version']).status === 0;

test('FR-012 gitleaks detecta un token en un commit', () => {
  // En CI la ausencia del binario es un error, no un motivo para omitir.
  test.skip(!installed && !process.env.CI, 'gitleaks no está instalado');
  expect(installed, 'falta el binario de gitleaks').toBe(true);

  const root = mkdtempSync(path.join(tmpdir(), 'secreto-'));
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args]);
  git('init', '-q');
  // Token falso generado en ejecución: nunca queda en este repo.
  const token = `ghp_${randomBytes(27).toString('base64').replace(/[^A-Za-z0-9]/g, 'a').slice(0, 36)}`;
  writeFileSync(path.join(root, 'config.js'), `const token = "${token}";\n`);
  git('add', '.');
  git('-c', 'user.name=prueba', '-c', 'user.email=prueba@localhost', 'commit', '-qm', 'caso');

  expect(spawnSync(gitleaks, ['git', '--redact', '--exit-code', '1', root]).status).toBe(1);
});
