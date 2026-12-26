import { expect, test } from '@playwright/test';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { colorLeaks } from '../../scripts/color-scan.ts';

function scan(file: string, content: string): string[] {
  const root = mkdtempSync(path.join(tmpdir(), 'colores-'));
  mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
  writeFileSync(path.join(root, file), content);
  return colorLeaks(root);
}

const prohibidos: [string, string, string][] = [
  ['hex corto', 'components/x.css', 'a { color: #fff; }'],
  ['hex largo', 'components/x.tsx', "export const c = '#0D1519';"],
  ['rgb', 'components/x.css', 'a { color: rgb(0 0 0); }'],
  ['rgba', 'components/x.css', 'a { color: rgba(0,0,0,.5); }'],
  ['hsl', 'components/x.css', 'a { color: hsl(0 0% 0%); }'],
  ['oklch', 'components/x.css', 'a { color: oklch(0.5 0.1 200); }'],
  ['nombre en CSS', 'components/x.css', 'a { color: white; }'],
  ['nombre en un degradado', 'app/x.css', 'a { background-image: linear-gradient(\n  red,\n  transparent\n); }'],
  ['nombre en estilo TSX', 'components/x.tsx', "export const s = { color: 'red' };"],
  ['nombre en borde TSX', 'components/x.tsx', "export const s = { borderBottom: '1px solid white' };"],
];

const permitidos: [string, string, string][] = [
  ['variable', 'components/x.css', 'a { color: var(--color-texto); }'],
  ['palabras clave', 'components/x.css', 'a { color: inherit; background: transparent; border-color: currentColor; }'],
  ['ancla', 'components/x.tsx', 'export const A = () => <a href="/#servicios">x</a>;'],
  ['white-space', 'components/x.css', 'a { white-space: nowrap; }'],
  ['comentario', 'components/x.css', '/* antes: #fff */ a { margin: 0; }'],
  ['archivo de tokens', 'lib/tokens.ts', "export const c = '#0D1519';"],
];

for (const [nombre, file, content] of prohibidos) {
  test(`003-CA-001 003-RF-001 rechaza ${nombre}`, () => {
    expect(scan(file, content)).toEqual([path.normalize(file)]);
  });
}

for (const [nombre, file, content] of permitidos) {
  test(`003-CA-001 003-RF-001 permite ${nombre}`, () => {
    expect(scan(file, content)).toEqual([]);
  });
}
