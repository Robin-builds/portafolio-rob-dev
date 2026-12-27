# Plan de implementación: Páginas propias, proyectos y "Cómo lo construyo"

**Rama**: `004-paginas-y-proyectos` | **Fecha**: 2026-12-26 | **Spec**: [spec.md](spec.md)

## Resumen

Tres rutas estáticas nuevas (`/servicios`, `/proyectos`, `/como-lo-construyo`), portada que reparte
hacia ellas y menú que marca la página actual. El contenido sigue en archivos tipados de `data/`,
validados al compilar por funciones `define*` en `lib/`, como hoy. Sin dependencias nuevas.
Decisiones en [research.md](research.md).

## Contexto técnico

- **Lenguaje**: TypeScript ~6.0, Node 24.
- **Dependencias**: Next.js 16.5 (App Router), React 19.3. Ninguna nueva.
- **Estilos**: CSS Modules y `app/globals.css`, con los tokens de la 003.
- **Almacenamiento**: no aplica; contenido en el repositorio y capturas en `public/capturas/`.
- **Pruebas**: Playwright (e2e, repo y negativos), axe-core, Lighthouse CI.
- **Plataforma**: Vercel, páginas prerenderizadas.
- **Metas**: Lighthouse móvil ≥ 90 y CLS ≤ 0,1 en las cuatro rutas; 360 px sin scroll horizontal.
- **Restricciones**: máximo 6 superficies con desenfoque por página (003-RF-008); sin cifras sin
  fuente; sin jerga en la capa de cliente.
- **Alcance**: cuatro rutas y la 404.

## Constitution Check

| Principio | Cómo se cumple | Estado |
|---|---|---|
| I. Spec primero | `specs/004-paginas-y-proyectos/spec.md` | Cumple |
| II. Contacto | El CTA del encabezado está en el layout; las rutas nuevas entran a `lib/routes.json`, que recorren el E2E y Lighthouse | Cumple |
| III. Evidencia | `Project` exige evidencia; una captura exige archivo y texto alternativo | Cumple |
| IV. Lenguaje del cliente | Jerga prohibida en `/`, `/servicios` y `/proyectos`; el detalle técnico va en su propia página | Cumple |
| V. Simplicidad | **Cero dependencias nuevas**, sin CMS ni base de datos | Cumple |
| VI. Rápido y accesible | Páginas estáticas; un solo componente de cliente (el menú) | Cumple |
| VII. Sin secretos | Los casos no llevan claves, direcciones internas ni datos de clientes (004-RF-011) | Cumple |
| VIII. es-CL | El `lang` viene del layout y la puerta recorre todas las rutas | Cumple |

Revisión posterior al diseño (fase 1): sin violaciones que justificar.

## Estructura

```text
app/page.tsx + page.module.css        # portada: oferta, accesos, quién soy, contacto
app/servicios/page.tsx                # nuevo
app/proyectos/page.tsx                # nuevo
app/como-lo-construyo/page.tsx        # nuevo
app/layout.tsx                        # plantilla de título
app/globals.css                       # la entrada animada excluye la primera tarjeta
components/SiteHeader.tsx             # marca enlazada
components/SiteNav.tsx                # nuevo, de cliente: aria-current
components/ClosingContact.tsx         # nuevo: cierre compartido, sin párrafos
components/PageIntro.tsx              # nuevo: tarjeta con el h1
components/Services.tsx               # pasa a /servicios
components/Projects.tsx + .module.css # reemplaza a FeaturedProject
components/TechCases.tsx + .module.css # nuevo
data/pages.ts                         # nuevo: ruta, menú, h1, título, descripción, resumen
data/cases.ts                         # nuevo: casos y herramientas
data/home.ts, data/jargon.ts, data/projects.ts
lib/projects.ts                       # captura con alt y archivo; nombres únicos; etiquetas de estado
lib/cases.ts                          # nuevo: validación de casos
lib/routes.json                       # + 3 rutas
scripts/check-links.ts                # salta las capturas (son archivos propios)
tests/e2e/paginas.spec.ts             # nuevo
tests/negative/cases.node.spec.ts     # nuevo
tests/repo/traceability-004.spec.ts   # nuevo
```

**Decisión de estructura**: la del repositorio; no se crean carpetas de primer nivel.

## Pruebas de specs anteriores que cambian

| Prueba | Cambio |
|---|---|
| 002-RF-002 | Visita `/servicios` |
| 002-RF-003 | Recorre `/`, `/servicios` y `/proyectos` |
| 002-RF-006 | Visita `/proyectos` y recorre todos los proyectos |
| 002-RF-011 | Recorre todas las rutas del sitemap |
| 003-CA-008 / 003-RF-013 | Se elimina, con sus dos archivos de texto congelado y `tests/gates/visible-text.ts` si queda sin uso |
| 003-CA-009 | La trazabilidad excluye el retirado 003-RF-013 y espera 13 |
| 003-RF-003 | La etiqueta se mide en `/proyectos` |
| 003-RF-004 y 005 (cuadrícula) | Nuevo orden: `oferta`, `paginas`, `quien-soy`, `contacto` |
| 003-RF-006 y 007 | La portada tiene 5 superficies en vez de 6 |
| 003-RF-011 | Entran animadas 3 tarjetas en vez de 4 |

## Orden de trabajo

1. Rutas vacías con `h1` y metadata, `data/pages.ts`, menú y sitemap (historia 1).
2. Proyectos: tipo, validación, casos violadores y página (historia 2).
3. Casos y herramientas: validación, casos violadores y página (historia 3).
4. Portada nueva y sus pruebas (historia 4; es lo primero que se corta).
5. Trazabilidad, capturas a 360 y 1280 px (004-CA-009) y revisión de Robinson (004-CA-008).

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Un caso afirma algo que no es cierto o revela demasiado | Cada caso cita su fuente en research.md; 004-CA-008 antes de mergear |
| Sin capturas de Repartija, la página muestra un solo proyecto | Default de la spec: se publica solo Almaceo; las cuatro áreas salen de Almaceo |
| El menú de tres opciones largas envuelve a 360 px | `flex-wrap` ya existe; la puerta de scroll horizontal recorre todas las rutas |
| Más tarjetas que superficies permitidas | Una tarjeta por sección, con los elementos como lista interna |
| Al compartir una página interior se ve la vista previa de la portada | Aceptado: la spec solo pide título y descripción propios |
