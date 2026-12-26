import { Services } from '../components/Services.tsx';
import { home } from '../data/home.ts';

export default function Home() {
  return (
    <main>
      <h1>{home.titular}</h1>
      <p>{home.audiencia}</p>
      <Services />
    </main>
  );
}
