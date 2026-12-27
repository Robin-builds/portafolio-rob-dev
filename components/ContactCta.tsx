import { site } from '../lib/site.ts';
import styles from './ContactCta.module.css';

const TEST_IDS = { encabezado: 'contact-cta', cierre: 'contact-cta-cierre' };

export function ContactCta({ placement }: { placement: keyof typeof TEST_IDS }) {
  return (
    <a className={styles.cta} data-testid={TEST_IDS[placement]} href={site.contactHref}>
      {site.contactLabel}
    </a>
  );
}
