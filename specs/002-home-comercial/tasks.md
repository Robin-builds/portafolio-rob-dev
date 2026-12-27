---
description: "Tareas de la feature 002: home comercial"
---

# Tareas: Home comercial (oferta, prueba y contacto)

**Entrada**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Pruebas**: obligatorias (002-CA-001 a 007). Se escriben antes de la implementación y deben fallar.
Cada título de `test(...)` empieza con su ID (`002-RF-004 ...`), escrito literal en la misma línea.

## Reglas para todas las tareas

- Código y textos en español de Chile; imports relativos con extensión `.ts`/`.tsx`; CSS Modules.
- Sin dependencias nuevas.
- Datos de contacto solo en `lib/site.ts` (ESLint y escaneo de la 001).
- No editar `specs/001-puertas-de-calidad/` ni quitar pruebas `FR-xxx`.
- Los textos de la home no llevan dígitos ni jerga (`data/jargon.ts`).

## Fase 1: Preparación

- [X] T001 Crear la rama `002-home-comercial` desde `001-puertas-de-calidad` (`git switch -c 002-home-comercial`) y versionar `specs/002-home-comercial/`
- [X] T002 Comprobar la línea base antes de cambiar código: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test:node`, `npm run build`, `npm run test:e2e` en verde (comandos en `package.json`)

## Fase 2: Base común (bloquea todas las historias)

- [X] T003 [P] En `lib/site.ts`: `brand = 'Robinson Alexis'`; agregar `contactMessage` (no vacío, ej. "Hola Robinson, quiero cotizar un proyecto para mi negocio"); `contactHref` = `https://wa.me/` + número sin `+` + `?text=` + `encodeURIComponent(contactMessage)`; agregar `profiles: { github: 'https://github.com/Robin-builds', linkedin: 'https://www.linkedin.com/in/robinson-arriagada-14188b44' }`. No cambiar `whatsappNumber`
- [X] T004 En `tests/repo/site-config.spec.ts` conservar las pruebas `FR-015` y cambiar la comprobación del final: `new URL(site.contactHref).pathname` es `/` seguido del número sin `+`; agregar `002-RF-005` (el parámetro `text` es igual a `site.contactMessage` y no está vacío)
- [X] T005 [P] Ampliar `lib/projects.ts`: `Project` suma `nombre: string`; `evidence` pasa a `{ android?: Evidence; web?: Evidence }` con al menos una (tipo unión); `defineProjects` rechaza `nombre`, `problema`, `solucion`, `resultado` y cada `url` declarada si están vacíos o solo con espacios, con el nombre del campo en el error; rechaza además dígitos en `nombre`, `problema`, `solucion` y `resultado`
- [X] T006 Actualizar `tests/fixtures/projects/*.ts` y `tests/negative/projects.node.spec.ts` al nuevo tipo, conservando `FR-006` y `FR-007`; agregar fixture `missing-nombre.ts`, fixture `platform-without-url.ts` y la prueba `002-RF-006 una plataforma declarada sin URL no compila` y `002-RF-008 una cifra en un texto del proyecto detiene la compilación`
- [X] T007 [P] Crear `tests/negative/home-content.node.spec.ts` (debe fallar aún): `002-RF-002` frase de 140 pasa y 141 falla; `002-RF-009` biografía de 120 palabras pasa y 121 falla; `002-RF-008` cifra sin `fuente` falla y dígito en un texto libre falla
- [X] T008 Crear `lib/home.ts` con el tipo `HomeContent` y `defineHome()`: `titular`, `audiencia`, `descripcion` no vacíos; `servicios` al menos 1, cada uno `nombre` y `problema` (<= 140 caracteres); `cifras` = `{ valor, etiqueta, fuente }` todas no vacías, lista posiblemente vacía; `quienSoy.texto` no vacío y <= 120 palabras; ningún texto libre (`titular`, `audiencia`, `descripcion`, servicios, `quienSoy`) admite dígitos. Lanza `Error` nombrando el campo
- [X] T009 Crear `data/home.ts` con `defineHome({...})`: borrador de titular, para quién (pymes chilenas con bodega, inventario o reparto), descripción, tres servicios (app Android a medida; panel o sistema web de administración; sitio web para pymes), `quienSoy` (experiencia comercial y técnica, sin afirmaciones no verificables) y `cifras: []`
- [X] T010 [P] Crear `data/jargon.ts` con `export const jargon`: Kotlin, Compose, Hilt, MVVM, Room, Next.js, Supabase, Postgres, API

**Punto de control**: `npm run typecheck` y `npm run test:node` en verde.

## Fase 3: Historia 1, entender la oferta (P1) MVP

**Objetivo**: titular, para quién y servicios. **Prueba independiente**: abrir `/` a 360×640.

- [X] T011 [P] [US1] Crear `tests/gates/jargon.ts`: `jargonFound(page, terms)` revisa texto visible del `body`, `alt`, `aria-label`, `title` y meta `description`, por palabra completa (`(?<![\p{L}\p{N}])término(?![\p{L}\p{N}])`, banderas `iu`, término escapado)
- [X] T012 [P] [US1] Crear `tests/negative/jargon.browser.spec.ts`: `002-RF-003` una página con "Supabase" en texto y otra con "API" en un `alt` fallan; "apicultura" pasa
- [X] T013 [US1] Crear `tests/e2e/home-comercial.spec.ts`: `002-RF-001` a 360×640, sin scroll, `h1`, `audiencia` y `contact-cta` completos dentro del viewport y sin superponerse; `002-RF-002` en `#servicios` se ven todos los de `data/home.ts`; `002-RF-003` `jargonFound` devuelve lista vacía en `/`
- [X] T014 [P] [US1] Crear `components/Services.tsx` y `components/Services.module.css`: sección `id="servicios"` con `h2` y, por servicio, nombre y problema
- [X] T015 [US1] Reescribir `app/page.tsx`: `h1` = `titular`, párrafo `audiencia` y `<Services />`; quitar el `h1` con la marca y `data-projects`. En `app/layout.tsx`, `title` = marca y `description` = `descripcion`
- [X] T016 [US1] Ajustar `app/globals.css`: `section[id] { scroll-margin-top }` mayor que el alto del encabezado y menor `padding-bottom` en `main`

**Punto de control**: la oferta se lee completa en el celular.

## Fase 4: Historia 2, contactar en un toque (P1)

**Objetivo**: CTA en el encabezado y en el cierre. **Prueba independiente**: tocar ambos.

- [X] T017 [US2] En `tests/e2e/home-comercial.spec.ts`: `002-RF-004` hay un `contact-cta` dentro de `header` y un `contact-cta-cierre` en `#contacto`, al final de `main`; el del encabezado sigue visible tras ir al final de la página; `002-RF-005` ambos tienen `href` = `site.contactHref`
- [X] T018 [US2] Modificar `components/ContactCta.tsx` para aceptar `placement: 'encabezado' | 'cierre'` (`data-testid` `contact-cta` o `contact-cta-cierre`) y quitar `position: fixed` en `components/ContactCta.module.css`; contraste AA y alto táctil >= 44 px
- [X] T019 [US2] Crear `components/SiteHeader.tsx` y `components/SiteHeader.module.css`: `header` `position: sticky; top: 0`, con la marca, el CTA y `<nav aria-label="Secciones">` con enlaces a `/#servicios`, `/#proyecto`, `/#quien-soy`; sin scroll horizontal a 360 px. Cada enlace se agrega cuando existe su sección (`/#servicios` ahora)
- [X] T020 [US2] En `app/layout.tsx` usar `<SiteHeader />` antes de `children` y quitar el CTA suelto; en `app/page.tsx` agregar la sección `id="contacto"` con `<ContactCta placement="cierre" />`. No modificar `tests/gates/cta.ts`

**Punto de control**: `npm run test:e2e` y las puertas `FR-004` en verde, incluida la 404.

## Fase 5: Historia 3, prueba verificable (P1)

**Objetivo**: proyecto Almaceo con evidencia. **Prueba independiente**: abrir cada enlace.

- [X] T021 [US3] En `tests/e2e/home-comercial.spec.ts`: `002-RF-006` `data/projects.ts` tiene exactamente un proyecto y `#proyecto` muestra nombre, estado, problema, solución, resultado y un enlace por plataforma; `002-RF-006` esos enlaces tienen `target="_blank"` y `rel="noopener noreferrer"`
- [X] T022 [P] [US3] Crear `tests/negative/links.node.spec.ts`: con un servidor `node:http` local que responde 200 y 404, `002-RF-007` `brokenLinks` devuelve solo el caído; el script ejecutado con `spawn` asíncrono y la URL caída como argumento imprime `::warning::` y termina con código 0
- [X] T023 [P] [US3] Crear `scripts/check-links.ts`: exporta `brokenLinks(urls)` (GET, sigue redirecciones, límite 15 s, un error de red cuenta como caído); ejecutado directo revisa los argumentos o, sin ellos, las URLs de `data/projects.ts`; siempre termina en 0
- [X] T024 [US3] Crear `.github/workflows/links.yml`: `pull_request` hacia `main` y `schedule` semanal, Node 24, `node scripts/check-links.ts`, permisos `contents: read`. No agregarlo a `gates` en `.github/workflows/ci.yml`
- [X] T025 [US3] En `data/projects.ts` declarar Almaceo: `nombre: 'Almaceo'`, `status: 'produccion'`, `evidence.web` = `{ kind: 'demo', url: 'https://almaceo.cl/' }`, `evidence.android` = `{ kind: 'demo', url: 'https://play.google.com/store/apps/details?id=cl.storeflow.app' }`; problema, solución y resultado basados solo en lo que dice almaceo.cl, sin cifras, clientes ni logros no verificables
- [X] T026 [US3] Crear `components/FeaturedProject.tsx` y `components/FeaturedProject.module.css`: sección `id="proyecto"`; estado como "En producción", "En beta" o "Prototipo"; enlaces "Ver en Google Play" y "Ver sitio web". Usarlo en `app/page.tsx` y agregar `/#proyecto` en `components/SiteHeader.tsx`

**Punto de control**: historias 1 a 3 completas; es el núcleo publicable.

## Fase 6: Historia 4, quién soy (P2)

**Objetivo**: persona identificada y sus perfiles. **Prueba independiente**: leer el bloque y abrirlos.

- [X] T027 [US4] En `tests/e2e/home-comercial.spec.ts`: `002-RF-009` `#quien-soy` tiene <= 120 palabras de texto propio y no está vacío; `002-RF-010` GitHub y LinkedIn apuntan a `site.profiles` con `target="_blank"` y `rel="noopener noreferrer"`
- [X] T028 [US4] Crear `components/About.tsx` y `components/About.module.css`: sección `id="quien-soy"` con texto, cifras (cada una dentro de `data-cifra`) y enlaces a `site.profiles`. Usarlo en `app/page.tsx` y agregar `/#quien-soy` en `components/SiteHeader.tsx`.

**Punto de control**: el bloque se ve a 360 px sin scroll horizontal.

## Fase 7: Historia 5, vista previa al compartir (P3)

**Objetivo**: título, descripción e imagen. **Prueba independiente**: inspeccionar los metadatos.

- [X] T029 [US5] En `tests/e2e/home-comercial.spec.ts`: `002-RF-013` `title`, meta `description`, `og:title`, `og:description` y `og:image` no vacíos; pedir la ruta y consulta de `og:image` contra `baseURL` y exigir 200 e `image/png`
- [X] T030 [P] [US5] Crear `app/opengraph-image.tsx` con `ImageResponse` de 1200×630, `alt`, `size` y `contentType`, con la marca y `titular` de `data/home.ts`
- [X] T031 [US5] En `app/layout.tsx` agregar `metadata.openGraph` (`title`, `description`, `locale: 'es_CL'`, `type: 'website'`)

## Fase 8: Cierre y puertas transversales

- [X] T032 [P] Crear `tests/gates/links.ts` (`brokenInternalLinks(page, request)`: anclas sin `id`, rutas internas que no responden 200, `nav` o enlaces de navegación sin nombre accesible) y `tests/negative/internal-links.browser.spec.ts` con `002-RF-011` para ancla inexistente y enlace sin nombre
- [X] T033 [P] Crear `tests/gates/figures.ts` (`unsourcedFigures(page)`: dígitos en el texto visible del `body` fuera de `[data-cifra]`) y `tests/negative/figures.browser.spec.ts` con `002-RF-008` un dígito suelto falla y dentro de `data-cifra` pasa
- [X] T034 En `tests/e2e/home-comercial.spec.ts` aplicar ambas puertas a `/`: `002-RF-011` y `002-RF-008`, en las listas resultantes vacías
- [X] T035 [P] Crear `tests/repo/home-comercial.spec.ts`: `002-RF-012` ningún archivo de `tests/` usa `test.skip`, `test.fixme` ni `.only` (salvo un skip condicionado a `!process.env.CI`; armar esos textos en ejecución); `002-RF-006` ningún archivo de `lib/` o `data/` contiene `PENDIENTE` ni `example.com`
- [X] T036 Crear `tests/repo/traceability-002.spec.ts` (002-CA-007): leer `specs/002-home-comercial/spec.md`, extraer `^- \*\*(002-RF-\d{3})\*\*` (deben ser 13) y exigir cada ID en `testTitles(['tests'])`; y para 002-CA-006, exigir 002-RF-003, 008 y 011 en `testTitles(['tests/negative'])`
- [X] T037 Correr todo lo de `specs/002-home-comercial/quickstart.md` (lint, typecheck, test:node, build, test:e2e, lighthouse, check-links) y corregir hasta verde, sin bajar umbrales (Performance >= 90, 0 violaciones `serious`/`critical`, sin scroll horizontal)
- [ ] T038 MANUAL (Robinson): corregir los textos de `data/home.ts` y `data/projects.ts` y hacer la revisión manual de `specs/002-home-comercial/quickstart.md`, incluida 002-CA-008 (2 de 3 personas)
- [ ] T039 MANUAL (Robinson): con la 001 ya en `main`, abrir el PR de `002-home-comercial`, comprobar `gates` en verde, y, tras publicar, revisar la vista previa en WhatsApp (ver `specs/002-home-comercial/quickstart.md`)

## Dependencias

- Fase 1 → Fase 2 → historias → Fase 8.
- US1 primero. US2, US3, US4 y US5 parten de la Fase 2, pero comparten `app/page.tsx`,
  `app/layout.tsx`, `SiteHeader.tsx` y `home-comercial.spec.ts`: hacerlas en orden.
- T019 antes de agregar enlaces en T026 y T028.
- Entre T005 y T006 el typecheck queda en rojo: se hacen juntas.

## En paralelo

- Base: T003, T005, T007, T010.
- US1: T011, T012, T014.
- US3: T022, T023.
- Cierre: T032, T033, T035.

## Estrategia

1. **MVP**: fases 1 a 3 (oferta, con el CTA actual de la 001).
2. **Núcleo publicable**: sumar US2 y US3. Publicar exige además T039.
3. US4 y luego US5. Si hay que cortar, sale US5 primero y después US4, ajustando la spec, porque
   T036 exige una prueba por cada requisito.
