import { defineHome } from '../lib/home.ts';

export const home = defineHome({
  titular: 'Apps, webs y sistemas a medida para tu negocio',
  audiencia: 'Para pymes chilenas que quieren ordenar cómo trabajan.',
  descripcion: 'Apps Android, paneles web y sitios para pymes chilenas. Cotiza por WhatsApp.',
  servicios: [
    {
      nombre: 'App Android a medida',
      problema: 'Tu equipo anota en papel y la información llega tarde. Registran todo desde el celular, en el momento.',
    },
    {
      nombre: 'Panel web de administración',
      problema: 'Los datos están repartidos en planillas. Ves tu negocio ordenado en un solo lugar.',
    },
    {
      nombre: 'Sitio web para tu pyme',
      problema: 'Quien te busca no sabe qué vendes. Tu negocio se entiende y te contactan fácil.',
    },
  ],
  cifras: [],
  quienSoy: {
    texto:
      'Soy Robinson Alexis y trabajo desde Chile. Combino experiencia comercial y técnica: primero escucho cómo funciona tu negocio y después construyo lo que necesitas. Hablas directo conmigo, en palabras simples, desde la primera conversación hasta que lo estás usando.',
  },
});
