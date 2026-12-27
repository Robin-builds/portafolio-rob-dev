# Contrato de interfaz: feature 004

## Todas las páginas

- Encabezado: la marca es un enlace a `/`; CTA `data-testid="contact-cta"`.
- `<nav aria-label="Secciones">`: Servicios, Proyectos, Cómo lo construyo. Solo la opción de la
  página actual lleva `aria-current="page"` (ninguna en `/` ni en la 404) y se distingue a la vista.
- Un solo `h1`. Cierre `#contacto` con `data-testid="contact-cta-cierre"` como último hijo de `main`.

## Rutas

| Ruta | Tarjetas, en orden (`id`) | Superficies con el encabezado |
|---|---|---|
| `/` | `oferta`, `paginas`, `quien-soy`, `contacto` | 5 |
| `/servicios` | `intro`, `servicios`, `contacto` | 4 |
| `/proyectos` | `intro`, `proyectos`, `contacto` | 4 |
| `/como-lo-construyo` | `intro`, `casos`, `herramientas`, `contacto` | 5 |

## Selectores que usan las pruebas

- `#paginas a`: tres accesos, uno por página interior.
- `#proyectos article`: uno por proyecto, con `h3`, estado, `dl` y enlaces o capturas.
- `#casos article[data-area]`: `h3` con el área, `dl` con problema y solución, proyecto y estado.
- `#herramientas li`: una por herramienta.
