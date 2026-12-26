# Investigación: decisiones de la 003

## D-1. Dónde viven los tokens

- **Decisión**: `lib/tokens.ts`; `app/layout.tsx` los publica como variables CSS en el `style` de
  `<html>`.
- **Por qué**: una sola fuente que leen el CSS, la imagen OG (Satori no lee variables de hojas de
  estilo) y el test de contraste, sin interpretar CSS.
- **Alternativas**: `tokens.css` (duplicaría los colores para la imagen OG); generar CSS en el build
  (paso extra).
- **Nota**: el punto de quiebre (768 px) se escribe en las media queries; CSS no admite variables
  ahí y no es un color.

## D-2. Cómo falla el lint ante un color literal (003-CA-001)

- **Decisión**: `scripts/check-colors.ts`, agregado a `npm run lint` (`eslint . && node …`).
- **Por qué**: ESLint no revisa CSS; así se cubren `.css`, `.ts` y `.tsx` sin dependencias. Sigue el
  patrón del escaneo de contacto.
- **Alternativas**: `@eslint/css` o Stylelint con reglas (dependencia nueva, Principio V).

## D-3. Fuente

- **Decisión**: Manrope variable, latín, `next/font/google`, `display: 'swap'`.
- **Por qué**: se descarga al compilar y se sirve desde el propio dominio; el ajuste de métricas de
  respaldo evita saltos (ver `node_modules/next/dist/docs/app/getting-started/fonts.md`).
- **Alternativas**: `next/font/local` (válida como plan B); fuente del sistema (no cumple la
  identidad).
- **Imagen OG**: conserva su fuente por defecto; Satori no acepta `woff2` y la tipografía ahí no es
  requisito.

## D-4. Paleta

Tomada del ícono de StoreFlow (`ic_launcher_foreground.xml`, `ic_launcher_background.xml`): fondo
`#0D1519`, cian `#2EC6DA`, naranja `#F0921E`. Valores completos en [data-model.md](data-model.md).

- El CTA es naranja con texto oscuro (7,76:1); blanco sobre naranja no llega a AA.
- El texto de enlaces usa un cian más claro (`#5FD6E6`): el del ícono no alcanzaba 4,5:1 sobre el
  cristal con el primer brillo probado.
- Los brillos del fondo se oscurecieron por la misma razón.

## D-5. Peor caso del contraste

- **Decisión**: el fondo desfavorable es el máximo por canal entre la base y los brillos; sobre él
  se compone la superficie. Para el encabezado se usa **blanco**, porque al hacer scroll pasan por
  debajo texto claro y el CTA naranja.
- **Por qué**: los degradados y el desenfoque solo promedian colores, así que nunca superan ese
  máximo.
- **Consecuencia**: el encabezado es casi opaco (0,92).

## D-6. Respaldo sólido (003-RF-007)

- **Decisión**: la superficie sólida es el valor por defecto; la translúcida se activa dentro de
  `@supports` de `backdrop-filter` (con y sin `-webkit-`) y se revierte con
  `prefers-reduced-transparency: reduce`.
- **Prueba sin desenfoque (003-CA-005)**: Playwright intercepta el CSS y renombra
  `backdrop-filter`, así la condición `@supports` es falsa.
- **Menos transparencia**: emulación por CDP (`Emulation.setEmulatedMedia`) en Chromium.

## D-7. Superficies con desenfoque (003-RF-008)

- **Decisión**: exactamente 6: encabezado y cinco tarjetas de sección. Los tres servicios son
  casillas internas con relleno plano.
- **Por qué**: cumple el máximo y evita desenfoques anidados, que cuestan rendimiento.

## D-8. Cuadrícula

- **Decisión**: `<main>` de la home es la cuadrícula (6 columnas desde 768 px), sin envoltorios.
- **Por qué**: el test 002 exige que `#contacto` sea el último hijo de `<main>`. Se coloca cada
  tarjeta sin reordenar el DOM.

## D-9. Movimiento

- **Decisión**: 200 ms; entrada solo con desplazamiento (`translate`), sin opacidad, y no en la
  tarjeta de oferta; todo dentro de `prefers-reduced-motion: no-preference`.
- **Por qué**: la opacidad inicial retrasaría el LCP.
