# Plan de implementación: Home comercial

**Rama**: `002-home-comercial` | **Fecha**: 2026-12-26 | **Spec**: [spec.md](spec.md)

## Resumen

La home placeholder pasa a ser una sola página estática con anclas: titular, servicios, proyecto
destacado, "quién soy" y cierre. El CTA de la 001 sube del pie fijo a un encabezado fijo arriba y se
agrega un segundo CTA al cierre. El contenido vive en datos tipados que se validan al compilar, y
cada regla nueva es una puerta con su caso violador. Sin dependencias nuevas.
Decisiones en [research.md](research.md).

## Contexto técnico

**Lenguaje**: TypeScript 6.0.x, Node 24 en CI y Vercel.

**Dependencias**: Next.js 16.5 (App Router), React 19, CSS Modules. `next/image` y `next/og` vienen
con Next.

**Almacenamiento**: no aplica (contenido en archivos del repo).

**Pruebas**: Playwright Test, `@axe-core/playwright`, ESLint 9, Lighthouse CI.

**Plataforma**: Vercel; navegadores móviles, referencia 360×640 px.

**Tipo de proyecto**: sitio web estático, sin backend.

**Rendimiento**: Lighthouse móvil Performance >= 90.

**Restricciones**: repo público; contacto solo en `lib/site.ts`; texto en es-CL sin jerga.

**Escala**: 2 pantallas (home y 404), 1 proyecto, 3 servicios.

## Constitution Check

Constitución v1.0.1. Evaluado antes de la investigación y tras el diseño: **pasa**.

| Principio | Cómo lo cubre el plan | Estado |
|-----------|-----------------------|--------|
| I | Este directorio `specs/002-home-comercial/` en la rama del mismo nombre | Cumple |
| II | CTA en el encabezado de todas las rutas y otro al cierre; puertas de la 001 sin cambios | Cumple |
| III | Proyecto con estado y evidencia obligatorios; link-check semanal y por PR, informativo | Cumple |
| IV | `problema`, `solucion`, `resultado` obligatorios; jerga bloqueada en la home | Cumple |
| V | Cero dependencias nuevas; sin CMS, auth ni BD | Cumple |
| VI | Las puertas de la 001 corren sobre la home real | Cumple |
| VII | No se agregan secretos; el nombre y los perfiles son datos que el autor publica a propósito | Cumple |
| VIII | Contenido en español de Chile; `lang` sigue verificado | Cumple |

## Estructura del proyecto

### Documentación

```text
specs/002-home-comercial/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md
├── contracts/  (site-ui.md, ci-gates.md)
└── tasks.md    (lo crea /speckit-tasks)
```

### Código (raíz del repo)

```text
app/            layout.tsx (encabezado), page.tsx (secciones), opengraph-image.tsx (nuevo)
components/     ContactCta.tsx, SiteHeader, Services, FeaturedProject, About
lib/            site.ts (+ mensaje y perfiles), projects.ts (ampliado), home.ts (nuevo)
data/           projects.ts (Almaceo), home.ts (nuevo), jargon.ts (nuevo)
scripts/        check-links.ts (nuevo)
tests/
├── gates/      jargon.ts, figures.ts, links.ts (nuevos)
├── negative/   casos violadores de RF-003, 008, 011
├── e2e/        home-comercial.spec.ts
└── repo/       traceability-002.spec.ts
.github/workflows/links.yml (nuevo, informativo)
```

**Decisión**: se mantiene una sola aplicación en la raíz.

## Cambios sobre código de la 001

No se toca ningún documento ni ID de la 001. Sí cambia su código:

- `ContactCta` pasa al encabezado. La puerta `ctaProblems` queda igual.
- `Project.evidence` pasa de un objeto a evidencia por plataforma y suma `nombre`. Se actualizan los
  fixtures y `projects.node.spec.ts`, conservando las pruebas de FR-006 y FR-007.
- `site.contactHref` agrega el mensaje prellenado. La prueba de FR-015 exige que termine en el
  número, así que se ajusta para comprobar el número antes de `?text=`.

## Datos que entrega Robinson

Se puede construir todo sin ellos; una prueba impide mergear con valores de relleno.

| Dato | Si no llega |
|------|-------------|
| Marca: "Robinson Alexis" (entregado) | — |
| Sitio: `https://almaceo.cl/` (entregado) | — |
| Play: ficha `cl.storeflow.app` (hallada en almaceo.cl) | Robinson confirma que es la evidencia |
| Estado: `produccion` (entregado) | — |
| GitHub y LinkedIn (entregados) | — |
| Textos (titular, servicios, "quién soy", proyecto) | Se redacta un borrador para que lo corrija |

## Riesgos

- **La 001 no está en `main`**: la 002 parte desde su rama y no se puede mergear antes que ella.
- **Nombre en Play**: la ficha pública aún dice "StoreFlow", distinto de "Almaceo".
- **Jerga y cifras**: la lista es cerrada y los números escritos con palabras ("diez años") no se
  detectan. Se revisan a mano (nivel 1).
- **Vista previa al compartir**: las previews de Vercel protegidas no dejan que WhatsApp lea la
  imagen; se comprueba en producción.
- **Vercel Hobby** no admite uso comercial; publicar requiere Pro (decisión pendiente de la 001).

## Seguimiento de complejidad

Sin violaciones que justificar.
