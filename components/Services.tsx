import { home } from '../data/home.ts';
import styles from './Services.module.css';

export function Services() {
  return (
    <section id="servicios" data-card>
      <h2>Qué puedo hacer por tu negocio</h2>
      <ul className={styles.list}>
        {home.servicios.map(({ nombre, problema }) => (
          <li key={nombre} className={styles.item}>
            <h3>{nombre}</h3>
            <p>{problema}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
