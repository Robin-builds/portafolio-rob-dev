import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { CONTACT_PATTERN } from './scripts/contact-pattern.mjs';

const message = 'Los datos de contacto solo se escriben en lib/site.ts (FR-003).';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'next-env.d.ts', 'tests/fixtures/**', 'test-results/**', '.lighthouseci/**']),
  {
    files: ['**/*.cjs'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: ['{app,components,data,lib}/**/*.{ts,tsx,js,jsx,mjs}'],
    ignores: ['lib/site.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=/${CONTACT_PATTERN}/i]`, message },
        { selector: `TemplateElement[value.raw=/${CONTACT_PATTERN}/i]`, message },
        { selector: `JSXText[value=/${CONTACT_PATTERN}/i]`, message },
      ],
    },
  },
]);
