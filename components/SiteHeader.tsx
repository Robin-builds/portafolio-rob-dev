import Link from 'next/link';
import { site } from '../lib/site.ts';
import { ContactCta } from './ContactCta.tsx';
import styles from './SiteHeader.module.css';

const SECTIONS = [
  { anchor: 'servicios', label: 'Servicios' },
  { anchor: 'proyecto', label: 'Proyecto' },
  { anchor: 'quien-soy', label: 'Quién soy' },
];

export function SiteHeader() {
  return (
    <header className={styles.header} data-glass="encabezado">
      <div className={styles.bar}>
        <span className={styles.brand}>{site.brand}</span>
        <ContactCta placement="encabezado" />
      </div>
      <nav aria-label="Secciones" className={styles.nav}>
        {SECTIONS.map(({ anchor, label }) => (
          <Link key={anchor} href={`/#${anchor}`}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
