# Modelo de datos: Home comercial

## Sitio (`lib/site.ts`)

| Campo | Regla |
|-------|-------|
| `brand` | nombre personal hasta definir la marca |
| `whatsappNumber` | `+569` y 8 dígitos (FR-015) |
| `contactMessage` | no vacío |
| `contactHref` | derivado de número y mensaje |
| `contactLabel` | no vacío |
| `profiles.github`, `profiles.linkedin` | URL `https` |

## Contenido de la home (`data/home.ts`, validado por `defineHome`)

| Campo | Regla |
|-------|-------|
| `titular` | no vacío |
| `audiencia` | no vacío; dice para quién es (historia 1) |
| `descripcion` | no vacía; se usa en meta y Open Graph |
| `servicios[]` | `nombre`, `problema` (<= 140 caracteres); al menos 1 |
| `cifras[]` | `valor`, `etiqueta`, `fuente`; todas no vacías; puede estar vacía |
| `quienSoy.texto` | no vacío; <= 120 palabras |

Ningún texto libre admite dígitos; los números van en `cifras`.

## Proyecto (`lib/projects.ts`, datos en `data/projects.ts`)

| Campo | Regla |
|-------|-------|
| `nombre` | no vacío (nuevo) |
| `status` | `produccion`, `beta` o `prototipo` |
| `evidence` | por plataforma: `android?`, `web?`; al menos una; cada una con `kind` y `url` |
| `problema`, `solucion`, `resultado` | no vacíos |
| `detalleTecnico` | opcional; no se muestra en la home |

Los textos no admiten dígitos. La home exige exactamente un proyecto.

## Jerga (`data/jargon.ts`)

Lista de términos. Inicial: Kotlin, Compose, Hilt, MVVM, Room, Next.js, Supabase, Postgres, API.

No hay cambios de estado ni persistencia.
