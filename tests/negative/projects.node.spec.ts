import { expect, test } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { defineProjects, type Project } from '../../lib/projects.ts';

const valid: Project = {
  status: 'beta',
  evidence: { kind: 'repo', url: 'https://example.com' },
  problema: 'p',
  solucion: 's',
  resultado: 'r',
};

function compileFixtures(): string {
  const run = spawnSync(
    process.execPath,
    ['node_modules/typescript/bin/tsc', '-p', 'tests/fixtures/projects', '--pretty', 'false'],
    { encoding: 'utf8' },
  );
  expect(run.status).not.toBe(0);
  return run.stdout;
}

test('FR-006 un proyecto sin un campo obligatorio no compila', () => {
  const output = compileFixtures();
  for (const field of ['status', 'evidence', 'problema', 'solucion', 'resultado']) {
    expect(output).toContain(`missing-${field}.ts`);
  }
  expect(output).not.toContain('/valid.ts');
});

test('FR-007 un estado fuera de la lista no compila', () => {
  expect(compileFixtures()).toContain('bad-status.ts');
});

test('FR-006 un campo vacío o solo con espacios detiene la compilación', () => {
  expect(defineProjects([valid])).toHaveLength(1);
  for (const blank of ['', '   ']) {
    for (const field of ['problema', 'solucion', 'resultado'] as const) {
      expect(() => defineProjects([{ ...valid, [field]: blank }])).toThrow(field);
    }
    expect(() => defineProjects([{ ...valid, evidence: { kind: 'repo', url: blank } }])).toThrow('evidence.url');
  }
});
