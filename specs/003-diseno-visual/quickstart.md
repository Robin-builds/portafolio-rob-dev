# Cómo validar la 003

## Preparación

```bash
npm ci
npx playwright install chromium
```

## Puertas

```bash
npm run lint              # incluye colores literales (003-CA-001)
npm run typecheck
npm run test:node         # contraste, casos violadores, trazabilidad (003-CA-003, 009)
npm run build
npm run test:e2e          # red, cuadrícula, respaldo, movimiento, texto, 002 (003-CA-002,004,005,007,008)
npm run test:gate:lighthouse
npm run lighthouse        # ≥ 90 y CLS ≤ 0,1 (003-CA-006)
```

Esperado: todo en verde y ningún test de la 002 modificado (`git diff` sobre
`tests/e2e/home-comercial.spec.ts` vacío).

## Revisión manual

1. **003-CA-010**: con `npm run start`, capturas a 360, 768 y 1280 px; las aprueba Robinson.
2. **003-CA-011**: vista previa de Vercel en Android Chrome e iOS Safari; hacer scroll bajo el
   encabezado y activar "reducir transparencia" en iOS.
3. Revisar que el CSS compilado conserve `-webkit-backdrop-filter`.

## Antes de empezar a implementar

El archivo `tests/fixtures/home-text.txt` se genera con la home **sin rediseñar**: texto visible de
`body` con los espacios normalizados.
