# Tareas: Diseño visual de la home (Bento + Cristal)

**Entrada**: `specs/003-diseno-visual/` ([plan](plan.md), [spec](spec.md), [modelo](data-model.md), [contrato](contracts/design-contract.md), [investigación](research.md), [validación](quickstart.md))

**Pruebas**: obligatorias (la spec exige los criterios 003-CA). En cada historia se escriben primero y deben fallar.

**Reglas que valen para todas las tareas**

- Leer la guía que corresponda en `node_modules/next/dist/docs/` antes de usar una API de Next (ver `AGENTS.md`).
- No cambiar texto visible, orden del contenido, enlaces, anclas existentes ni `data-testid`.
- No modificar ningún test de la 002. No agregar dependencias. No usar `text-transform`.
- Cada título de prueba va en la misma línea que `test(` y lleva los IDs completos (`testTitles` en `tests/gates/titles.ts` lo exige).
- Las importaciones relativas llevan extensión (`.ts`, `.tsx`), como en el resto del repositorio.
- Las pruebas e2e corren contra el build: `npm run build` antes de `npm run test:e2e`.
- Marcar cada tarea al terminarla con la herramienta de edición: un hook local hace `git add -A` y commit al marcarla. Con cambios ajenos en el árbol, commitear a mano.

---

## Fase 1: Preparación

- [X] T001 Desde `002-home-comercial`, crear la rama `003-diseno-visual`. Antes de marcar cualquier tarea, dejar el árbol limpio: `git restore next-env.d.ts` (lo reescribe `next dev`), commitear `AGENTS.md` (así lo pide el propio archivo) y commitear `specs/003-diseno-visual/`. Verificar con `node scripts/check-spec.ts` (sin salida = correcto).
- [X] T002 **Antes de tocar el diseño**, crear `tests/gates/visible-text.ts` con `visibleText(page)` (devuelve `document.body.innerText` partido por `/\s+/` y unido con un espacio) y `linkTargets(page)` (lista de `href` de todos los `a` de `body`, en orden de DOM, uno por línea). Con `npm run build` y `npm run start -- -p 3100`, generar con un script temporal (fuera del repo) y viewport 360×740 los archivos `tests/fixtures/home-text.txt` y `tests/fixtures/home-links.txt`. Detener el servidor al terminar. Crear además `tests/e2e/diseno-visual.spec.ts` con `003-CA-008 003-RF-013 …`: a 360×740, `visibleText(page)` y `linkTargets(page)` coinciden con esos dos archivos. Debe pasar ya y seguir en verde en todas las tareas siguientes.

---

## Fase 2: Base (bloquea las historias)

- [X] T003 [P] Crear `lib/tokens.ts`, único archivo con colores literales, exportando `tokens` (`as const`) y `cssVariables` (objeto `{ '--nombre': valor }`):
  - `colores` (hex): `fondo` `#0D1519`, `brilloCian` `#10363F`, `brilloNaranja` `#37281A`, `texto` `#EEF4F6`, `textoSuave` `#C3D1D6`, `acento` `#2EC6DA`, `enlace` `#5FD6E6`, `foco` `#9BEAF4`, `cta` `#F0921E`, `ctaTexto` `#0D1519`, `superficieSolida` `#18242A`.
  - `translucidos` como `{ color, alfa }`: `superficie` `#FFFFFF` 0.06, `casilla` `#FFFFFF` 0.04, `borde` `#FFFFFF` 0.14, `encabezado` `#0D1519` 0.92. En `cssVariables` salen como `rgb(r g b / a)`.
  - `tipografia`: titular 1.875rem (2.75rem desde 768 px), peso 800; subtitulo 1.25rem (1.5rem), 700; cuerpo 1rem (1.0625rem), 400; etiqueta 0.875rem, 600.
  - `espacios`: 4, 8, 12, 16, 24, 40 px (`--espacio-1` a `--espacio-6`). `radios`: tarjeta 20px, casilla 12px, pildora 999px. `separacion` 16px. `duracion` 200ms.
  - Nombres de variables: `--color-fondo`, `--color-brillo-cian`, `--color-brillo-naranja`, `--color-texto`, `--color-texto-suave`, `--color-acento`, `--color-enlace`, `--color-foco`, `--color-cta`, `--color-cta-texto`, `--color-solida`, `--color-superficie`, `--color-casilla`, `--color-borde`, `--color-encabezado`, `--texto-titular`, `--texto-titular-ancho`, `--texto-subtitulo`, `--texto-subtitulo-ancho`, `--texto-cuerpo`, `--texto-cuerpo-ancho`, `--texto-etiqueta`, `--radio-tarjeta`, `--radio-casilla`, `--radio-pildora`, `--separacion`, `--duracion`.
- [X] T004 En `app/layout.tsx`, poner `style={cssVariables as CSSProperties}` en `<html>` (se mantiene `lang="es-CL"`). Depende de T003.
- [X] T005 [P] Escribir `tests/negative/color-literal.node.spec.ts` (debe fallar): crear una carpeta temporal con `mkdtempSync`, como en `tests/negative/contact-literal.node.spec.ts`, y comprobar que `colorLeaks(root)` marca un `.css` o `.tsx` en `components/` con cada caso: `#fff`, `#0D1519`, `rgb(0 0 0)`, `rgba(0,0,0,.5)`, `hsl(0 0% 0%)`, `oklch(0.5 0.1 200)`, `color: white` en CSS, `color: 'red'` en un objeto de estilo TSX. Y que no marca: `var(--color-texto)`, `transparent`, `currentColor`, `inherit`, `href="/#servicios"`, `white-space: nowrap`, ni `lib/tokens.ts`. Títulos con `003-CA-001 003-RF-001`.
- [X] T006 Crear `scripts/color-scan.ts` con `colorLeaks(root: string): string[]` (rutas relativas): recorre `app/`, `components/`, `data/` y `lib/` (archivos `.css`, `.ts`, `.tsx`), excluye `lib/tokens.ts`, ignora comentarios y detecta hex de 3, 4, 6 u 8 dígitos, `rgb[a](`, `hsl[a](`, `hwb(`, `lab(`, `lch(`, `oklab(`, `oklch(`, `color(` (no `color-mix(` sobre variables) y nombres de color CSS usados como valor de una propiedad de color, fondo, borde, contorno, sombra, `fill` o `stroke`. Crear `scripts/check-colors.ts`, que imprime cada archivo y sale con código 1 si hay alguno. T005 debe quedar en verde. **No** agregarlo todavía a `npm run lint` (lo hace T013).
- [X] T007 [P] Escribir `tests/negative/contrast.node.spec.ts` (título `003-CA-003 003-RF-009 …`) y crear `tests/gates/contrast.ts` con: `ratio(a, b)` (WCAG), `composite(color, alfa, fondo)`, `peorFondo(colores)` = máximo por canal de `fondo`, `brilloCian` y `brilloNaranja`, y `paresFallidos(tokens)`. Pares y mínimos: `texto`, `textoSuave` y `enlace` sobre `superficie` y sobre `casilla`+`superficie` compuestas en el peor fondo (4,5); `texto` y `enlace` sobre `encabezado` compuesto sobre **blanco** (4,5); `texto`, `textoSuave` y `enlace` sobre `superficieSolida` y sobre `casilla` encima de ella (4,5); `ctaTexto` sobre `cta` (4,5); `foco` sobre superficie, encabezado y sólida (3). El test comprueba que `paresFallidos(tokens)` es `[]` y que unos tokens con `textoSuave` igual a `fondo` fallan. Depende de T003.

**Punto de control**: `npm run test:node` y `npm run typecheck` en verde.

---

## Fase 3: Historia 1 · Identidad visual (P1) 🎯 MVP

**Meta**: paleta, tipografía y espaciado coherentes, sin fuentes de terceros.

**Prueba independiente**: abrir la home: fondo oscuro, una sola familia, CTA naranja; `npm run lint` pasa con el control de colores.

- [X] T008 [US1] Agregar a `tests/e2e/diseno-visual.spec.ts` (deben fallar):
  - `003-CA-002 003-RF-002 …`: registrar `page.on('request')`, cargar `/` y exigir que todas las solicitudes sean del mismo origen y que haya al menos una de tipo `font`; además, toda regla `@font-face` de `document.styleSheets` con `src` remoto declara `font-display: swap`.
  - `003-RF-003 …`: a 360 px, `h1` > `h2` > cuerpo (`p` de `#oferta` o el primero de `main`) ≥ 16 px; la etiqueta (`#proyecto dt`) mide 14 px.
  - `003-RF-001 …`: `body` usa como color y `html` como fondo los de `tokens.colores.texto` y `tokens.colores.fondo` (comparar convertidos a `rgb()`); el CTA usa `tokens.colores.cta`.
- [X] T009 [US1] En `app/layout.tsx`, cargar `Manrope` con `next/font/google` (`subsets: ['latin']`, `display: 'swap'`, `variable: '--fuente'`) y poner `manrope.variable` en la clase de `<html>`. Si el build no puede descargarla, usar `next/font/local` con el `.woff2` en `app/fonts/`.
- [X] T010 [US1] Reescribir `app/globals.css` con variables: `html { background: var(--color-fondo); color-scheme: dark }`; `body` con `color: var(--color-texto)`, `font-family: var(--fuente), system-ui, sans-serif`, tamaño `--texto-cuerpo` y sin fondo propio; `body::before` fijo, `inset: 0`, `z-index: -1`, con dos `radial-gradient` (`--color-brillo-cian` arriba a la izquierda, `--color-brillo-naranja` abajo a la derecha, ambos a `transparent`); `h1`, `h2` y `h3` con la escala (`h3` usa cuerpo en peso 700) y sus valores `-ancho` en `@media (min-width: 768px)`; enlaces en `--color-enlace`. Conservar `box-sizing`, `overflow-wrap: anywhere` y `scroll-margin-top` de `section[id]`.
- [X] T011 [P] [US1] Reemplazar todos los colores, tamaños, espacios y radios literales por variables en `components/SiteHeader.module.css`, `components/ContactCta.module.css`, `components/About.module.css`, `components/FeaturedProject.module.css` y `components/Services.module.css`. CTA: fondo `--color-cta`, texto `--color-cta-texto`, `min-height: 44px`. Encabezado: fondo `--color-encabezado`, borde `--color-borde`. `.status`: fondo `--color-casilla`, texto `--color-texto`, tamaño etiqueta.
- [X] T012 [P] [US1] En `app/opengraph-image.tsx`, reemplazar `#0b5d43` y `#ffffff` por `tokens.colores.fondo` y `tokens.colores.texto`, y pintar la marca con `tokens.colores.acento`. Sin cambiar texto, tamaños ni fuente (Satori no acepta `woff2`).
- [X] T013 [US1] En `package.json`, cambiar `lint` a `eslint . && node scripts/check-colors.ts`. Ejecutar `npm run lint`, `npm run typecheck`, `npm run build` y `npm run test:e2e`: todo en verde, incluidos los tests de la 002.

**Punto de control**: MVP visual entregable.

---

## Fase 4: Historia 2 · Tarjetas bento (P1)

**Meta**: cinco tarjetas en cuadrícula desde 768 px y en una columna bajo ese ancho.

**Prueba independiente**: comparar 360, 768 y 1280 px.

- [ ] T014 [US2] Agregar a `tests/e2e/diseno-visual.spec.ts` (deben fallar):
  - `003-CA-004 003-RF-004 …`: a 768 y 1280 px hay 5 `main > [data-card]`, sus anchos no son todos iguales, al menos una ocupa dos filas o más de una columna (`#proyecto` es más alta y ancha que `#quien-soy`), todas tienen el mismo `border-radius` y el `gap` de `main` es `16px`; sin scroll horizontal (`hasHorizontalScroll` de `tests/gates/page-quality.ts`).
  - `003-CA-004 003-RF-005 …`: a 360 y 767 px, los `id` en orden de DOM son `oferta, servicios, proyecto, quien-soy, contacto`, comparten ancho y borde izquierdo y sus `top` van en ese orden.
- [ ] T015 [US2] Agregar `data-card` a la raíz de cada sección: en `app/page.tsx`, envolver `h1` y `p` en `<section id="oferta" data-card>` y marcar `#contacto`; en `components/Services.tsx`, `components/FeaturedProject.tsx` y `components/About.tsx`, marcar su `<section>`. `#contacto` sigue siendo el último hijo de `<main>`.
- [ ] T016 [US2] Crear `app/page.module.css` con la clase `.grid` y usarla en `<main>` de `app/page.tsx`: `display: grid; gap: var(--separacion); max-width: 68rem`. Desde 768 px, 6 columnas `repeat(6, minmax(0, 1fr))` y colocar con selectores de atributo (`.grid > [id='oferta']`; un `#id` en un módulo CSS se renombra): oferta `1 / -1` fila 1; servicios `1 / -1` fila 2; proyecto `1 / 5` filas 3 a 4 (`grid-row: 3 / span 2`); quien-soy `5 / -1` fila 3; contacto `5 / -1` fila 4. Sin reordenar el DOM.
- [ ] T017 [US2] En `app/globals.css`, dar a `[data-card]` `min-width: 0`, `padding` 16 px (24 px desde 768), `border-radius: var(--radio-tarjeta)`, `border: 1px solid var(--color-borde)`, fondo `var(--color-solida)`, y quitar el margen superior del primer `h2` y el inferior del último hijo. En `components/Services.module.css`, `.item` pasa a casilla (`--color-casilla`, `--radio-casilla`, sin borde) y la lista usa 3 columnas desde 768 px. En `components/FeaturedProject.module.css`, quitar borde y `padding` de `.card`. En `components/SiteHeader.module.css`, `.bar` y `.nav` pasan a `max-width: 68rem`.
- [ ] T018 [US2] `npm run build` y `npm run test:e2e`: en verde, en particular `002-RF-001` (360×640). Si el titular o el CTA no caben, reducir `padding` de `#oferta` o el alto del encabezado, nunca el texto.

---

## Fase 5: Historia 3 · Cristal legible (P1)

**Meta**: cristal con respaldo sólido, máximo 6 desenfoques y foco visible.

**Prueba independiente**: recorrer con teclado y revisar con el desenfoque desactivado.

- [ ] T019 [US3] Agregar a `tests/e2e/diseno-visual.spec.ts` (deben fallar):
  - `003-RF-006 …`: cada `[data-card]` y el `header` tienen `backdrop-filter` distinto de `none`, fondo con alfa menor que 1 y borde de 1 px.
  - `003-RF-008 …`: a 360 y 1280 px, los elementos del documento (incluidos `::before` y `::after`) con `backdrop-filter` distinto de `none` son como máximo 6.
  - `003-CA-005 003-RF-007 sin desenfoque …`: con `page.route('**/*.css')`, reemplazar `backdrop-filter` por `x-backdrop-filter` en la respuesta; comprobar que al menos una hoja se reescribió y que tarjetas y `header` tienen fondo opaco.
  - `003-CA-005 003-RF-007 menos transparencia …`: con `page.context().newCDPSession(page)`, `Emulation.setEmulatedMedia` `{ features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] }`; fondo opaco y `backdrop-filter: none`.
  - `003-RF-010 …`: recorrer con `Tab` todos los enlaces y exigir `outline-style: solid`, `outline-width` ≥ 3 px y color `tokens.colores.foco`.
  - `003-RF-014 …`: a 360 px, `seriousViolations(page)` es `[]` y no hay scroll horizontal, con el desenfoque activo.
- [ ] T020 [US3] En `components/SiteHeader.tsx`, poner `data-glass="encabezado"` en `<header>`. En `app/globals.css`: por defecto el encabezado usa `--color-solida`; dentro de `@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))`, `[data-card]` usa `--color-superficie` y el encabezado `--color-encabezado`, ambos con `-webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px)` (valor literal: Safari antiguo no admite `var()` ahí). Después, en `@media (prefers-reduced-transparency: reduce)`, volver a `--color-solida` y `backdrop-filter: none` (con y sin prefijo). Quitar el fondo del encabezado de `components/SiteHeader.module.css`.
- [ ] T021 [US3] En `app/globals.css`, agregar `:focus-visible { outline: 3px solid var(--color-foco); outline-offset: 2px }` y quitar la regla `.cta:focus-visible` de `components/ContactCta.module.css`. Verificar que ningún módulo usa `outline: none`.
- [ ] T022 [US3] `npm run build` y revisar en `.next/static/**/*.css` que sobreviven `backdrop-filter` y `-webkit-backdrop-filter`; si falta el prefijo, anotarlo en `specs/003-diseno-visual/research.md` (D-6) como limitación de Safari menor a 18 (ve sólido). Correr `npm run test:e2e` en verde.

---

## Fase 6: Historia 4 · Transiciones sutiles (P2)

**Meta**: transiciones de 200 ms, desactivadas al pedir menos movimiento.

**Prueba independiente**: cargar con y sin "reducir movimiento".

- [ ] T023 [US4] Agregar a `tests/e2e/diseno-visual.spec.ts` (deben fallar):
  - `003-RF-011 …`: sin preferencia, cada `[data-card]` salvo `#oferta` tiene animación de entrada, y en todo el documento la mayor `transition-duration` y la mayor suma `animation-delay` + `animation-duration` son ≤ 0,3 s y mayores que 0.
  - `003-CA-007 003-RF-012 …`: con `page.emulateMedia({ reducedMotion: 'reduce' })` antes de cargar, `document.getAnimations().length` es 0 y ningún `[data-card]` tiene `animation-name` distinto de `none`.
- [ ] T024 [US4] En `app/globals.css`, dentro de `@media (prefers-reduced-motion: no-preference)`: transición de `var(--duracion)` en `border-color` de `[data-card]` (hover y `:focus-within` usan `--color-acento`), en `color` y `outline-color` de enlaces, y `@keyframes entrada { from { translate: 0 12px } }` aplicado a `[data-card]:not([id='oferta'])`. Sin `opacity`: retrasaría el LCP.

---

## Fase 7: Cierre

- [ ] T025 [P] Integridad (003-CA-008): confirmar que `003-CA-008` sigue en verde sin haber regenerado `tests/fixtures/home-text.txt` ni `home-links.txt`, y que `git diff 002-home-comercial -- tests/e2e/home-comercial.spec.ts tests/repo/home-comercial.spec.ts` está vacío.
- [ ] T026 [P] CLS (003-CA-006): en `lighthouserc.cjs`, agregar `'cumulative-layout-shift': ['error', { maxNumericValue: 0.1, aggregationMethod: 'median' }]`. Agregar a `tests/fixtures/lighthouse/score-089.json` y `score-090.json` la auditoría `"cumulative-layout-shift": { "id": "cumulative-layout-shift", "title": "CLS", "score": 1, "scoreDisplayMode": "numeric", "numericValue": 0 }` en `audits`; crear `cls-011.json` (copia de `score-090.json` con `numericValue` 0.11) y en `tests/negative/lighthouse.lighthouse.spec.ts` agregar `003-CA-006 un CLS de 0,11 bloquea`. Correr `npm run test:gate:lighthouse` y `npm run lighthouse`: rendimiento ≥ 90 y CLS ≤ 0,1.
- [ ] T027 Crear `tests/repo/traceability-003.spec.ts`, como `tests/repo/traceability-002.spec.ts`: `003-CA-009 …` lee `specs/003-diseno-visual/spec.md`, exige 14 IDs `003-RF-\d{3}` y que todos aparezcan en algún título bajo `tests/`; `003-CA-001 …` exige un caso violador de `003-RF-001` y `003-RF-009` en `tests/negative`. Depende de T026.
- [ ] T028 Ejecutar la secuencia completa de `specs/003-diseno-visual/quickstart.md` (lint, typecheck, test:node, build, test:e2e, test:gate:lighthouse, lighthouse) y dejar todo en verde.
- [ ] T029 (Robinson, manual) **003-CA-010**: con `npm run start`, tomar capturas completas a 360, 768 y 1280 px en `test-results/capturas-003/`, mostrarlas a Robinson y registrar su aprobación o sus cambios en `specs/003-diseno-visual/quickstart.md`. No marcar sin aprobación explícita.
- [ ] T030 (Robinson, manual) **003-CA-011**: con la vista previa de Vercel, revisar en Android Chrome e iOS Safari (scroll bajo el encabezado, "reducir transparencia" en iOS) y anotar el resultado en `specs/003-diseno-visual/quickstart.md`. Requiere push y PR, que solo se hacen si Robinson lo pide.

---

## Dependencias y orden

- Fase 1 → Fase 2 → US1 → US2 → US3 → US4 → Cierre.
- US2 necesita los tokens y estilos de US1; US3 necesita las tarjetas (`data-card`) de US2; US4 necesita US2. Se ejecutan en orden porque comparten `app/globals.css` y `tests/e2e/diseno-visual.spec.ts`.
- T002 debe ocurrir antes de cualquier cambio visual.
- Si hay que cortar US4: quitar T024, conservar en T023 solo la prueba de `003-RF-012` y adaptar la de `003-RF-011` a "ninguna duración supera 0,3 s".

## Paralelismo

- Base: T003, luego T005 y T007 en paralelo.
- US1: T011 y T012 en paralelo tras T010.
- Cierre: T025 y T026 en paralelo.
- US2, US3 y US4: sin paralelismo (mismos archivos).

## Estrategia

1. **MVP**: Fases 1 a 3 (identidad visual): ya se ve distinto y todo sigue verde.
2. Sumar bento (US2) y cristal (US3), validando en cada punto de control.
3. US4 al final; es lo primero que se corta.
