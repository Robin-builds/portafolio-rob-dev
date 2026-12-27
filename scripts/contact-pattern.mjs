// Patrón único de datos de contacto, usado por ESLint y por el escaneo de archivos.
export const CONTACT_PATTERN = [
  'wa\\.me',
  'api\\.whatsapp\\.com',
  '\\bwhatsapp:',
  '\\btel:',
  '\\bmailto:',
  '\\+?56[\\s.-]*9(?:[\\s.-]*\\d){8}',
].join('|');
