# Tareas: Puertas de calidad y base mínima desplegable

**Entrada**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Pruebas**: obligatorias (SC-001, SC-003). Cada puerta tiene un caso violador que se escribe
**antes** que la puerta y debe fallar primero. El título de cada prueba incluye el ID del requisito
(`FR-004 ...`).

**Formato**: `[ID] [P?] [Historia] Descripción con ruta`. `[P]` = se puede hacer en paralelo.
`MANUAL` = lo hace Robinson.

**Orden**: las historias 1 y 2 son ambas P1. La 2 va primero porque las puertas de contacto
necesitan una página que verificar.

## Fase 1: Preparación

- [X] T001 Crear `package.json` en la raíz (sin `create-next-app`; la carpeta no está vacía) con `"engines": {"node": "24.x"}` e instalar solo lo de la tabla de dependencias de `plan.md`: `next@16.5`, `react@19`, `react-dom@19`, y como dev `typescript@~6.0`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint@9`, `eslint-config-next@16.5`, `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`; versionar `package-lock.json`
- [X] T002 [P] Crear `tsconfig.json` estricto (`strict`, `noEmit`, `allowImportingTsExtensions`) que excluya `tests/fixtures/`, y crear y versionar `next-env.d.ts` para que `tsc` reconozca los CSS Modules antes del primer build
- [X] T003 [P] Crear `eslint.config.mjs` plano con `eslint-config-next/core-web-vitals` y `typescript`, ignorando `.next/`, `tests/fixtures/` y `next-env.d.ts`
- [X] T004 [P] Crear tres configuraciones: `playwright.config.ts` (`tests/e2e/**` y `tests/negative/*.browser.spec.ts`, viewport 360x740, `webServer` con `npm run start`), `playwright.node.config.ts` (`tests/repo/**` y `tests/negative/*.{node,lighthouse,secrets}.spec.ts`, sin `webServer`) y `playwright.smoke.config.ts` (solo `tests/smoke/**`, sin `webServer`)
- [X] T005 Agregar en `package.json` los scripts `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`tsc`), `test` (`test:node` y luego `test:e2e`), `test:e2e`, `test:node` (solo `repo` y `*.node.spec.ts`), `test:gate:lighthouse` (`*.lighthouse.spec.ts`), `test:gate:secrets` (`*.secrets.spec.ts`), `test:smoke` y `lighthouse` (`lhci autorun`)

## Fase 2: Base común (bloquea todas las historias)

- [X] T006 Crear `lib/routes.json` con las rutas públicas (`["/"]`), fuente de `app/sitemap.ts` y de Lighthouse
- [X] T007 Crear `.github/workflows/ci.yml`: disparador `pull_request` hacia `main` sin filtros de ruta, Node 24, `npm ci`, job `static` (lint y typecheck) y job `gates` con `if: always()` y `needs` de todos los jobs, que falla si alguno no terminó en `success`

**Punto de control**: `npm run lint` y `npm run typecheck` terminan en 0.

## Fase 3: Historia 2 - Base mínima con vista previa (P1)

**Objetivo**: inicio y 404 con CTA de contacto, visibles en una vista previa por PR.

**Prueba independiente**: abrir el PR, entrar a la vista previa y usar el CTA.

### Pruebas primero

- [X] T008 [P] [US2] Crear `tests/gates/cta.ts`: dada una `Page` y un `href` esperado, exige exactamente un enlace `[data-testid="contact-cta"]`, con texto accesible, visible sin hacer scroll, completo dentro de 360 px y con ese `href`
- [X] T009 [P] [US2] Crear `tests/negative/cta.browser.spec.ts` (`FR-004`, `FR-005`): con `page.setContent`, la comprobación de T008 falla sin CTA, con `href` distinto y con CTA fuera del viewport
- [X] T010 [P] [US2] Crear `tests/e2e/home.spec.ts` (`FR-002`): `/` responde 200 y el CTA apunta a `site.contactHref`

### Implementación

- [X] T011 [US2] Crear `lib/site.ts` según `data-model.md`: `brand` (texto no vacío, hoy `<MARCA>`), `whatsappNumber` (`^\+569\d{8}$`), `contactHref` derivado (`https://wa.me/` + número sin `+`, nunca escrito a mano), `contactLabel` (texto no vacío). El número es el que entregó Robinson: escribirlo solo aquí, nunca en specs ni pruebas; si no se conoce, pedirlo
- [X] T012 [P] [US2] Crear `components/ContactCta.tsx` y `components/ContactCta.module.css`: enlace con `data-testid="contact-cta"`, fijo al borde inferior, contraste AA
- [X] T013 [US2] Crear `app/layout.tsx` (`<html lang="es-CL">`, `metadata` con título, CTA para todas las rutas) y `app/globals.css`
- [X] T014 [P] [US2] Crear `app/page.tsx` mínima con un `h1` y una frase en español de Chile, sin contenido inventado
- [X] T015 [P] [US2] Crear `app/not-found.tsx` con enlace al inicio
- [X] T016 [P] [US2] Crear `app/sitemap.ts` a partir de `lib/routes.json`

### Vista previa (FR-001, FR-005)

- [X] T017 [US2] MANUAL: en Vercel, importar `Robin-builds/portafolio-rob-dev` (preset Next.js), activar "Protection Bypass for Automation" y guardar el valor en GitHub como secreto `VERCEL_AUTOMATION_BYPASS_SECRET`
- [X] T018 [P] [US2] Crear `scripts/preview-url.ts`: consulta la API de Deployments de GitHub por el SHA de la cabeza del PR (entorno que empiece con `Preview`), espera el estado `success` hasta 10 minutos e imprime la URL; si no aparece, sale con código distinto de 0
- [X] T019 [US2] Crear `tests/smoke/preview.spec.ts` (`FR-001`, `FR-005`) que use la URL de `PREVIEW_URL`, envíe `x-vercel-protection-bypass` y aplique T008; se ejecuta solo con `npm run test:smoke`
- [X] T020 [US2] Agregar a `.github/workflows/ci.yml` los jobs `e2e` (`npx playwright install --with-deps chromium`, build y `test:e2e`) y `preview-smoke` (permiso `deployments: read`, instalar Chromium, T018 y `test:smoke`), e incluirlos en `gates`

**Punto de control**: el PR muestra una vista previa con el CTA y sus jobs en verde.

## Fase 4: Historia 1 - Principios no negociables (P1)

**Objetivo**: que no se pueda mergear un cambio que rompa contacto o evidencia.

**Prueba independiente**: cada caso violador de `tests/negative/` es rechazado.

### Contacto

- [X] T021 [P] [US1] Crear `tests/negative/contact-literal.node.spec.ts` (`FR-003`): con la API de ESLint (`lintText` con ruta en `components/`) y con el escaneo de T023 sobre un CSS temporal; armar los literales en tiempo de ejecución; incluir el número con espacios, con guiones y sin `+`
- [X] T022 [US1] Agregar a `eslint.config.mjs` la regla `no-restricted-syntax` sobre `Literal`, `TemplateElement` y `JSXText` con el patrón de contacto (`wa.me`, `api.whatsapp.com`, `whatsapp:`, `tel:`, `mailto:` y el móvil chileno `\+?56[\s.-]*9(?:[\s.-]*\d){8}`, que cubre espacios, puntos, guiones y la falta del `+`) en `app/`, `components/`, `data/` y `lib/`, excepto `lib/site.ts`
- [X] T023 [US1] Crear `tests/gates/contact-scan.ts` y `tests/repo/contact-scan.spec.ts` (`FR-003`): mismo patrón sobre todos los archivos de texto de `app/`, `components/`, `data/`, `lib/` y `public/`, excepto `lib/site.ts`
- [X] T024 [P] [US1] Crear `tests/repo/site-config.spec.ts` (`FR-015`): `whatsappNumber` cumple `^\+569\d{8}$`, textos no vacíos y `contactHref` derivado; incluir el caso violador de un número sin el 9
- [X] T025 [US1] Crear `tests/e2e/routes.spec.ts` (`FR-004`): aplica T008 a cada ruta de `/sitemap.xml` y a una ruta inexistente (status 404), y falla si alguna `app/**/page.tsx` no figura en el sitemap

### Evidencia y lenguaje de cliente

- [X] T026 [P] [US1] Crear `tests/fixtures/projects/` (con su `tsconfig.json`) y `tests/negative/projects.node.spec.ts` (`FR-006`, `FR-007`): `tsc` falla con cada campo obligatorio ausente y con `status` no permitido; `defineProjects` lanza error con cada texto vacío o solo con espacios
- [X] T027 [US1] Crear `lib/projects.ts` según `data-model.md`: `status` `produccion` | `beta` | `prototipo`; `evidence` `{ kind: 'demo' | 'repo' | 'screenshot', url }`; `problema`, `solucion`, `resultado` obligatorios; `detalleTecnico` opcional; `defineProjects()` rechaza textos obligatorios (incluida `url`) vacíos o solo con espacios
- [X] T028 [US1] Crear `data/projects.ts` con `defineProjects([])` e importarlo en `app/page.tsx` para que la validación corra en `npm run build`
- [X] T029 [US1] Agregar `test:node` al job `static` de `.github/workflows/ci.yml`

### Bloqueo del merge (FR-014)

- [ ] T030 [US1] MANUAL: abrir el PR de `001-puertas-de-calidad` y, cuando exista el check `gates`, proteger `main`: exigir PR y `gates`, sin excepciones para el dueño

**Punto de control (MVP)**: historias 1 y 2 completas; un cambio violador queda bloqueado.

## Fase 5: Historia 3 - Resto de los principios (P2)

**Objetivo**: bloquear cambios sin spec, con secretos, inaccesibles, lentos, con scroll horizontal
o con otro idioma.

**Prueba independiente**: un caso violador por puerta es rechazado.

### Spec, accesibilidad, scroll e idioma

- [X] T031 [P] [US3] Crear `tests/negative/check-spec.node.spec.ts` (`FR-008`): en una carpeta temporal, la rama `999-x` sin spec falla, con `specs/999-x/spec.md` pasa y una rama sin número pasa
- [X] T032 [US3] Crear `scripts/check-spec.ts` (rama desde argumento o `GITHUB_HEAD_REF`, patrón `^(\d{3})-`, exige `specs/NNN-*/spec.md`) y agregarlo al job `static`
- [X] T033 [P] [US3] Crear `tests/gates/page-quality.ts` con tres comprobaciones: axe sin violaciones `serious`/`critical`, `scrollWidth` no mayor que `clientWidth` y `html[lang]` igual a `es-CL`
- [X] T034 [P] [US3] Crear `tests/negative/page-quality.browser.spec.ts` (`FR-009`, `FR-011`, `FR-013`): imagen sin `alt`, elemento de 500 px de ancho y `lang="es"` son rechazados
- [X] T035 [US3] Crear `tests/e2e/quality.spec.ts` (`FR-009`, `FR-011`, `FR-013`): aplica T033 a cada ruta del sitemap y a la 404

### Rendimiento

- [X] T036 [US3] Crear `lighthouserc.cjs`: URLs desde `lib/routes.json`, móvil, `numberOfRuns: 3`, `startServerCommand: npm run start`, `categories:performance` `error` con `minScore: 0.9` y `aggregationMethod: median`
- [X] T037 [US3] Crear `tests/fixtures/lighthouse/` y `tests/negative/lighthouse.lighthouse.spec.ts` (`FR-010`): `lhci assert` en una carpeta temporal falla con 0,89 y pasa con 0,90
- [X] T038 [US3] Agregar el job `lighthouse` a `.github/workflows/ci.yml` (build, `test:gate:lighthouse` y `npm run lighthouse`) e incluirlo en `gates`

### Secretos

- [X] T039 [P] [US3] Crear `tests/negative/gitleaks.secrets.spec.ts` (`FR-012`): en un repo temporal, un token falso generado en tiempo de ejecución es detectado; se omite sin el binario, pero en CI (`CI=true` en el job `secrets`) su ausencia es error
- [X] T040 [US3] Agregar el job `secrets` a `ci.yml` (`fetch-depth: 0`, gitleaks 8.30.1 con checksum verificado, commits `base..head`, `test:gate:secrets`) e incluirlo en `gates`

**Punto de control**: todos los jobs de `contracts/ci-gates.md` existen y están en `gates`.

## Fase 6: Cierre

- [X] T041 Crear `tests/repo/negative-coverage.spec.ts` (SC-001): falla si FR-003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013 o 015 no aparece en el título de una prueba de `tests/negative/` o `tests/repo/site-config.spec.ts`
- [X] T042 Crear `tests/repo/traceability.spec.ts` (SC-003): lee los FR de `specs/001-puertas-de-calidad/spec.md` y falla si alguno, salvo FR-014, no está en el título de una prueba
- [X] T043 [P] Crear `README.md` con los comandos locales y el enlace a `quickstart.md`
- [X] T044 Ejecutar `quickstart.md` completo en local y confirmar SC-002 y SC-004
- [ ] T045 MANUAL: SC-005, abrir un PR de prueba con `lang="es"`, confirmar que GitHub impide el merge y cerrarlo sin mergear

## Dependencias y orden

Fase 1 → Fase 2 → Historia 2 → Historia 1 → Historia 3 → Cierre.

- La historia 1 usa la página, el CTA y `tests/gates/cta.ts` de la historia 2.
- La historia 3 solo depende de la 2; puede recortarse o posponerse.
- T017 bloquea T020 (el smoke necesita Vercel y el secreto). El resto avanza sin él.
- T030 necesita que `gates` haya corrido al menos una vez.
- T041 y T042 requieren las tres historias; si se corta la historia 3, se acotan sus listas.

## En paralelo

- **Preparación**: T002, T003, T004.
- **Historia 2**: T008, T009, T010; luego T012, T014, T015, T016.
- **Historia 1**: T021, T024, T026.
- **Historia 3**: T031, T033, T034, T039.

## Estrategia

1. **MVP**: fases 1 a 4 (historias 1 y 2): contacto y evidencia protegidos, con vista previa.
2. **Completo**: historia 3 y cierre.
3. Un commit por tarea o grupo lógico, marcando la tarea al terminarla.
