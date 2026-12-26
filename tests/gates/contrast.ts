import type { tokens } from '../../lib/tokens.ts';

type Tokens = {
  colores: Record<keyof typeof tokens.colores, string>;
  translucidos: Record<keyof typeof tokens.translucidos, { color: string; alfa: number }>;
};

const BLANCO = '#FFFFFF';
const canales = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const aHex = (valores: number[]) => `#${valores.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function luminancia(hex: string): number {
  const [r, g, b] = canales(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contraste WCAG entre dos colores opacos. */
export function ratio(a: string, b: string): number {
  const [clara, oscura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (oscura + 0.05);
}

export function composite(color: string, alfa: number, fondo: string): string {
  const base = canales(fondo);
  return aHex(canales(color).map((v, i) => v * alfa + base[i] * (1 - alfa)));
}

/** Máximo por canal de la base y los brillos: degradados y desenfoque nunca lo superan. */
export function peorFondo(colores: Tokens['colores']): string {
  const capas = [colores.fondo, colores.brilloCian, colores.brilloNaranja].map(canales);
  return aHex([0, 1, 2].map((i) => Math.max(...capas.map((capa) => capa[i]))));
}

/** Pares texto/superficie que no llegan a su mínimo (vacío = todo cumple). */
export function paresFallidos({ colores, translucidos }: Tokens): string[] {
  const sobre = ({ color, alfa }: { color: string; alfa: number }, fondo: string) => composite(color, alfa, fondo);
  const superficie = sobre(translucidos.superficie, peorFondo(colores));
  const casilla = sobre(translucidos.casilla, superficie);
  // Bajo el encabezado pasa cualquier cosa al hacer scroll: se supone blanco.
  const encabezado = sobre(translucidos.encabezado, BLANCO);
  const solida = colores.superficieSolida;
  const casillaSolida = sobre(translucidos.casilla, solida);

  const textos = ['texto', 'textoSuave', 'enlace'] as const;
  const pares: [string, string, string, number][] = [
    ...textos.flatMap((nombre) =>
      Object.entries({ superficie, casilla, solida, casillaSolida }).map(
        ([sup, fondo]): [string, string, string, number] => [`${nombre} sobre ${sup}`, colores[nombre], fondo, 4.5],
      ),
    ),
    ['texto sobre encabezado', colores.texto, encabezado, 4.5],
    ['enlace sobre encabezado', colores.enlace, encabezado, 4.5],
    ['ctaTexto sobre cta', colores.ctaTexto, colores.cta, 4.5],
    ['foco sobre superficie', colores.foco, superficie, 3],
    ['foco sobre encabezado', colores.foco, encabezado, 3],
    ['foco sobre solida', colores.foco, solida, 3],
  ];
  return pares
    .filter(([, texto, fondo, minimo]) => ratio(texto, fondo) < minimo)
    .map(([nombre, texto, fondo]) => `${nombre}: ${ratio(texto, fondo).toFixed(2)}`);
}
