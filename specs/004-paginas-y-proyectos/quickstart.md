# Cómo validar la feature 004

```powershell
npm ci
npm run lint
npm run typecheck
npm run build
npm test
npm run lighthouse
```

Todo debe terminar en 0. Lighthouse recorre las cuatro rutas.

## A mano

| Paso | Resultado esperado | Criterio |
|---|---|---|
| Tocar cada opción del menú | Dirección y título distintos; la actual marcada | 004-CA-001 |
| Tocar la marca en una página interior | Vuelve a la portada | 004-RF-003 |
| Quitar `evidence` de un proyecto y compilar | Falla (luego revertir) | 004-CA-003 |
| Leer los cuatro casos | Ciertos, defendibles y sin nada sensible | 004-CA-008 |
| Ver las cuatro páginas a 360 y 1280 px | Aprobación visual | 004-CA-009 |
| Mostrar el sitio a 2 personas | Cada una dice qué sabe hacer Robinson | 004-CA-010 |

Reglas de datos en [data-model.md](data-model.md); estructura de página en
[contracts/site-ui.md](contracts/site-ui.md).
