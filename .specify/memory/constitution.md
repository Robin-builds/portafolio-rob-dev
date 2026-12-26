# Constitución — Sitio web comercial de <MARCA> (portafolio rehecho)

Modo: greenfield. Propietario: Robinson (proyecto de un solo dev).

`<MARCA>` es un placeholder: el nombre comercial y el dominio aún no están definidos. Todo cambio
de marca ocurre en un solo archivo (ver Principio II).

## Fallo capital

El sitio existe para que un cliente pyme chilena te contacte y confíe en lo que ve. Hay dos fallos
que no se pueden permitir en producción:

1. **Un visitante interesado no tiene cómo contactarte** (link roto, número equivocado, CTA ausente
   en una ruta) y nadie se entera.
2. **Se publica algo que no es verificable** (proyecto sin demo ni evidencia, cifra inventada, un
   prototipo presentado como producto).

Ambos se hacen imposibles por construcción, no por cuidado.

## Principios

### I. Spec primero

Comportamiento sin spec es un defecto.

**Cómo se hace cumplir**: check en CI: la rama `NNN-*` DEBE tener `specs/NNN-*/spec.md`.
*(nivel 3 objetivo)*

### II. El visitante siempre puede contactarte (NO NEGOCIABLE)

El visitante DEBE tener cómo contactarte.

**Cómo se hace cumplir** *(nivel 3 objetivo)*:

- Marca, canal de contacto y número viven en un solo archivo (`lib/site.ts`).
- Una regla ESLint (`no-restricted-syntax`) prohíbe literales de contacto fuera de ese archivo.
- Un test E2E en CI recorre todas las rutas del sitemap y exige el CTA visible en un viewport de
  360 px con `href` igual al valor de `site.ts`.
- Un smoke test del mismo CTA corre contra la URL de vista previa del PR en Vercel; si falla, el
  merge se bloquea (y con él, la promoción a producción).

### III. Nada se publica sin evidencia (NO NEGOCIABLE)

Cada proyecto DEBE declarar su estado real: `produccion`, `beta` o `prototipo`.

**Cómo se hace cumplir**:

- El tipo `Project` en TypeScript exige `evidence` (URL de demo, repo o screenshot real) y
  `status`; el build falla si falta (`tsc`). *(presencia: nivel 3)*
- Un link-check semanal en CI avisa si una evidencia deja de responder.
  *(vigencia: nivel 3 informativo, no bloquea merge)*

### IV. Primero el lenguaje del cliente, luego el detalle técnico

Cada caso DEBE contar problema → solución → resultado; los desafíos técnicos y aprendizajes van en
una segunda capa opcional.

**Cómo se hace cumplir**: el tipo `Project` exige `problema`, `solucion` y `resultado`;
`detalleTecnico` es opcional. *(nivel 3 objetivo)*

### V. Simplicidad y cero alcance fantasma

Sin CMS, auth, BD ni dependencia que ninguna spec exija.

**Cómo se hace cumplir**: toda dependencia nueva se justifica en la sección *Constitution Check* de
`plan.md`. *(nivel 2; sin verificación mecánica)*

### VI. Rápido y accesible en móvil

El tráfico llega por celular y por WhatsApp.

**Cómo se hace cumplir** *(nivel 3 objetivo)*:

- axe-core en CI sin violaciones `serious`/`critical`.
- Lighthouse CI en móvil con umbral inicial de Performance ≥ 90 (ajustable por spec).
- 360 px sin scroll horizontal.

### VII. Sin secretos ni datos personales en el repo

El repo NO DEBE contener secretos ni datos personales.

**Cómo se hace cumplir**: gitleaks en CI; `.env*` en `.gitignore`; solo claves públicas
(publishable) en el cliente. *(nivel 3 objetivo)*

### VIII. El sitio y las specs van en español de Chile

**Cómo se hace cumplir**:

- Un test directo exige `<html lang="es-CL">` (axe solo comprueba que el atributo exista y sea
  válido, no su valor). *(atributo: nivel 3 objetivo)*
- El idioma del contenido se verifica en revisión. *(contenido: nivel 1)*

## Puertas de calidad previas al merge

Para mergear a `main` DEBEN pasar:

- check de spec (I)
- lint (II)
- `tsc` (III, IV)
- tests E2E (II)
- axe + Lighthouse CI (VI)
- gitleaks (VII)

Vercel despliega el preview y el smoke test del CTA corre sobre él.

## Deuda de enforcement (declarada)

Hoy el repo no existe, así que **todos los mecanismos de nivel 3 son objetivo, no realidad**. La
primera spec del proyecto DEBE ser *"puertas de calidad"*: crear el pipeline de CI con los checks
de arriba antes de construir páginas.

- Principio V: nivel 2 hasta que haya una forma barata de verificarlo (por ejemplo, revisar el diff
  de `package.json` en el PR).
- Principio VIII: el atributo `lang` es nivel 3 objetivo; el idioma del contenido queda en nivel 1
  porque automatizarlo cuesta más de lo que vale.
- Link-check de evidencia (III): informativo, no bloquea merge, para no frenar el trabajo por un
  sitio ajeno caído.

## Gobernanza

Versionado SemVer. MAJOR: se cambia o quita un principio. MINOR: se agrega un principio o una puerta
de calidad. PATCH: aclaraciones.

| Versión | Fecha      | Cambio |
|---------|------------|--------|
| 1.0.0   | 2026-11-15 | Versión inicial. |
| 1.0.1   | 2026-12-26 | Aclaraciones: el smoke del CTA bloquea el merge sobre la vista previa del PR (no la promoción); `lang="es-CL"` se verifica con test directo, no con axe. |

**Version**: 1.0.1 | **Ratified**: 2026-11-15 | **Last Amended**: 2026-12-26
