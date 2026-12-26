import { ImageResponse } from 'next/og';
import { home } from '../data/home.ts';
import { site } from '../lib/site.ts';
import { tokens } from '../lib/tokens.ts';

export const alt = `${site.brand}: ${home.titular}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          padding: 80,
          background: tokens.colores.fondo,
          color: tokens.colores.texto,
        }}
      >
        <div style={{ fontSize: 40, color: tokens.colores.acento }}>{site.brand}</div>
        <div style={{ marginTop: 24, fontSize: 72, lineHeight: 1.15 }}>{home.titular}</div>
      </div>
    ),
    size,
  );
}
