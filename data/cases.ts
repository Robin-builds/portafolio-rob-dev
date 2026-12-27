import { defineCases, defineTools } from '../lib/cases.ts';
import { projects } from './projects.ts';

// Describen la protección, nunca una falla pasada (004-RF-011).
export const cases = defineCases(
  [
    {
      area: 'android',
      problema: 'En la bodega la señal falla y no se puede dejar de registrar.',
      solucion: 'Cada cambio se guarda primero en el teléfono y queda en una cola que se sube sola cuando vuelve la conexión.',
      proyecto: 'Almaceo',
    },
    {
      area: 'datos',
      problema: 'Un historial de stock que se puede corregir a mano deja de servir para saber qué pasó.',
      solucion: 'La propia base de datos rechaza editar o borrar un movimiento; los errores se corrigen registrando un ajuste nuevo.',
      proyecto: 'Almaceo',
    },
    {
      area: 'panel',
      problema: 'Cargar el inventario inicial producto por producto toma demasiado y puede quedar a medias.',
      solucion: 'El panel carga muchos productos de una vez, en una sola operación: se crean todos o no se crea ninguno.',
      proyecto: 'Almaceo',
    },
    {
      area: 'pagos',
      problema: 'Un aviso de pago puede llegar repetido o venir de alguien que no es el proveedor.',
      solucion: 'El sitio verifica la firma de cada aviso antes de tocar datos y procesa cada uno una sola vez.',
      proyecto: 'Almaceo',
    },
  ],
  projects,
);

export const tools = defineTools([
  'Android Studio',
  'Kotlin',
  'Jetpack Compose',
  'MVVM',
  'Room',
  'corrutinas',
  'PostgreSQL',
  'Supabase',
  'Git',
  'Next.js',
  'Vercel',
  'Fintoc',
]);
