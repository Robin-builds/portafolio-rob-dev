# Plan de implementación: Diseño visual de la home (Bento + Cristal)

**Rama**: `003-diseno-visual` | **Fecha**: 2026-12-26 | **Spec**: [spec.md](spec.md)

## Resumen

Cambio solo de presentación. Los tokens viven en `lib/tokens.ts` y se publican como variables CSS en
`<html>`; las hojas de estilo y la imagen OG leen de ahí. La home pasa a una cuadrícula CSS de cinco
tarjetas de cristal, con superficie sólida como valor por defecto y translucidez solo donde hay
desenfoque. Sin dependencias nuevas. Decisiones en [research.md](research.md).

## Contexto técnico

- **Lenguaje**: TypeScript ~6.0, Node 24.
- **Dependencias**: Next.js 16.5 (App Router), React 19.3. Ninguna nueva.
- **Estilos**: CSS Modules y `app/globals.css` (ya en uso).
- **Fuente**: Manrope variable, subconjunto latino, con `next/font/google` (autoalojada en el build).
- **Almacenamiento**: no aplica.
- **Pruebas**: Playwright (e2e, repo y negativos), axe-core, Lighthouse CI.
- **Plataforma**: Vercel; navegadores soportados por Next 16, con foco en móvil.
- **Metas**: Lighthouse móvil ≥ 90, CLS ≤ 0,1, transiciones ≤ 300 ms.
- **Restricciones**: texto, orden, enlaces y tests de la 002 intactos; máximo 6 superficies con
  desenfoque; contraste AA en el peor caso.
- **Alcance**: una página (home); la 404 hereda la identidad.

## Constitution Check

| Principio | Cómo se cumple | Estado |
|---|---|---|
| I. Spec primero | `specs/003-diseno-visual/spec.md`; la rama `003-*` pasa `check-spec` | Cumple |
| II. Contacto | CTA y `data-testid` sin cambios; puertas de la 001 y la 002 intactas | Cumple |
| III. Evidencia | Sin cambios de datos ni enlaces | Cumple |
| IV. Lenguaje del cliente | Texto idéntico, verificado por snapshot | Cumple |
| V. Simplicidad | **Cero dependencias nuevas**. El lint de colores es un script propio; la fuente usa `next/font`, que ya viene en Next | Cumple |
| VI. Rápido y accesible | Se agrega la aserción de CLS a Lighthouse; axe y 360 px siguen | Cumple |
| VII. Sin secretos | Nada nuevo | Cumple |
| VIII. es-CL | Sin cambios | Cumple |

Revisión posterior al diseño (fase 1): sin cambios; no hay violaciones que justificar.

## Estructura

```text
specs/003-diseno-visual/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md
├── contracts/design-contract.md
└── tasks.md                      # lo crea /speckit-tasks

lib/tokens.ts                     # nuevo: única fuente de colores, tipografía, espacios, radios
app/layout.tsx                    # variables CSS y fuente
app/globals.css                   # fondo, escala tipográfica, material de tarjeta, foco, movimiento
app/page.tsx + page.module.css    # cuadrícula bento; sección #oferta
app/opengraph-image.tsx           # colores desde tokens
components/*.tsx|.module.css      # data-card y estilos
scripts/color-scan.ts             # nuevo: detector de colores literales
scripts/check-colors.ts           # nuevo: lo corre `npm run lint`
lighthouserc.cjs                  # + CLS ≤ 0,1
tests/e2e/diseno-visual.spec.ts
tests/gates/contrast.ts
tests/negative/color-literal.node.spec.ts, contrast.node.spec.ts
tests/repo/traceability-003.spec.ts
tests/fixtures/home-text.txt      # capturado ANTES del rediseño
tests/fixtures/lighthouse/*.json  # se agrega la auditoría de CLS
```

**Decisión de estructura**: se mantiene la del repositorio; no se crean carpetas de primer nivel.

## Orden de trabajo

1. Crear la rama `003-diseno-visual` y capturar `tests/fixtures/home-text.txt` con la home actual.
2. Tokens, detector de colores (con su caso violador) y test de contraste.
3. Identidad: fondo, fuente y escala tipográfica (historia 1).
4. Cuadrícula bento (historia 2).
5. Cristal, respaldo sólido y foco (historia 3).
6. Movimiento (historia 4; si se corta, `003-RF-011` y `012` se cumplen sin animaciones y sus tests
   quedan).
7. CLS en Lighthouse, trazabilidad, capturas para 003-CA-010 y prueba en teléfonos (003-CA-011).

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Desenfoque lento en Android modestos; Lighthouse casi no lo mide | Máximo 6 superficies, radio 12 px, prueba manual 003-CA-011 |
| La minificación quita `-webkit-backdrop-filter` (Safari < 18) | Revisar el CSS del build; si falta, iOS viejo ve sólido (legible) |
| `next/font/google` necesita red al compilar | Si el build falla por eso, pasar a `next/font/local` con el `.woff2` en el repo |
| La tipografía nueva empuja el CTA fuera de 360×640 | 002-RF-001 ya lo detecta |
| La 002 aún no está en `main` | La rama 003 sale de `002-home-comercial`; mergear la 002 primero |
