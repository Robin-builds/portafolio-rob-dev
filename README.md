# Sitio web comercial

Sitio para pymes chilenas, construido con Spec-Driven Development. Reglas del proyecto en
[la constitución](.specify/memory/constitution.md); feature actual en
[specs/001-puertas-de-calidad](specs/001-puertas-de-calidad/quickstart.md).

## En local

```bash
npm ci
npx playwright install chromium
npm run lint
npm run typecheck
npm run build
npm test
npm run test:gate:lighthouse
npm run lighthouse
npm run test:gate:secrets   # se omite si gitleaks no está instalado
```

Cada PR hacia `main` corre las puertas de `.github/workflows/ci.yml`. El check obligatorio es
`gates`.
