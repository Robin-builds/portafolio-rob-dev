import { home } from '../data/home.ts';
import { site } from '../lib/site.ts';
import styles from './About.module.css';

export function About() {
  return (
    <section id="quien-soy" data-card>
      <h2>Quién soy</h2>
      <p>{home.quienSoy.texto}</p>
      {home.cifras.length > 0 && (
        <ul>
          {home.cifras.map(({ valor, etiqueta }) => (
            <li key={etiqueta} data-cifra>
              {valor} {etiqueta}
            </li>
          ))}
        </ul>
      )}
      <ul className={styles.links}>
        <li>
          <a href={site.profiles.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a href={site.profiles.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}
