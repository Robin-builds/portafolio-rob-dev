# Contrato de interfaz: sitio

## Rutas

| Ruta | Estado HTTP | En sitemap |
|------|-------------|------------|
| `/` | 200 | Sí |
| cualquier ruta inexistente | 404 | No (se prueba con una ruta ficticia) |

Toda `app/**/page.tsx` debe figurar en `app/sitemap.ts`; una prueba lo verifica para que ninguna
ruta escape de las puertas.

## Documento

- `<html lang="es-CL">` en todas las rutas.

## CTA de contacto

- Se define en el layout, por lo que aparece en todas las rutas, incluida la 404.
- Es un enlace con `data-testid="contact-cta"` y texto accesible.
- `href` idéntico a `site.contactHref`.
- Visible sin hacer scroll en un viewport de 360 px, completo dentro del ancho.

`sitemap.ts` existe para alimentar las puertas; optimizar SEO sigue fuera de alcance.
