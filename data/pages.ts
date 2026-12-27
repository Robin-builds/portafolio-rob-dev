/** Páginas interiores: alimentan el menú, los accesos de la portada y los metadatos. */
export const pages = [
  {
    route: '/servicios',
    menu: 'Servicios',
    h1: 'Qué puedo construir para tu negocio',
    title: 'Servicios',
    description: 'Apps para el celular, paneles y sitios web hechos a la medida de cómo trabaja tu negocio.',
    resumen: 'Mira qué problema te puedo resolver.',
  },
  {
    route: '/proyectos',
    menu: 'Proyectos',
    h1: 'Proyectos que puedes revisar',
    title: 'Proyectos',
    description: 'Cada proyecto con su estado real y una prueba que puedes abrir.',
    resumen: 'Revisa lo que ya está funcionando.',
  },
  {
    route: '/como-lo-construyo',
    menu: 'Cómo lo construyo',
    h1: 'Cómo lo construyo',
    title: 'Casos técnicos',
    description: 'Problemas concretos, cómo los resolví y con qué herramientas trabajo.',
    resumen: 'Para quien quiere ver el detalle técnico.',
  },
] as const;
