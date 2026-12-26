# Modelo: tokens de diseño

No hay datos persistidos. El modelo es `lib/tokens.ts`.

## Colores

| Token | Valor | Uso |
|---|---|---|
| `fondo` | `#0D1519` | base de la página |
| `brilloCian` | `#10363F` | degradado del fondo |
| `brilloNaranja` | `#37281A` | degradado del fondo |
| `texto` | `#EEF4F6` | cuerpo y títulos |
| `textoSuave` | `#C3D1D6` | etiquetas |
| `acento` | `#2EC6DA` | bordes y adornos, no texto pequeño |
| `enlace` | `#5FD6E6` | texto de enlaces |
| `foco` | `#9BEAF4` | anillo de foco, 3 px |
| `cta` | `#F0921E` | solo el CTA |
| `ctaTexto` | `#0D1519` | texto del CTA |
| `superficie` | blanco 6 % | tarjeta de cristal |
| `casilla` | blanco 4 % | casilla interna y estado |
| `borde` | blanco 14 % | borde de luz |
| `encabezado` | `#0D1519` 92 % | encabezado fijo |
| `superficieSolida` | `#18242A` | respaldo opaco |

Los colores con transparencia se guardan como `{ color, alfa }`.

## Tipografía (cuatro niveles)

| Nivel | Móvil | ≥ 768 px | Peso |
|---|---|---|---|
| titular | 1,875 rem | 2,75 rem | 800 |
| subtitulo | 1,25 rem | 1,5 rem | 700 |
| cuerpo | 1 rem (16 px) | 1,0625 rem | 400 |
| etiqueta | 0,875 rem | 0,875 rem | 600 |

Sin `text-transform`: alteraría el texto visible.

## Espacios, radios y movimiento

- Espacios: 4, 8, 12, 16, 24, 40 px.
- Separación de la cuadrícula: 16 px. Radio de tarjeta: 20 px; casilla: 12 px; píldora: 999 px.
- Desenfoque: 12 px. Duración: 200 ms.

## Pares verificados (003-CA-003)

| Texto | Superficie | Fondo desfavorable | Mínimo |
|---|---|---|---|
| texto, textoSuave, enlace | superficie, casilla sobre superficie | máximo por canal de fondo y brillos | 4,5 |
| texto, enlace | encabezado | blanco | 4,5 |
| texto, textoSuave, enlace | superficieSolida y casilla sobre ella | — | 4,5 |
| ctaTexto | cta | — | 4,5 |
| foco | superficie, encabezado, sólida | como arriba | 3 |

Peor valor calculado: 5,13 (enlace sobre casilla).
