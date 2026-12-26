// Única fuente de marca y contacto. Ningún otro archivo puede escribir datos de contacto.
const brand = 'Robinson Alexis';
const whatsappNumber = '+56957596588';
const contactMessage = 'Hola Robinson, quiero cotizar un proyecto para mi negocio.';

export const site = {
  brand,
  whatsappNumber,
  contactMessage,
  contactHref: `https://wa.me/${whatsappNumber.slice(1)}?text=${encodeURIComponent(contactMessage)}`,
  contactLabel: 'Escríbeme por WhatsApp',
  profiles: {
    github: 'https://github.com/Robin-builds',
    linkedin: 'https://www.linkedin.com/in/robinson-arriagada-14188b44',
  },
} as const;
