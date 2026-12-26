# Contrato de interfaz: puertas

Las puertas de la 001 no cambian y `gates` sigue siendo el único check obligatorio. Las pruebas
nuevas corren en los jobs existentes según el sufijo del archivo.

| Requisito | Job | Comprueba | Caso violador |
|-----------|-----|-----------|---------------|
| RF-001 | `e2e` | `h1` y CTA dentro de 360×640 | — |
| RF-002 | `static` | frase <= 140 | 141 caracteres |
| RF-003 | `e2e` | sin jerga en la página | página con "Supabase" |
| RF-004, 005 | `e2e` | dos CTAs con el `href` configurado | — |
| RF-006 | `static`, `e2e` | un proyecto completo y visible | plataforma sin URL |
| RF-007 | `static` (prueba) | el script reporta un enlace caído y termina en 0 | servidor local con 404 |
| RF-008 | `static`, `e2e` | cifra con `fuente`; sin dígitos sueltos | cifra sin fuente; dígito suelto |
| RF-009 | `static`, `e2e` | <= 120 palabras | 121 palabras |
| RF-010 | `e2e` | destino, pestaña nueva y `rel` | — |
| RF-011 | `e2e` | anclas, rutas y nombres accesibles | ancla inexistente; enlace sin nombre |
| RF-012 | `static` | no hay `test.skip`, `fixme` ni `only` en `tests/` | — |
| RF-013 | `e2e` | metadatos no vacíos e imagen que responde 200 | — |

Además:

- `static` falla si queda un valor de relleno (`PENDIENTE`, `example.com`) en `lib/` o `data/`.
- `traceability-002.spec.ts` falla si algún `002-RF-xxx` no tiene prueba con su ID (002-CA-007).
- Workflow `links` (informativo, fuera de `gates`): `pull_request` y semanal.
