import type { APIRequestContext } from '@playwright/test';

export const MISSING_ROUTE = '/ruta-que-no-existe';

export async function sitemapRoutes(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
}
