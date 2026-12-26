import { About } from '../components/About.tsx';
import { ContactCta } from '../components/ContactCta.tsx';
import { FeaturedProject } from '../components/FeaturedProject.tsx';
import { Services } from '../components/Services.tsx';
import { home } from '../data/home.ts';

export default function Home() {
  return (
    <main>
      <h1>{home.titular}</h1>
      <p>{home.audiencia}</p>
      <Services />
      <FeaturedProject />
      <About />
      <section id="contacto">
        <h2>Cuéntame qué necesitas</h2>
        <p>La cotización se conversa por WhatsApp.</p>
        <ContactCta placement="cierre" />
      </section>
    </main>
  );
}
