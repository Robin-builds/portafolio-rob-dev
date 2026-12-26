# Plan de implementación: Puertas de calidad y base mínima desplegable

**Rama**: `001-puertas-de-calidad` | **Fecha**: 2026-12-26 | **Spec**: [spec.md](spec.md)

## Resumen

Un sitio Next.js mínimo (inicio y 404 con CTA de WhatsApp) y un pipeline de GitHub Actions que
bloquea el merge ante cualquier violación de los principios verificables. Cada puerta es una
comprobación reutilizable que se ejecuta dos veces: contra el sitio real (debe pasar) y contra un
caso violador conocido (debe fallar). Decisiones y alternativas en [research.md](research.md).

## Contexto técnico

**Lenguaje**: TypeScript 6.0.x (no 7: fuera del rango de `eslint-config-next`); Node 24 en CI y
Vercel, 22.19 sirve en local.

**Dependencias**: Next.js 16.5 (App Router), React 19, CSS Modules.

**Almacenamiento**: no aplica.

**Pruebas**: Playwright Test (puertas, E2E y trazabilidad), `@axe-core/playwright`, ESLint 9,
Lighthouse CI, gitleaks 8.30.1 (binario en CI, no es dependencia npm).

**Plataforma**: Vercel; navegadores móviles, referencia 360 px.

**Tipo de proyecto**: sitio web único, sin backend.

**Repositorio**: <https://github.com/Robin-builds/portafolio-rob-dev> (público).

**Rendimiento**: Lighthouse móvil Performance >= 90 (mediana de 3 ejecuciones).

**Restricciones**: repo público; sin secretos ni datos personales.

**Escala**: 2 pantallas (inicio y 404).

## Constitution Check

Constitución v1.0.1. Evaluado antes de la investigación y de nuevo tras el diseño: **pasa**.

| Principio | Cómo lo cubre el plan | Estado |
|-----------|-----------------------|--------|
| I | `scripts/check-spec.ts` en CI | Cumple |
| II | `lib/site.ts`, regla ESLint, escaneo de archivos, E2E y smoke en vista previa | Cumple |
| III | Tipo `Project` + validación al compilar. El link-check se difiere (no hay proyectos) | Cumple |
| IV | `problema`, `solucion`, `resultado` obligatorios y no vacíos | Cumple |
| V | Dependencias justificadas abajo; sin CMS, auth ni BD | Cumple |
| VI | axe, Lighthouse CI y prueba de scroll a 360 px | Cumple |
| VII | gitleaks, `.env*` ignorado; el número publicado es comercial | Cumple |
| VIII | Prueba directa de `lang="es-CL"` en todas las rutas | Cumple |

### Dependencias nuevas (Principio V)

| Dependencia | Requisito que la exige |
|-------------|------------------------|
| `next`, `react`, `react-dom` | FR-001, FR-002 |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | FR-006, FR-007 |
| `eslint`, `eslint-config-next` | FR-003 |
| `@playwright/test` | FR-004, FR-005, FR-011, FR-013, SC-001, SC-003 |
| `@axe-core/playwright` | FR-009 |
| `@lhci/cli` | FR-010 |

No se agrega un segundo ejecutor de pruebas: Playwright Test cubre también las que no usan
navegador.

## Estructura del proyecto

### Documentación

```text
specs/001-puertas-de-calidad/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md
├── contracts/  (site-ui.md, ci-gates.md)
└── tasks.md    (lo crea /speckit-tasks)
```

### Código (raíz del repo)

```text
app/            layout.tsx, page.tsx, not-found.tsx, sitemap.ts
components/     ContactCta.tsx
lib/            site.ts, projects.ts, routes.json
data/           projects.ts
scripts/        check-spec.ts, preview-url.ts
tests/
├── gates/      comprobaciones reutilizables
├── negative/   casos violadores, uno o más por puerta
├── e2e/        sitio real
├── smoke/      vista previa de Vercel
├── repo/       cobertura de casos negativos y trazabilidad
└── fixtures/
.github/workflows/ci.yml
eslint.config.mjs, lighthouserc.cjs, playwright.config.ts, playwright.node.config.ts, playwright.smoke.config.ts,
tsconfig.json, next-env.d.ts
```

**Decisión**: una sola aplicación en la raíz, sin `src/` ni monorepo.

## Riesgos

- **Plan de Vercel**: Hobby es solo para uso no comercial; este sitio es comercial y necesita Pro
  al publicarse. No bloquea el desarrollo de esta feature; la decisión es de Robinson.
- **Las puertas viven en el mismo repo**: un PR puede debilitar `ci.yml` o un test. Queda como
  hueco de nivel 2; se revisa en el diff.
- **Variabilidad de Lighthouse**: se mitiga con 3 ejecuciones y mediana, sobre build local.
- **PR desde un fork**: no recibe secretos, así que el smoke falla. Aceptable con un solo dev.

## Seguimiento de complejidad

Sin violaciones que justificar.
