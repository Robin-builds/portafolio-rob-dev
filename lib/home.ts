export type Service = { nombre: string; problema: string };

/** Toda cifra que se muestre declara de dónde sale. */
export type Figure = { valor: string; etiqueta: string; fuente: string };

export type HomeContent = {
  titular: string;
  audiencia: string;
  descripcion: string;
  servicios: Service[];
  cifras: Figure[];
  quienSoy: { texto: string };
};

const MAX_PROBLEM_CHARS = 140;
const MAX_BIO_WORDS = 120;

const fail = (field: string, reason: string): never => {
  throw new Error(`Contenido de la home: "${field}" ${reason}`);
};

function freeText(field: string, value: string): void {
  if (!value.trim()) fail(field, 'está vacío');
  if (/\d/.test(value)) fail(field, 'lleva una cifra; va en "cifras" con su fuente');
}

export function defineHome(content: HomeContent): HomeContent {
  const { titular, audiencia, descripcion, servicios, cifras, quienSoy } = content;
  for (const [field, value] of Object.entries({ titular, audiencia, descripcion })) freeText(field, value);

  if (servicios.length === 0) fail('servicios', 'no tiene elementos');
  for (const { nombre, problema } of servicios) {
    freeText('servicios.nombre', nombre);
    freeText('servicios.problema', problema);
    if (problema.length > MAX_PROBLEM_CHARS) fail('servicios.problema', `supera ${MAX_PROBLEM_CHARS} caracteres`);
  }

  for (const figure of cifras) {
    for (const [field, value] of Object.entries(figure)) {
      if (!value.trim()) fail(`cifras.${field}`, 'está vacío');
    }
  }

  freeText('quienSoy.texto', quienSoy.texto);
  if (quienSoy.texto.trim().split(/\s+/).length > MAX_BIO_WORDS) {
    fail('quienSoy.texto', `supera ${MAX_BIO_WORDS} palabras`);
  }
  return content;
}
