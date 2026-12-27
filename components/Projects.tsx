import Image from 'next/image';
import { projects } from '../data/projects.ts';
import { STATUS_LABELS } from '../lib/projects.ts';
import styles from './Projects.module.css';

const PLATFORM = { android: 'Ver en Google Play', web: 'Ver sitio web' };

export function Projects() {
  return (
    <section id="proyectos" data-card>
      <h2>En qué he trabajado</h2>
      <ul className={styles.list}>
        {projects.map(({ nombre, status, problema, solucion, resultado, evidence }) => (
          <li key={nombre}>
            <article className={styles.project}>
              <h3>{nombre}</h3>
              <p className={styles.status}>{STATUS_LABELS[status]}</p>
              <dl>
                <dt>Problema</dt>
                <dd>{problema}</dd>
                <dt>Solución</dt>
                <dd>{solucion}</dd>
                <dt>Resultado</dt>
                <dd>{resultado}</dd>
              </dl>
              <ul className={styles.proofs}>
                {(Object.keys(PLATFORM) as (keyof typeof PLATFORM)[]).map((platform) => {
                  const proof = evidence[platform];
                  if (!proof) return null;
                  return (
                    <li key={platform}>
                      {proof.kind === 'screenshot' ? (
                        <Image className={styles.shot} src={proof.url} alt={proof.alt} width={360} height={780} />
                      ) : (
                        <a href={proof.url} target="_blank" rel="noopener noreferrer">
                          {PLATFORM[platform]}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
