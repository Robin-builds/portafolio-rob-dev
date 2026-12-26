// Única fuente de marca y contacto. Ningún otro archivo puede escribir datos de contacto.
const brand = '<MARCA>';
const whatsappNumber = '+56957596588';

export const site = {
  brand,
  whatsappNumber,
  contactHref: `https://wa.me/${whatsappNumber.slice(1)}`,
  contactLabel: 'Escríbeme por WhatsApp',
} as const;
