# Modelo de datos

Sin base de datos: son constantes tipadas en el repo.

## Configuración de marca y contacto (`lib/site.ts`)

| Campo | Regla |
|-------|-------|
| `brand` | Texto no vacío; hoy `<MARCA>` |
| `whatsappNumber` | `^\+569\d{8}$` (FR-015) |
| `contactHref` | Derivado: `https://wa.me/` + número sin `+`. Nunca se escribe a mano |
| `contactLabel` | Texto no vacío del CTA |

Es el único archivo que puede contener datos de contacto (FR-003).

## Proyecto (`lib/projects.ts`, datos en `data/projects.ts`)

| Campo | Tipo | Obligatorio |
|-------|------|-------------|
| `status` | `produccion` \| `beta` \| `prototipo` | Sí |
| `evidence` | `{ kind: 'demo' \| 'repo' \| 'screenshot', url }` | Sí |
| `problema` | texto | Sí |
| `solucion` | texto | Sí |
| `resultado` | texto | Sí |
| `detalleTecnico` | texto | No |

- Un texto obligatorio vacío o solo con espacios es inválido (FR-006).
- `data/projects.ts` parte como lista vacía: no se publica ningún proyecto en esta feature.
- El nombre o identificador del proyecto se define en la spec 002, cuando se muestre.
- No hay transiciones de estado: `status` se edita a mano con su evidencia.
