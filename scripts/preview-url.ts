// Imprime la URL de la vista previa de Vercel para el commit del PR.
export {};
const { GITHUB_REPOSITORY, HEAD_SHA, GITHUB_TOKEN } = process.env;
if (!GITHUB_REPOSITORY || !HEAD_SHA || !GITHUB_TOKEN) {
  console.error('Faltan GITHUB_REPOSITORY, HEAD_SHA o GITHUB_TOKEN');
  process.exit(1);
}

type Deployment = { environment: string; statuses_url: string };
type Status = { state: string; environment_url?: string };

async function get<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);
  return (await response.json()) as T;
}

const deadline = Date.now() + 10 * 60_000;
const list = `https://api.github.com/repos/${GITHUB_REPOSITORY}/deployments?sha=${HEAD_SHA}`;

while (Date.now() < deadline) {
  for (const deployment of await get<Deployment[]>(list)) {
    if (!deployment.environment.startsWith('Preview')) continue;
    const [latest] = await get<Status[]>(deployment.statuses_url);
    if (latest?.state === 'success' && latest.environment_url) {
      console.log(latest.environment_url);
      process.exit(0);
    }
    if (latest?.state === 'failure' || latest?.state === 'error') {
      console.error('El despliegue de la vista previa falló');
      process.exit(1);
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 15_000));
}

console.error('No apareció una vista previa en 10 minutos');
process.exit(1);
