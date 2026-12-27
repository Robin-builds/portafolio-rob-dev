import type { Project } from './projects.ts';

export type Area = 'android' | 'datos' | 'panel' | 'pagos';

export const AREA_LABELS: Record<Area, string> = {
  android: 'App Android',
  datos: 'Base de datos',
  panel: 'Panel web',
  pagos: 'Sitio con pagos',
};

export type Tool =
  | 'Android Studio'
  | 'Kotlin'
  | 'Jetpack Compose'
  | 'MVVM'
  | 'Room'
  | 'corrutinas'
  | 'PostgreSQL'
  | 'Supabase'
  | 'Git'
  | 'Next.js'
  | 'Vercel'
  | 'Fintoc';

export type TechCase = { area: Area; problema: string; solucion: string; proyecto: string };

const MAX_CHARS = { problema: 140, solucion: 200 };

export function defineCases(cases: TechCase[], projects: Project[]): TechCase[] {
  cases.forEach((entry, index) => {
    const fail = (field: string, reason: string) => {
      throw new Error(`Caso ${index + 1}: "${field}" ${reason}`);
    };
    for (const field of ['problema', 'solucion'] as const) {
      const value = entry[field];
      if (!value.trim()) fail(field, 'está vacío');
      if (/\d/.test(value)) fail(field, 'lleva una cifra sin fuente');
      if (value.length > MAX_CHARS[field]) fail(field, `supera ${MAX_CHARS[field]} caracteres`);
    }
    if (!projects.some(({ nombre }) => nombre === entry.proyecto)) fail('proyecto', 'no está en la lista de proyectos');
  });

  const empty = (Object.keys(AREA_LABELS) as Area[]).find((area) => !cases.some((entry) => entry.area === area));
  if (empty) throw new Error(`Casos: el área "${empty}" no tiene ninguno`);
  return cases;
}

export function defineTools(tools: Tool[]): Tool[] {
  if (tools.length === 0) throw new Error('Herramientas: la lista está vacía');
  if (new Set(tools).size !== tools.length) throw new Error('Herramientas: hay una repetida');
  return tools;
}
