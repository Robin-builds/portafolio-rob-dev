import { defineProjects } from '../lib/projects.ts';

export const projects = defineProjects([
  {
    nombre: 'Almaceo',
    status: 'produccion',
    evidence: {
      android: { kind: 'demo', url: 'https://play.google.com/store/apps/details?id=cl.storeflow.app' },
      web: { kind: 'demo', url: 'https://almaceo.cl/' },
    },
    problema: 'El stock se lleva de memoria, en planillas o en un cuaderno, y el quiebre se descubre cuando el cliente pide.',
    solucion: 'Una app para registrar cada entrada y salida desde el celular, incluso sin internet, con versión web.',
    resultado: 'El negocio sabe qué tiene y en qué bodega, con un historial de movimientos que no se edita ni se borra.',
  },
]);
