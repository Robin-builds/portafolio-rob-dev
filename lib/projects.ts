import { existsSync } from 'node:fs';
import path from 'node:path';

export type ProjectStatus = 'produccion' | 'beta' | 'prototipo';

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  produccion: 'En producción',
  beta: 'En beta',
  prototipo: 'Prototipo',
};

/** Una captura es un archivo del propio sitio, bajo public/. */
export type Evidence =
  | { kind: 'demo' | 'repo'; url: string }
  | { kind: 'screenshot'; url: `/${string}`; alt: string };

/** Una evidencia por plataforma declarada; al menos una. */
export type PlatformEvidence =
  | { android: Evidence; web?: Evidence }
  | { android?: Evidence; web: Evidence };

export type Project = {
  nombre: string;
  status: ProjectStatus;
  evidence: PlatformEvidence;
  problema: string;
  solucion: string;
  resultado: string;
  detalleTecnico?: string;
};

/** Valida al compilar lo que los tipos no detectan: textos vacíos o cifras sin fuente. */
export function defineProjects(projects: Project[], publicDir = 'public'): Project[] {
  if (projects.length === 0) throw new Error('Proyectos: la lista está vacía');
  const names = projects.map(({ nombre }) => nombre.trim());
  const repeated = names.find((name, index) => names.indexOf(name) !== index);
  if (repeated !== undefined) throw new Error(`Proyectos: nombre repetido "${repeated}"`);

  projects.forEach(({ nombre, evidence, problema, solucion, resultado }, index) => {
    const fail = (field: string, reason: string) => {
      throw new Error(`Proyecto ${index + 1}: "${field}" ${reason}`);
    };
    for (const [field, value] of Object.entries({ nombre, problema, solucion, resultado })) {
      if (!value.trim()) fail(field, 'está vacío');
      if (/\d/.test(value)) fail(field, 'lleva una cifra sin fuente');
    }
    for (const [platform, proof] of Object.entries(evidence)) {
      if (!proof.url.trim()) fail(`evidence.${platform}.url`, 'está vacío');
      if (proof.kind !== 'screenshot') continue;
      if (!proof.alt.trim()) fail(`evidence.${platform}.alt`, 'está vacío');
      if (!existsSync(path.join(/*turbopackIgnore: true*/ process.cwd(), publicDir, proof.url))) fail(`evidence.${platform}.url`, 'apunta a una captura que no existe');
    }
  });
  return projects;
}
