/** Único archivo con colores literales (003-RF-001). El CSS los usa como var(--…). */
export const tokens = {
  colores: {
    fondo: '#0D1519',
    brilloCian: '#10363F',
    brilloNaranja: '#37281A',
    texto: '#EEF4F6',
    textoSuave: '#C3D1D6',
    acento: '#2EC6DA',
    enlace: '#5FD6E6',
    foco: '#9BEAF4',
    cta: '#F0921E',
    ctaTexto: '#0D1519',
    superficieSolida: '#18242A',
  },
  translucidos: {
    superficie: { color: '#FFFFFF', alfa: 0.06 },
    casilla: { color: '#FFFFFF', alfa: 0.04 },
    borde: { color: '#FFFFFF', alfa: 0.14 },
    encabezado: { color: '#0D1519', alfa: 0.92 },
  },
  tipografia: {
    titular: { tamano: '1.875rem', ancho: '2.75rem', peso: 800 },
    subtitulo: { tamano: '1.25rem', ancho: '1.5rem', peso: 700 },
    cuerpo: { tamano: '1rem', ancho: '1.0625rem', peso: 400 },
    etiqueta: { tamano: '0.875rem', ancho: '0.875rem', peso: 600 },
  },
  espacios: ['4px', '8px', '12px', '16px', '24px', '40px'],
  radios: { tarjeta: '20px', casilla: '12px', pildora: '999px' },
  separacion: '16px',
  duracion: '200ms',
} as const;

function rgb({ color, alfa }: { color: string; alfa: number }): string {
  const canales = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return `rgb(${canales.join(' ')} / ${alfa})`;
}

const { colores, translucidos, tipografia, espacios, radios } = tokens;

export const cssVariables = {
  '--color-fondo': colores.fondo,
  '--color-brillo-cian': colores.brilloCian,
  '--color-brillo-naranja': colores.brilloNaranja,
  '--color-texto': colores.texto,
  '--color-texto-suave': colores.textoSuave,
  '--color-acento': colores.acento,
  '--color-enlace': colores.enlace,
  '--color-foco': colores.foco,
  '--color-cta': colores.cta,
  '--color-cta-texto': colores.ctaTexto,
  '--color-solida': colores.superficieSolida,
  '--color-superficie': rgb(translucidos.superficie),
  '--color-casilla': rgb(translucidos.casilla),
  '--color-borde': rgb(translucidos.borde),
  '--color-encabezado': rgb(translucidos.encabezado),
  '--texto-titular': tipografia.titular.tamano,
  '--texto-titular-ancho': tipografia.titular.ancho,
  '--texto-subtitulo': tipografia.subtitulo.tamano,
  '--texto-subtitulo-ancho': tipografia.subtitulo.ancho,
  '--texto-cuerpo': tipografia.cuerpo.tamano,
  '--texto-cuerpo-ancho': tipografia.cuerpo.ancho,
  '--texto-etiqueta': tipografia.etiqueta.tamano,
  '--peso-titular': String(tipografia.titular.peso),
  '--peso-subtitulo': String(tipografia.subtitulo.peso),
  '--peso-cuerpo': String(tipografia.cuerpo.peso),
  '--peso-etiqueta': String(tipografia.etiqueta.peso),
  ...Object.fromEntries(espacios.map((valor, i) => [`--espacio-${i + 1}`, valor])),
  '--radio-tarjeta': radios.tarjeta,
  '--radio-casilla': radios.casilla,
  '--radio-pildora': radios.pildora,
  '--separacion': tokens.separacion,
  '--duracion': tokens.duracion,
};
