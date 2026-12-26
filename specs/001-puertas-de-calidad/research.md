# Investigación: decisiones de la feature 001

Versiones consultadas en el registro npm el 2026-12-26.

## Sitio y lenguaje
- **Decisión**: Next.js 16.5 App Router, React 19, TypeScript 6.0.x, CSS Modules.
- **Razón**: `eslint-config-next` 16.5 exige TypeScript `<6.1.0`. Menos dependencias que sumar un
  framework de estilos sin diseño definido.
- **Alternativas**: TypeScript 7 (incompatible con el lint); Tailwind (ninguna spec lo exige).

## Lint (FR-003)
- **Decisión**: ESLint 9 con configuración plana (`eslint .`), regla `no-restricted-syntax` sobre
  literales, plantillas y texto JSX; además, un escaneo de texto de `app/`, `components/`,
  `data/`, `lib/` y `public/` para CSS, JSON y otros que ESLint no lee.
- **Razón**: `next lint` ya no existe en Next 16. La constitución pide ESLint; el escaneo cierra lo
  que ESLint no ve.
- **Alternativas**: ESLint 10 (algunos plugins que usa `eslint-config-next` aún no lo declaran).

## Pruebas
- **Decisión**: solo Playwright Test.
- **Razón**: cubre navegador y pruebas de Node con un ejecutor (Principio V).
- **Alternativas**: Vitest más Playwright.

## Validación de proyectos (FR-006, FR-007)
- **Decisión**: tipos en `lib/projects.ts` (`tsc`) más `defineProjects()`, que lanza error ante
  campos vacíos y se ejecuta al compilar porque la página importa `data/projects.ts`.
- **Razón**: TypeScript detecta campos ausentes, pero no cadenas vacías o con solo espacios.
- **Alternativas**: librería de esquemas (dependencia innecesaria para un tipo).

## Lighthouse (FR-010)
- **Decisión**: Lighthouse CI sobre `next start` en CI, 3 ejecuciones, `aggregationMethod: median`,
  `minScore: 0.9`.
- **Razón**: el método por defecto es `optimistic` (toma la mejor ejecución), que debilita la
  puerta. El umbral es inclusivo.
- **Alternativas**: medir la vista previa (más ruido de red y protección de acceso).

## Acceso a la vista previa (FR-005)
- **Decisión**: el job de CI consulta la API de Deployments de GitHub por el SHA del PR hasta
  obtener la URL de Vercel (máximo 10 minutos; si no aparece, falla) y envía el encabezado
  `x-vercel-protection-bypass` con el secreto `VERCEL_AUTOMATION_BYPASS_SECRET`.
- **Razón**: el check queda asociado al PR y puede ser obligatorio. El bypass está disponible en
  todos los planes.
- **Alternativas**: disparar con `deployment_status` (cuesta más exigirlo como check del PR);
  desactivar la protección de vistas previas.
- **Fuente**: <https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation>

## Secretos (FR-012)
- **Decisión**: binario gitleaks 8.30.1 sobre los commits del PR (`base..head`).
- **Razón**: versión fijada y sin licencias de acciones de terceros.
- **Alternativas**: `gitleaks-action`.

## Aplicación de las puertas (FR-014)
- **Decisión**: un job agregador `gates` es el único check obligatorio; la protección de `main`
  exige PR y no permite saltársela.
- **Razón**: agregar una puerta no obliga a reconfigurar GitHub.

## Plan de hosting
- **Hallazgo**: Vercel limita Hobby a uso personal no comercial; el uso comercial requiere Pro o
  Enterprise.
- **Fuente**: <https://vercel.com/docs/limits/fair-use-guidelines>
