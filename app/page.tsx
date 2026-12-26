import { site } from '../lib/site.ts';

export default function Home() {
  return (
    <main>
      <h1>{site.brand}</h1>
      <p>Sitios y aplicaciones para pymes en Chile. Cuéntame qué necesitas.</p>
    </main>
  );
}
