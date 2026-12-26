import type { Page } from '@playwright/test';

/** Devuelve los problemas del CTA de contacto; lista vacía significa que pasa. */
export async function ctaProblems(page: Page, expectedHref: string): Promise<string[]> {
  return page.evaluate((href) => {
    const found = document.querySelectorAll<HTMLElement>('[data-testid="contact-cta"]');
    if (found.length !== 1) return [`se esperaba 1 CTA y hay ${found.length}`];

    const cta = found[0];
    const problems: string[] = [];
    if (cta.tagName !== 'A') problems.push('el CTA no es un enlace');
    if (cta.getAttribute('href') !== href) problems.push('el CTA apunta a otro destino');
    if (!(cta.getAttribute('aria-label') ?? cta.textContent ?? '').trim()) {
      problems.push('el CTA no tiene texto accesible');
    }

    const box = cta.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    const inside =
      box.width > 0 && box.height > 0 &&
      box.left >= 0 && box.right <= clientWidth &&
      box.top >= 0 && box.bottom <= clientHeight;
    const top = inside && document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    const style = getComputedStyle(cta);
    if (!inside || !top || !cta.contains(top) || style.opacity === '0') {
      problems.push('el CTA no está visible completo sin hacer scroll');
    }
    return problems;
  }, expectedHref);
}
