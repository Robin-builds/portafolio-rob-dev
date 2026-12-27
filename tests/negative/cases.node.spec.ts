import { expect, test } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { defineCases, defineTools, type TechCase } from '../../lib/cases.ts';
import type { Project } from '../../lib/projects.ts';

const projects: Project[] = [
  {
    nombre: 'n',
    status: 'beta',
    evidence: { web: { kind: 'repo', url: 'https://example.com' } },
    problema: 'p',
    solucion: 's',
    resultado: 'r',
  },
];
const cases: TechCase[] = (['android', 'datos', 'panel', 'pagos'] as const).map((area) => ({
  area,
  problema: 'p',
  solucion: 's',
  proyecto: 'n',
}));
const withFirst = (change: Partial<TechCase>) => [{ ...cases[0], ...change }, ...cases.slice(1)];

test('004-CA-003 004-RF-008 un área sin casos detiene la compilación', () => {
  expect(() => defineCases(cases, projects)).not.toThrow();
  for (const { area } of cases) {
    expect(() => defineCases(cases.filter((entry) => entry.area !== area), projects)).toThrow(area);
  }
});

test('004-CA-003 004-RF-009 largos, textos y proyecto de origen', () => {
  for (const [field, max] of [['problema', 140], ['solucion', 200]] as const) {
    expect(() => defineCases(withFirst({ [field]: 'a'.repeat(max) }), projects)).not.toThrow();
    for (const value of ['a'.repeat(max + 1), '  ', 'Con 10 usuarios']) {
      expect(() => defineCases(withFirst({ [field]: value }), projects)).toThrow(field);
    }
  }
  expect(() => defineCases(withFirst({ proyecto: 'otro' }), projects)).toThrow('proyecto');
});

test('004-CA-003 004-RF-010 las herramientas salen de una lista cerrada, sin vacíos ni repetidos', () => {
  expect(() => defineTools(['Git'])).not.toThrow();
  expect(() => defineTools([])).toThrow('vacía');
  expect(() => defineTools(['Git', 'Git'])).toThrow('repetida');
  const run = spawnSync(
    process.execPath,
    ['node_modules/typescript/bin/tsc', '-p', 'tests/fixtures/projects', '--pretty', 'false'],
    { encoding: 'utf8' },
  );
  expect(run.stdout).toContain('bad-area.ts');
  expect(run.stdout).toContain('bad-tool.ts');
});
