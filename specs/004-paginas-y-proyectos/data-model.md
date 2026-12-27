# Modelo de datos: feature 004

Todo vive en archivos del repositorio y se valida al compilar.

## Página (`data/pages.ts`)

| Campo | Regla |
|---|---|
| `route` | `/servicios`, `/proyectos` o `/como-lo-construyo`; está en `lib/routes.json` |
| `menu` | Texto del menú; también es el texto del acceso en la portada |
| `h1`, `title`, `description` | No vacíos y distintos entre páginas |
| `resumen` | Frase del acceso en la portada; sin jerga y distinta de todo párrafo interior |

## Proyecto (`data/projects.ts`)

Campos actuales (`nombre`, `status`, `evidence`, `problema`, `solucion`, `resultado`,
`detalleTecnico?`). Reglas nuevas:

- La lista no está vacía.
- `nombre` único.
- `Evidence` es una unión:
  - `{ kind: 'demo' | 'repo'; url }`
  - `{ kind: 'screenshot'; url: '/…'; alt }`, con `alt` no vacío y archivo existente en `public/`.
- Etiquetas de estado: `produccion` "En producción", `beta` "En beta", `prototipo` "Prototipo".

Las claves de evidencia siguen siendo `android` y `web`, con al menos una.

## Caso técnico (`data/cases.ts`)

| Campo | Regla |
|---|---|
| `area` | `'android' \| 'datos' \| 'panel' \| 'pagos'` |
| `problema` | No vacío, ≤ 140 caracteres, sin dígitos |
| `solucion` | No vacía, ≤ 200 caracteres, sin dígitos |
| `proyecto` | Coincide con el `nombre` de un proyecto publicado |

Cada una de las cuatro áreas tiene al menos un caso. Etiquetas: "App Android", "Base de datos",
"Panel web", "Sitio con pagos". El estado mostrado sale del proyecto; no se repite en el caso.

## Herramienta (`data/cases.ts`)

Unión cerrada: Android Studio, Kotlin, Jetpack Compose, MVVM, Room, corrutinas, PostgreSQL,
Supabase, Git, Next.js, Vercel, Fintoc. La lista no está vacía ni tiene repetidos.
