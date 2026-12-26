# Contrato de interfaz: home

## Estructura

| Zona | Ancla | Contenido |
|------|-------|-----------|
| Encabezado (todas las rutas) | — | marca, CTA `contact-cta`, navegación a las anclas en la home |
| Titular | — | `h1` y para quién es |
| Servicios | `#servicios` | nombre y problema de cada uno |
| Proyecto | `#proyecto` | nombre, estado, problema, solución, resultado, evidencia por plataforma |
| Quién soy | `#quien-soy` | texto, cifras, GitHub y LinkedIn |
| Cierre | `#contacto` | CTA `contact-cta-cierre` |

## Reglas

- A 360×640, sin scroll: para quién es, `h1` completo bajo el encabezado y CTA visible.
- Exactamente un `contact-cta` y un `contact-cta-cierre`; ambos con `href` = `site.contactHref`.
- Evidencias y perfiles: `target="_blank"` y `rel="noopener noreferrer"`.
- Todo `href="#..."` tiene un elemento con ese `id`; toda ruta interna responde 200.
- Cada enlace de navegación y cada `nav` tienen nombre accesible.
- Los dígitos visibles solo aparecen dentro de `data-cifra`.
- El estado se muestra en lenguaje de cliente: "En producción", "En beta" o "Prototipo".
- En la 404 el encabezado muestra marca y CTA, sin anclas rotas.

## Metadatos

`title`, `description`, `og:title`, `og:description` y `og:image`, todos no vacíos.
