import { expect, test } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const script = path.resolve('scripts/check-spec.ts');
const check = (branch: string, cwd: string) => spawnSync(process.execPath, [script, branch], { cwd }).status;

test('FR-008 rechaza una rama numerada sin spec', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'spec-'));
  expect(check('999-x', root)).toBe(1);
  expect(check('arreglo-menor', root)).toBe(0);
  mkdirSync(path.join(root, 'specs', '999-x'), { recursive: true });
  writeFileSync(path.join(root, 'specs', '999-x', 'spec.md'), '# x');
  expect(check('999-x', root)).toBe(0);
});
