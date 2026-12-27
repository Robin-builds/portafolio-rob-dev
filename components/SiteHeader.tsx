import Link from 'next/link';
import { site } from '../lib/site.ts';
import { ContactCta } from './ContactCta.tsx';
import styles from './SiteHeader.module.css';
import { SiteNav } from './SiteNav.tsx';

export function SiteHeader() {
  return (
    <header className={styles.header} data-glass="encabezado">
      <div className={styles.bar}>
        <Link href="/" className={styles.brand}>
          {site.brand}
        </Link>
        <ContactCta placement="encabezado" />
      </div>
      <SiteNav />
    </header>
  );
}
