import type { APIRequestContext, Page } from '@playwright/test';

/** Anclas sin destino, rutas internas que no responden 200 y navegación sin nombre accesible. */
export async function brokenInternalLinks(page: Page, request: APIRequestContext): Promise<string[]> {
  const { hrefs, unnamed, path } = await page.evaluate(() => {
    const named = (element: Element) =>
      Boolean((element.getAttribute('aria-label') ?? element.textContent ?? '').trim()) ||
      element.hasAttribute('aria-labelledby');
    return {
      path: window.location.pathname,
      hrefs: [...document.querySelectorAll('a[href]')]
        .map((a) => a.getAttribute('href')!)
        .filter((href) => href.startsWith('#') || (href.startsWith('/') && !href.startsWith('//'))),
      unnamed: [...document.querySelectorAll('nav, nav a, nav button')]
        .filter((element) =>
          element.tagName === 'NAV'
            ? !element.hasAttribute('aria-label') && !element.hasAttribute('aria-labelledby')
            : !named(element),
        )
        .map((element) => `sin nombre: ${element.tagName.toLowerCase()} ${element.getAttribute('href') ?? ''}`.trim()),
    };
  });

  const problems = [...unnamed];
  for (const href of hrefs) {
    const [target, anchor] = href.split('#');
    const samePage = target === '' || target === path;
    let html = '';
    if (!samePage) {
      const response = await request.get(target);
      if (response.status() !== 200) {
        problems.push(`ruta inexistente: ${href}`);
        continue;
      }
      html = await response.text();
    }
    if (anchor === undefined) continue;
    const found = samePage
      ? await page.evaluate((id) => Boolean(document.getElementById(id)), anchor)
      : html.includes(`id="${anchor}"`);
    if (!found) problems.push(`ancla inexistente: ${href}`);
  }
  return problems;
}
