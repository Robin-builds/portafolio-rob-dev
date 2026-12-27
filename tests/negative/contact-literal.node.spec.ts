import { expect, test } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { contactLeaks } from '../gates/contact-scan.ts';

// Los literales prohibidos se arman en ejecución para no activar la propia puerta.
const digits = ['1234', '5678'];
const samples = {
  'enlace wa.me': `https://wa.${'me'}/000`,
  'número pegado': `+569${digits.join('')}`,
  'número con espacios': `+56 9 ${digits.join(' ')}`,
  'número con guiones y sin +': `56-9-${digits.join('-')}`,
  correo: `mail${'to'}:alguien@example.com`,
};

// ESLint corre como proceso aparte, igual que en CI.
function lint(code: string) {
  const run = spawnSync(
    process.execPath,
    ['node_modules/eslint/bin/eslint.js', '--stdin', '--stdin-filename', 'components/Caso.tsx', '--format', 'json'],
    { input: code, encoding: 'utf8' },
  );
  const [result] = JSON.parse(run.stdout) as [{ messages: { ruleId: string | null }[] }];
  return result.messages.filter((message) => message.ruleId === 'no-restricted-syntax');
}

for (const [name, value] of Object.entries(samples)) {
  test(`FR-003 ESLint rechaza ${name}`, () => {
    expect(lint(`export const x = '${value}';`)).toHaveLength(1);
    expect(lint(`export const x = \`${value}\`;`)).toHaveLength(1);
    expect(lint(`export const X = () => <p>${value}</p>;`)).toHaveLength(1);
  });
}

test('FR-003 el escaneo rechaza un contacto escrito en un CSS', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'contacto-'));
  mkdirSync(path.join(root, 'components'));
  writeFileSync(path.join(root, 'components', 'x.css'), `a::after { content: "${samples['número con espacios']}"; }`);
  expect(contactLeaks(root)).toEqual([path.join('components', 'x.css')]);
});
