import { projects } from '../data/projects.ts';
import type { ProjectStatus } from '../lib/projects.ts';
import styles from './FeaturedProject.module.css';

const STATUS: Record<ProjectStatus, string> = {
  produccion: 'En producción',
  beta: 'En beta',
  prototipo: 'Prototipo',
};
const PLATFORM = { android: 'Ver en Google Play', web: 'Ver sitio web' };

export function FeaturedProject() {
  const [{ nombre, status, problema, solucion, resultado, evidence }] = projects;
  return (
    <section id="proyecto" data-card>
      <h2>Un proyecto que puedes probar</h2>
      <article className={styles.card}>
        <h3>{nombre}</h3>
        <p className={styles.status}>{STATUS[status]}</p>
        <dl>
          <dt>Problema</dt>
          <dd>{problema}</dd>
          <dt>Solución</dt>
          <dd>{solucion}</dd>
          <dt>Resultado</dt>
          <dd>{resultado}</dd>
        </dl>
        <ul className={styles.links}>
          {(Object.keys(PLATFORM) as (keyof typeof PLATFORM)[]).map((platform) => {
            const proof = evidence[platform];
            return proof ? (
              <li key={platform}>
                <a href={proof.url} target="_blank" rel="noopener noreferrer">
                  {PLATFORM[platform]}
                </a>
              </li>
            ) : null;
          })}
        </ul>
      </article>
    </section>
  );
}
