import type { MetadataRoute } from 'next';
import routes from '../lib/routes.json';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = host ? `https://${host}` : 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${origin}${route}` }));
}
