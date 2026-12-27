import type { Metadata } from 'next';
import { ClosingContact } from '../../components/ClosingContact.tsx';
import { PageIntro } from '../../components/PageIntro.tsx';
import { Services } from '../../components/Services.tsx';
import { pages } from '../../data/pages.ts';

const { h1, title, description } = pages[0];

export const metadata: Metadata = { title, description };

export default function Servicios() {
  return (
    <main>
      <PageIntro titulo={h1} texto={description} />
      <Services />
      <ClosingContact />
    </main>
  );
}
