import type { Metadata } from 'next';
import { ClosingContact } from '../../components/ClosingContact.tsx';
import { PageIntro } from '../../components/PageIntro.tsx';
import { TechCases } from '../../components/TechCases.tsx';
import { pages } from '../../data/pages.ts';

const { h1, title, description } = pages[2];

export const metadata: Metadata = { title, description };

export default function ComoLoConstruyo() {
  return (
    <main>
      <PageIntro titulo={h1} texto={description} />
      <TechCases />
      <ClosingContact />
    </main>
  );
}
