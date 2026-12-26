# Investigación: decisiones de la feature 002

## Dos CTAs sin debilitar la puerta de la 001 (RF-004, RF-012)
- **Decisión**: el CTA existente (`data-testid="contact-cta"`) pasa del pie fijo a un encabezado
  fijo arriba (`position: sticky`); el cierre lleva un segundo enlace con
  `data-testid="contact-cta-cierre"`.
- **Razón**: la puerta exige exactamente un `contact-cta` visible sin scroll, y sigue cumpliéndose.
  El CTA queda en la zona superior, a un toque en cualquier punto, y sin botones repetidos.
- **Alternativas**: mantener el pie fijo y sumar CTAs arriba y al cierre (tres botones, dos visibles
  a la vez); cambiar la puerta para aceptar varios (la debilita).
- **Costo**: arriba se alcanza peor con el pulgar que abajo. Las anclas necesitan
  `scroll-margin-top`.

## Mensaje prellenado (RF-005)
- **Decisión**: `lib/site.ts` define `contactMessage` y `contactHref` agrega
  `?text=` con `encodeURIComponent`.
- **Razón**: una sola fuente; las pruebas ya comparan contra `site.contactHref`.

## Validación de contenido (RF-002, RF-008, RF-009)
- **Decisión**: `defineHome()` en `lib/home.ts`, con el patrón de `defineProjects()`: lanza error
  por frase de más de 140 caracteres, biografía de más de 120 palabras, campos vacíos, cifra sin
  `fuente` o dígitos en un texto libre. La home lo importa, así que `next build` falla.
- **Razón**: sin librería de esquemas (Principio V).
- **Alternativas**: validar solo en pruebas (no cumple "solo compila").

## Cifras escritas en el marcado (RF-008)
- **Decisión**: además, una puerta de navegador rechaza cualquier dígito visible fuera de un
  elemento `data-cifra`, que solo pinta cifras ya validadas.
- **Razón**: cubre números escritos directamente en un componente.
- **Límite**: no detecta números escritos con palabras.

## Jerga (RF-003)
- **Decisión**: lista en `data/jargon.ts`; la puerta revisa texto visible, `alt`, `aria-label`,
  `title` y meta descripción de toda la página, por palabra completa y sin distinguir mayúsculas.
- **Razón**: revisar toda la página evita olvidar marcar una sección. No hay capa técnica en la home.

## Enlaces de evidencia (RF-007)
- **Decisión**: `scripts/check-links.ts` en un workflow aparte (`links.yml`), por PR y semanal;
  escribe `::warning::` y siempre termina en 0.
- **Razón**: queda fuera de `gates`, así que nunca bloquea.
- **Alternativas**: `continue-on-error` dentro de `ci.yml` (mezcla lo informativo con lo obligatorio).

## Vista previa al compartir (RF-013)
- **Decisión**: `metadata.openGraph` y `app/opengraph-image.tsx` con `ImageResponse` (1200×630).
- **Razón**: texto tomado de la misma fuente que la página, sin mantener un archivo de diseño.
- **Fuente**: `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/opengraph-image.md`.
- **Alternativas**: imagen estática diseñada a mano.
