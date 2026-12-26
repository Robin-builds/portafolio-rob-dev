import type { Page } from '@playwright/test';

/** Texto visible de la página con los espacios normalizados. */
export async function visibleText(page: Page): Promise<string> {
  return page.evaluate(() => document.body.innerText.split(/\s+/).filter(Boolean).join(' '));
}

/** Destino de cada enlace, uno por línea, en orden de DOM. */
export async function linkTargets(page: Page): Promise<string> {
  return page.evaluate(() =>
    [...document.querySelectorAll('body a')].map((a) => a.getAttribute('href')).join('\n'),
  );
}
