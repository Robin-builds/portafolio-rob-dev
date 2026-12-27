import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { CONTACT_PATTERN } from '../../scripts/contact-pattern.mjs';

const DIRS = ['app', 'components', 'data', 'lib', 'public'];
const TEXT = /\.(ts|tsx|js|jsx|mjs|cjs|css|json|md|mdx|txt|html|svg|xml|webmanifest)$/i;
const SOURCE = path.join('lib', 'site.ts');

/** Archivos, relativos a `root`, que escriben datos de contacto fuera de lib/site.ts. */
export function contactLeaks(root: string): string[] {
  const pattern = new RegExp(CONTACT_PATTERN, 'i');
  return DIRS.filter((dir) => existsSync(path.join(root, dir))).flatMap((dir) =>
    readdirSync(path.join(root, dir), { recursive: true, encoding: 'utf8' })
      .map((file) => path.join(dir, file))
      .filter((file) => TEXT.test(file) && file !== SOURCE)
      .filter((file) => pattern.test(readFileSync(path.join(root, file), 'utf8'))),
  );
}
