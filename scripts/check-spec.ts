// FR-008: una rama NNN-* necesita specs/NNN-*/spec.md.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';

const branch =
  process.argv[2] ||
  process.env.GITHUB_HEAD_REF ||
  execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();

const number = /^(\d{3})-/.exec(branch)?.[1];
const found =
  !number ||
  (existsSync('specs') &&
    readdirSync('specs').some((dir) => dir.startsWith(`${number}-`) && existsSync(`specs/${dir}/spec.md`)));

if (!found) {
  console.error(`La rama "${branch}" no tiene specs/${number}-*/spec.md`);
  process.exit(1);
}
export {};
