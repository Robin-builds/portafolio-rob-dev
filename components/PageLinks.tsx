import Link from 'next/link';
import { pages } from '../data/pages.ts';
import styles from './PageLinks.module.css';

export function PageLinks() {
  return (
    <section id="paginas" data-card>
      <h2>Por dónde quieres empezar</h2>
      <ul className={styles.list}>
        {pages.map(({ route, menu, resumen }) => (
          <li key={route}>
            <Link href={route} className={styles.link}>
              <span className={styles.name}>{menu}</span>
              <span className={styles.summary}>{resumen}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
