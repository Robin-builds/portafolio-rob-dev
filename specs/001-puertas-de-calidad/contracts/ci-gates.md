# Contrato de interfaz: puertas de CI

Disparador: todo PR hacia `main`, sin filtros por ruta. Cada script termina con código 0 (pasa) o
distinto de 0 (bloquea) e indica el archivo o la ruta que falla.

| Job | Verifica | Requisitos |
|-----|----------|------------|
| `static` | spec de la rama, lint, escaneo de contacto, `tsc`, casos negativos sin navegador, trazabilidad | FR-003, 006, 007, 008, 015; SC-001, 003 |
| `e2e` | build, pruebas sobre el sitio local y casos negativos con navegador | FR-002, 004, 009, 011, 013; SC-002, 004 |
| `lighthouse` | Performance móvil | FR-010 |
| `secrets` | gitleaks sobre los commits del PR y su caso negativo | FR-012 |
| `preview-smoke` | CTA en la vista previa de Vercel | FR-001, 005 |
| `gates` | falla si cualquiera de los anteriores no terminó en éxito | FR-014 |

`gates` usa `if: always()` y es el único check obligatorio en la protección de `main`.

Secreto requerido: `VERCEL_AUTOMATION_BYPASS_SECRET`.

## Casos negativos

Cada caso corre en el job que tiene su herramienta: navegador en `e2e`, gitleaks en `secrets`,
Lighthouse CI en `lighthouse` y el resto en `static`. El sufijo del archivo decide dónde corre:
`.browser`, `.node`, `.lighthouse` o `.secrets`.

| Requisito | Caso violador |
|-----------|---------------|
| FR-003 | literal de contacto en un componente y en un CSS, también con espacios, guiones o sin `+` |
| FR-004 | página sin CTA y página con `href` distinto |
| FR-005 | smoke contra una página de prueba con CTA incorrecto |
| FR-006 | proyecto sin un campo (`tsc`) y con un campo vacío (validación) |
| FR-007 | `status` no permitido |
| FR-008 | rama `999-x` sin spec |
| FR-009 | imagen sin texto alternativo |
| FR-010 | reporte con 0,89 falla; con 0,90 pasa |
| FR-011 | elemento de 500 px de ancho |
| FR-012 | token falso generado durante la prueba, nunca commiteado |
| FR-013 | `lang="es"` |
| FR-015 | número sin el 9 |

Los literales prohibidos de los casos negativos se arman en tiempo de ejecución para no activar las
propias puertas.
