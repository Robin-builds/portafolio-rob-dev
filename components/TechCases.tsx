import { cases, tools } from '../data/cases.ts';
import { projects } from '../data/projects.ts';
import { AREA_LABELS } from '../lib/cases.ts';
import { STATUS_LABELS } from '../lib/projects.ts';
import styles from './TechCases.module.css';

export function TechCases() {
  return (
    <>
      <section id="casos" data-card>
        <h2>Problemas que he resuelto</h2>
        <ul className={styles.list}>
          {cases.map(({ area, problema, solucion, proyecto }) => {
            const { status } = projects.find(({ nombre }) => nombre === proyecto)!;
            return (
              <li key={problema}>
                <article className={styles.case} data-area={area}>
                  <h3>{AREA_LABELS[area]}</h3>
                  <dl>
                    <dt>Problema</dt>
                    <dd>{problema}</dd>
                    <dt>Solución</dt>
                    <dd>{solucion}</dd>
                  </dl>
                  <p className={styles.source}>
                    {proyecto} · {STATUS_LABELS[status]}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </section>
      <section id="herramientas" data-card>
        <h2>Con qué trabajo</h2>
        <ul className={styles.tools}>
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
