import type { Metadata } from 'next';
import { ClosingContact } from '../../components/ClosingContact.tsx';
import { PageIntro } from '../../components/PageIntro.tsx';
import { Projects } from '../../components/Projects.tsx';
import { pages } from '../../data/pages.ts';

const { h1, title, description } = pages[1];

export const metadata: Metadata = { title, description };

export default function Proyectos() {
  return (
    <main>
      <PageIntro titulo={h1} texto={description} />
      <Projects />
      <ClosingContact />
    </main>
  );
}
