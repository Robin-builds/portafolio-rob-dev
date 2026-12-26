# Validación de la feature 002

## Requisitos

Node 24 (22.19 sirve en local), `npm ci` y `npx playwright install chromium`.

## Puertas

```bash
npm run lint && npm run typecheck && npm run test:node
npm run build && npm run test:e2e
npm run lighthouse
node scripts/check-links.ts
```

Esperado: todo en verde; el último comando solo informa (ver [ci-gates.md](contracts/ci-gates.md)).

## Revisión manual

1. `npm run dev` y abrir en 360×640: se ve titular y botón de WhatsApp sin scroll.
2. Tocar ambos CTAs en un celular: WhatsApp abre con el número y el mensaje.
3. Abrir cada evidencia y los perfiles.
4. **002-CA-008**: mostrar la home 5 s a 3 personas ajenas a tecnología y preguntar qué ofrece y para
   quién; al menos 2 de 3 responden bien.
5. Tras publicar en producción, enviar la URL por WhatsApp y revisar la vista previa.
