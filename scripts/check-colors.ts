import { colorLeaks } from './color-scan.ts';

const leaks = colorLeaks(process.cwd());
for (const file of leaks) console.error(`${file}: color literal fuera de lib/tokens.ts (003-RF-001)`);
process.exit(leaks.length ? 1 : 0);
