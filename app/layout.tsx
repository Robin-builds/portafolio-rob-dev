import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ContactCta } from '../components/ContactCta.tsx';
import { home } from '../data/home.ts';
import { site } from '../lib/site.ts';
import './globals.css';

export const metadata: Metadata = {
  title: site.brand,
  description: home.descripcion,
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        {children}
        <ContactCta />
      </body>
    </html>
  );
}
