import { About } from '../components/About.tsx';
import { ClosingContact } from '../components/ClosingContact.tsx';
import { PageLinks } from '../components/PageLinks.tsx';
import { home } from '../data/home.ts';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.grid}>
      <section id="oferta" data-card>
        <h1>{home.titular}</h1>
        <p>{home.audiencia}</p>
      </section>
      <PageLinks />
      <About />
      <ClosingContact />
    </main>
  );
}
