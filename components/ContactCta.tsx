import { site } from '../lib/site.ts';
import styles from './ContactCta.module.css';

export function ContactCta() {
  return (
    <a className={styles.cta} data-testid="contact-cta" href={site.contactHref}>
      {site.contactLabel}
    </a>
  );
}
