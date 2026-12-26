import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

/** Títulos de las pruebas declaradas en los archivos *.spec.ts de las rutas dadas. */
export function testTitles(paths: string[]): string[] {
  const files = paths.flatMap((entry) =>
    statSync(entry).isDirectory()
      ? readdirSync(entry, { recursive: true, encoding: 'utf8' }).map((file) => path.join(entry, file))
      : [entry],
  );
  return files
    .filter((file) => file.endsWith('.spec.ts'))
    .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/^\s*test\(\s*(['"`])(.*?)\1/gm)].map((m) => m[2]));
}
