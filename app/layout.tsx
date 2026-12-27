import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import type { CSSProperties, ReactNode } from 'react';
import { SiteHeader } from '../components/SiteHeader.tsx';
import { home } from '../data/home.ts';
import { site } from '../lib/site.ts';
import { cssVariables } from '../lib/tokens.ts';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], display: 'swap', variable: '--fuente' });

export const metadata: Metadata = {
  title: { default: site.brand, template: `%s · ${site.brand}` },
  description: home.descripcion,
  openGraph: {
    title: `${site.brand}: ${home.titular}`,
    description: home.descripcion,
    locale: 'es_CL',
    type: 'website',
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={manrope.variable} style={cssVariables as CSSProperties}>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
