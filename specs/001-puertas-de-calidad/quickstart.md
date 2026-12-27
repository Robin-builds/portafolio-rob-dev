# Guía de validación

## Requisitos previos (Robinson)

1. Hecho: repo público <https://github.com/Robin-builds/portafolio-rob-dev>, con la constitución y las
   specs en `main`.
2. Proyecto en Vercel conectado al repo (ver el riesgo sobre el plan en [plan.md](plan.md)).
3. Protection Bypass for Automation activado en Vercel y su valor guardado en GitHub como
   `VERCEL_AUTOMATION_BYPASS_SECRET`.
4. Número comercial de WhatsApp completo para `lib/site.ts`.

## En local

```bash
npm ci
npx playwright install chromium
npm run lint
npm run typecheck
npm run build
npm test
npm run lighthouse
```

Esperado: todo termina en código 0. El caso de gitleaks se omite si el binario no está instalado;
en CI es obligatorio. Los nombres de estos scripts se crean en la implementación.

## En GitHub

1. Abrir el PR de `001-puertas-de-calidad`: aparecen los jobs de
   [ci-gates.md](contracts/ci-gates.md) y la URL de vista previa; todo en verde.
2. Activar la protección de `main`: exigir PR y el check `gates`, sin excepciones para el dueño.
3. **SC-005 (una vez)**: abrir un PR de prueba con `lang="es"`, confirmar que GitHub impide el
   merge y cerrarlo sin mergear.
