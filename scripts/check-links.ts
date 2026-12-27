// 002-RF-007: avisa de evidencias que no responden. Informativo: siempre termina en 0.
import { projects } from '../data/projects.ts';

export type BrokenLink = { url: string; status: string };

export async function brokenLinks(urls: string[]): Promise<BrokenLink[]> {
  const results = await Promise.all(
    urls.map(async (url) => {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
        return response.ok ? null : { url, status: String(response.status) };
      } catch (error) {
        return { url, status: error instanceof Error ? error.message : 'error de red' };
      }
    }),
  );
  return results.filter((result) => result !== null);
}

if (process.argv[1]?.endsWith('check-links.ts')) {
  const args = process.argv.slice(2);
  const urls = args.length
    ? args
    : // Las capturas son archivos propios; su existencia se comprueba al compilar.
      projects.flatMap(({ evidence }) =>
        Object.values(evidence)
          .filter(({ kind }) => kind !== 'screenshot')
          .map(({ url }) => url),
      );
  const broken = await brokenLinks(urls);
  for (const { url, status } of broken) console.log(`::warning::Evidencia sin respuesta: ${url} (${status})`);
  console.log(`${urls.length} enlaces revisados, ${broken.length} con problemas.`);
}
