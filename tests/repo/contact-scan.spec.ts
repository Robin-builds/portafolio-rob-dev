import { expect, test } from '@playwright/test';
import { contactLeaks } from '../gates/contact-scan.ts';

test('FR-003 ningún archivo fuera de lib/site.ts escribe datos de contacto', () => {
  expect(contactLeaks(process.cwd())).toEqual([]);
});
