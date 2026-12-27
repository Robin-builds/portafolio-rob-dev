# Contrato de diseño (lo que las pruebas pueden asumir)

## Marcado

- Las tarjetas llevan `data-card`. Son cinco, hijas directas de `<main>`, en este orden:
  `#oferta`, `#servicios`, `#proyecto`, `#quien-soy`, `#contacto`.
- El encabezado no es tarjeta, pero es superficie de cristal.
- Las casillas de servicios no llevan `data-card` ni desenfoque.
- No cambian `data-testid`, anclas existentes, texto ni enlaces. Se agrega el ancla `#oferta`.

## Disposición desde 768 px (6 columnas)

| Tarjeta | Columnas | Filas |
|---|---|---|
| oferta | 1–6 | 1 |
| servicios | 1–6 (tres casillas en fila) | 2 |
| proyecto | 1–4 | 3–4 |
| quién soy | 5–6 | 3 |
| contacto | 5–6 | 4 |

Bajo 768 px: una columna, en orden de DOM.

## Material

- Por defecto: `superficieSolida`, opaca.
- Con desenfoque disponible: `superficie` + `backdrop-filter: blur(12px)`.
- Con menos transparencia: vuelve a sólida y sin desenfoque.
- El fondo va en `body::before` fijo, solo CSS.

## Tokens

- `lib/tokens.ts` es el único archivo con colores literales.
- El CSS los usa como `var(--…)`; `transparent`, `currentColor`, `inherit` y `none` están permitidos.

## Comando

- `npm run lint` falla si `scripts/check-colors.ts` encuentra un color literal (hex, funciones de
  color o nombre) en `app/`, `components/`, `data/` o `lib/`, salvo `lib/tokens.ts`.
