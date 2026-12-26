export type ProjectStatus = 'produccion' | 'beta' | 'prototipo';

export type Evidence = { kind: 'demo' | 'repo' | 'screenshot'; url: string };

export type Project = {
  status: ProjectStatus;
  evidence: Evidence;
  problema: string;
  solucion: string;
  resultado: string;
  detalleTecnico?: string;
};

/** Valida al compilar lo que los tipos no detectan: textos vacíos o solo con espacios. */
export function defineProjects(projects: Project[]): Project[] {
  projects.forEach(({ evidence, problema, solucion, resultado }, index) => {
    const required = { 'evidence.url': evidence.url, problema, solucion, resultado };
    for (const [field, value] of Object.entries(required)) {
      if (!value.trim()) throw new Error(`Proyecto ${index + 1}: "${field}" está vacío`);
    }
  });
  return projects;
}
