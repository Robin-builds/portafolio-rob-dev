export type ProjectStatus = 'produccion' | 'beta' | 'prototipo';

export type Evidence = { kind: 'demo' | 'repo' | 'screenshot'; url: string };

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
export function defineProjects(projects: Project[]): Project[] {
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
    }
  });
  return projects;
}
