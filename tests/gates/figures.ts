import type { Page } from '@playwright/test';

/** Textos visibles con dígitos fuera de un elemento data-cifra (cifra con fuente declarada). */
export async function unsourcedFigures(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const found: string[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement!;
      if (parent.closest('script, style, template, [data-cifra]')) continue;
      if (parent.checkVisibility() && /\d/.test(node.textContent!)) found.push(node.textContent!.trim());
    }
    return found;
  });
}
