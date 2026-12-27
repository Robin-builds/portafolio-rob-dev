# Tareas: Páginas propias, proyectos y "Cómo lo construyo"

**Insumos**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/site-ui.md](contracts/site-ui.md), [quickstart.md](quickstart.md)

**Pruebas**: obligatorias (004-CA-001 a 007). Cada prueba se escribe antes de su implementación y
debe fallar primero. El ID `004-RF-xxx` va literal en el título del `test(...)`.

**Reglas para todas las tareas**

- Leer en `node_modules/next/dist/docs/` la guía de la API de Next que se use (ver `AGENTS.md`).
- Sin dependencias nuevas. Importaciones relativas con extensión, como el resto del repo.
- Colores, espacios y radios solo con variables de `lib/tokens.ts`; `npm run lint` rechaza literales.
- Una tarjeta (`<section data-card id="…">`) por sección; los elementos van como lista dentro.
- No usar `git add -A`.

## Fase 1: Preparación

- [X] T001 Ejecutar `npm ci; npm run lint; npm run typecheck; npm run build; npm test` y confirmar que la rama `004-paginas-y-proyectos` parte en verde; anotar aquí cualquier falla previa antes de tocar código.

## Fase 2: Base (bloquea las historias)

- [X] T002 Retirar el texto congelado: en `tests/e2e/diseno-visual.spec.ts` borrar el test `003-CA-008 003-RF-013`, la función `fixture` y los imports que queden sin uso (`readFileSync`, `visibleText`, `linkTargets`); borrar `tests/fixtures/home-text.txt`, `tests/fixtures/home-links.txt` y `tests/gates/visible-text.ts`; en `tests/repo/traceability-003.spec.ts` excluir `003-RF-013` de `required` y cambiar `toHaveLength(14)` por `toHaveLength(13)`.
- [X] T003 [P] Crear `data/pages.ts` con `export const pages` (`route`, `menu`, `h1`, `title`, `description`, `resumen`) para `/servicios` (menu "Servicios"), `/proyectos` (menu "Proyectos") y `/como-lo-construyo` (menu y h1 "Cómo lo construyo"). `h1`, `title`, `description` y `resumen` no vacíos, distintos entre sí, en español de Chile y sin dígitos. `description` y `resumen` de las tres sin estos términos: Kotlin, Compose, Hilt, MVVM, Room, Next.js, Supabase, Postgres, PostgreSQL, API, Android Studio, Git, Vercel, Fintoc, corrutinas, webhook, backend.
- [X] T004 [P] Crear `components/PageIntro.tsx` (props `titulo`, `texto`; renderiza `<section id="intro" data-card><h1/><p/></section>`) y `components/ClosingContact.tsx` (`<section id="contacto" data-card>` con `<h2>Cuéntame qué necesitas</h2>` y `<ContactCta placement="cierre" />`, sin ningún `<p>`).
- [X] T005 [P] En `app/globals.css` cambiar el selector de la entrada animada `[data-card]:not([id='oferta'])` por `[data-card]:not(:first-child)` y actualizar su comentario (la primera tarjeta no entra animada: es el LCP).

**Punto de control**: `npm test` en verde.

## Fase 3: Historia 1, cada botón lleva a algo distinto (P1)

**Prueba independiente**: tocar cada opción del menú y comparar dirección, `h1` y título de pestaña.

- [X] T006 [US1] Crear `tests/e2e/paginas.spec.ts` con: (a) `004-CA-001 004-RF-001` las tres rutas responden 200 con exactamente un `h1`, y `h1`, `document.title` y `meta[name=description]` distintos entre ellas; (b) `004-RF-002` desde cada ruta del sitemap el `nav[aria-label="Secciones"]` tiene Servicios, Proyectos y Cómo lo construyo, tocar cada uno navega a su ruta, solo la actual lleva `aria-current="page"` (ninguna en `/` ni en la 404) y se distingue a la vista (`text-decoration-line: underline`); (c) `004-RF-003` la marca es un enlace a `/` y desde una página interior vuelve a la portada; (d) `004-RF-004` las tres rutas están en el sitemap y terminan con `main > :last-child#contacto` cuyo `contact-cta-cierre` apunta a `site.contactHref`. Usar `sitemapRoutes` de `tests/gates/routes.ts`.
- [X] T007 [US1] Crear `components/SiteNav.tsx` (`'use client'`, `usePathname`, `<Link>` por cada entrada de `data/pages.ts`, `aria-current="page"` solo en la actual, `aria-label="Secciones"`); en `components/SiteHeader.tsx` quitar `SECTIONS`, usar `<SiteNav />` y convertir la marca en `<Link href="/">`; en `components/SiteHeader.module.css` dar a `.brand` color heredado y sin subrayado, y a `.nav a[aria-current='page']` subrayado con `var(--color-acento)`.
- [X] T008 [US1] En `app/layout.tsx` usar `title: { default: site.brand, template: '%s · ' + site.brand }`; crear `app/servicios/page.tsx`, `app/proyectos/page.tsx` y `app/como-lo-construyo/page.tsx`, cada una con `export const metadata` (`title`, `description` desde `data/pages.ts`) y `<main><PageIntro titulo={h1} texto={description} />…<ClosingContact /></main>`. `/servicios` incluye `<Services />` entre ambos.
- [X] T009 [US1] Agregar `/servicios`, `/proyectos` y `/como-lo-construyo` a `lib/routes.json` (las usan el sitemap y Lighthouse).
- [X] T010 [US1] En `tests/e2e/home-comercial.spec.ts`: `002-RF-002` visita `/servicios`; `002-RF-011` recorre todas las rutas del sitemap llamando a `brokenInternalLinks` en cada una. Ejecutar `npm run build; npm run test:e2e`.

**Punto de control**: menú con tres páginas reales; la portada aún conserva su contenido.

## Fase 4: Historia 2, proyectos reales (P1)

**Prueba independiente**: leer `/proyectos` y abrir cada evidencia.

- [X] T011 [US2] Escribir los casos violadores en `tests/negative/projects.node.spec.ts` (títulos con `004-CA-003`): `004-RF-006` captura con archivo inexistente lanza (`captura`), `alt` vacío o solo espacios lanza (`alt`), captura existente pasa; `004-RF-007` lista vacía lanza y dos proyectos con el mismo `nombre` lanzan. Para el caso positivo crear `tests/fixtures/public/capturas/ejemplo.png` y pasar `'tests/fixtures/public'` como segundo argumento de `defineProjects`. Agregar `tests/fixtures/projects/screenshot-without-alt.ts` (debe no compilar y aparecer en la salida de `tsc`), y en `tests/fixtures/projects/tsconfig.json` poner `"types": ["node"]`, porque `lib/projects.ts` importará `node:fs`.
- [X] T012 [US2] En `lib/projects.ts`: `Evidence = { kind: 'demo' | 'repo'; url: string } | { kind: 'screenshot'; url: \`/${string}\`; alt: string }`; `defineProjects(projects, publicDir = 'public')` lanza si la lista está vacía, si hay `nombre` repetido, si `alt` está vacío o si `existsSync(path.join(publicDir, url))` es falso; exportar `STATUS_LABELS = { produccion: 'En producción', beta: 'En beta', prototipo: 'Prototipo' }` y usarlo en `components/FeaturedProject.tsx` en vez de su `STATUS` local. Se mantienen las reglas actuales (textos no vacíos y sin dígitos).
- [X] T013 [P] [US2] En `scripts/check-links.ts` revisar solo las evidencias con `kind !== 'screenshot'`.
- [X] T014 [US2] En `tests/e2e/paginas.spec.ts` agregar `004-RF-005`: por cada proyecto de `data/projects.ts` hay un `#proyectos article` con `h3` = nombre, etiqueta de `STATUS_LABELS`, problema, solución, resultado y, por cada evidencia, un enlace (`target="_blank"`, `rel="noopener noreferrer"`) o una imagen con su `alt` que responde 200; y `004-RF-007`: Almaceo aparece como "En producción" y, si existe Repartija, como "Prototipo". En `tests/e2e/home-comercial.spec.ts` reescribir `002-RF-006` para visitar `/proyectos`, sin `toHaveLength(1)`. Agregar en `tests/negative/projects.node.spec.ts` que `STATUS_LABELS.prototipo === 'Prototipo'`.
- [X] T015 [US2] Crear `components/Projects.tsx` y `components/Projects.module.css` (partir de los estilos de `FeaturedProject.module.css`): `<section id="proyectos" data-card>` con un `<h2>` y un `<article>` por proyecto (`h3`, estado, `dl` Problema/Solución/Resultado, enlaces "Ver en Google Play" / "Ver sitio web" o `next/image` con `width={360}`, `height={780}` y alto automático para capturas). Montarlo en `app/proyectos/page.tsx`. Repartija no se agrega a `data/projects.ts` mientras Robinson no entregue capturas en `public/capturas/`.

**Punto de control**: `/proyectos` completa; `npm run typecheck; npm run test:node; npm run build; npm run test:e2e`.

## Fase 5: Historia 3, cómo resuelve problemas (P1)

**Prueba independiente**: leer `/como-lo-construyo` sin conocer los repositorios.

- [X] T016 [US3] Crear `tests/negative/cases.node.spec.ts` (`004-CA-003`): `004-RF-008` falta un área lanza; `004-RF-009` problema de 140 pasa y 141 no, solución de 200 pasa y 201 no, proyecto que no está en la lista lanza, texto vacío o con dígitos lanza; `004-RF-010` lista de herramientas vacía o repetida lanza. Agregar `tests/fixtures/projects/bad-area.ts` y `bad-tool.ts` (valores fuera de la unión) y comprobar que aparecen en la salida de `tsc`.
- [X] T017 [US3] Crear `lib/cases.ts`: `Area = 'android' | 'datos' | 'panel' | 'pagos'`; `AREA_LABELS` = "App Android", "Base de datos", "Panel web", "Sitio con pagos"; `Tool` = unión cerrada de Android Studio, Kotlin, Jetpack Compose, MVVM, Room, corrutinas, PostgreSQL, Supabase, Git, Next.js, Vercel, Fintoc; `TechCase = { area, problema, solucion, proyecto: string }`; `defineCases(cases, projects)` lanza si `problema` está vacío, supera 140 o lleva dígitos; si `solucion` está vacía, supera 200 o lleva dígitos; si `proyecto` no coincide con un `nombre`; o si alguna de las cuatro áreas no tiene caso; `defineTools(tools)` lanza si está vacía o repite.
- [X] T018 [US3] Crear `data/cases.ts` con los cuatro casos de la tabla R5 de `research.md` (texto literal, `proyecto: 'Almaceo'`) y las doce herramientas en el orden de T017, usando `defineCases(…, projects)` y `defineTools`. No agregar detalles de fallas pasadas, claves, direcciones internas ni datos de clientes (004-RF-011).
- [X] T019 [US3] En `tests/e2e/paginas.spec.ts` agregar: `004-CA-004 004-RF-008` cada área tiene al menos un `#casos article[data-area]` visible con nombre del área, problema, solución, proyecto y estado; `004-RF-010` `#herramientas li` coincide con `data/cases.ts`; `004-RF-011` ningún texto de caso coincide con `/https?:|@|sb_|eyJ|\d/`; `004-CA-005 004-RF-012` `unsourcedFigures` devuelve `[]` en todas las rutas del sitemap.
- [X] T020 [US3] Crear `components/TechCases.tsx` y `components/TechCases.module.css`: `<section id="casos" data-card>` con un `article data-area` por caso (`h3` área, `dl` Problema/Solución, línea "Proyecto · estado" con `STATUS_LABELS`) y `<section id="herramientas" data-card>` con `h2` y `ul`. Montar ambos en `app/como-lo-construyo/page.tsx` antes de `ClosingContact`.

**Punto de control**: historias 1 a 3 en verde. Este es el mínimo publicable.

## Fase 6: Historia 4, portada que reparte (P2)

**Prueba independiente**: leer `/` a 360 px.

- [X] T021 [US4] En `tests/e2e/paginas.spec.ts` agregar `004-RF-013` (la portada tiene, en orden, `oferta`, `paginas`, `quien-soy`, `contacto`; `#paginas a` son tres enlaces a las páginas), `004-CA-006` (ningún `innerText` de `main p` de las tres páginas interiores aparece igual en `main p` de `/`) y una prueba sin scroll horizontal ni más de 6 elementos con `backdrop-filter` en cada ruta a 360 px.
- [X] T022 [US4] Agregar a `data/jargon.ts` PostgreSQL, Android Studio, Git, Vercel, Fintoc, corrutinas, webhook y backend; en `tests/e2e/home-comercial.spec.ts` hacer que `002-RF-003 004-RF-014 004-CA-005` recorra `/`, `/servicios` y `/proyectos`.
- [X] T023 [US4] En `data/home.ts` poner `titular: 'Apps, webs y sistemas a medida para tu negocio'` y `audiencia: 'Para pymes chilenas que quieren ordenar cómo trabajan.'`; crear `components/PageLinks.tsx` y `.module.css` (`<section id="paginas" data-card>` con `h2` y por cada entrada de `data/pages.ts` un enlace con `menu` y su `resumen`, área táctil de 44 px o más); dejar `app/page.tsx` con `oferta`, `PageLinks`, `About` y `ClosingContact`; borrar `components/FeaturedProject.tsx` y `FeaturedProject.module.css`.
- [X] T024 [US4] En `app/page.module.css` (desde 768 px): `oferta` fila 1 completa, `paginas` fila 2 completa, `quien-soy` fila 3 columnas 1 a 5, `contacto` fila 3 columnas 5 a 7.
- [X] T025 [US4] Actualizar `tests/e2e/diseno-visual.spec.ts` sin cambiar los IDs: `003-RF-003` mide la etiqueta con `#proyectos dt` en `/proyectos` (el resto en `/`); `ORDEN = ['oferta','paginas','quien-soy','contacto']`; en `003-RF-004` reemplazar las comparaciones proyecto/quién soy por `quien-soy` más ancha que `contacto` y `paginas` más ancha que `quien-soy`; en `expectSolid` y `003-RF-006` esperar 5 superficies; en `003-RF-011` esperar 3 tarjetas animadas.

**Punto de control**: `npm test` en verde con la portada nueva.

## Fase 7: Cierre

- [X] T026 Crear `tests/repo/traceability-004.spec.ts` con `004-CA-007`: los 14 `004-RF-xxx` de `specs/004-paginas-y-proyectos/spec.md` aparecen en algún título de `tests/` (usar `testTitles` de `tests/gates/titles.ts`, como `traceability-003.spec.ts`).
- [X] T027 Ejecutar `npm run lint; npm run typecheck; npm run build; npm test; npm run lighthouse` (004-CA-002: Lighthouse móvil ≥ 90 y CLS ≤ 0,1 en las cuatro rutas) y corregir hasta terminar en 0.
- [X] T028 Sacar capturas de `/`, `/servicios`, `/proyectos` y `/como-lo-construyo` a 360 y 1280 px y entregarlas a Robinson (004-CA-009).
- [ ] T029 **Manual, bloquea el merge**: Robinson confirma que cada caso y cada `resultado` es cierto, defendible y no revela nada sensible (004-CA-008). Revisar en especial el caso de base de datos y el `resultado` de Almaceo; si no se cumplen sin excepciones, ajustar `data/cases.ts` y `data/projects.ts` a "un movimiento no se edita ni se borra por sí solo". También aprueba el titular y los textos de `data/pages.ts`.
  *2026-12-26: Robinson confirmó que todo es cierto. Falta aprobar el titular y los textos a la vista.*
- [ ] T030 **Manual**: mostrar la vista previa a 2 personas; cada una dice qué sabe hacer Robinson (004-CA-010). Anotar el resultado en `specs/004-paginas-y-proyectos/quickstart.md`.

## Dependencias y orden

```text
T001 → Fase 2 → US1 → US2 → US3 → US4 → Cierre
```

- US2 y US3 necesitan las rutas de US1. US3 necesita `STATUS_LABELS` y la lista de proyectos de US2.
- US4 necesita las tres páginas. Si se corta, T026 falla por 004-RF-013 y 014: hay que declararlos retirados en la spec antes de mergear.

## En paralelo

- Base: T003, T004 y T005 (archivos distintos).
- US2: T013 junto con T012.
- US1 a US4 comparten `tests/e2e/paginas.spec.ts`: sus pruebas van en serie.

## Estrategia

1. Fases 1 a 3: navegación real, verificable sola.
2. Fases 4 y 5: contenido; con esto ya se puede mostrar la vista previa.
3. Fase 6 y cierre.
4. Commit por tarea o grupo lógico, con archivos nombrados.
