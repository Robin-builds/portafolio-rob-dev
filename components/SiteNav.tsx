'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { pages } from '../data/pages.ts';
import styles from './SiteHeader.module.css';

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Secciones" className={styles.nav}>
      {pages.map(({ route, menu }) => (
        <Link key={route} href={route} aria-current={pathname === route ? 'page' : undefined}>
          {menu}
        </Link>
      ))}
    </nav>
  );
}
