export type Idioma = 'en' | 'es';

export type Caso = 'vera' | 'criba' | 'foja' | 'cryptomind' | 'futbot' | 'hojaldre' | 'duelo';
export type Otro = 'mic-check' | 'cloud-commerce';
export type Proyecto = Caso | Otro;

export interface Enlace {
  url: string;
  // Archivo que demuestra que ya está publicado, para sitios que responden 200 a cualquier ruta
  prueba?: { url: string; tipo: string };
}

export type ClaseEnlace = 'demo' | 'codigo' | 'caso' | 'informe';
export type Enlaces = Partial<Record<ClaseEnlace, Enlace>>;

export interface TextosCaso {
  nombre: string;
  tipo: string;
  problema: string;
  solucion: string;
  resultado: string;
  nota?: string;
}

// En los textos, [[...]] se marca en amarillo y {vera} pone la cita a ese caso
export interface Textos {
  idioma: Idioma;
  titulo: string;
  descripcion: string;
  saltar: string;
  navegacion: string;
  secciones: { trabajo: string; experiencia: string; contacto: string };
  otroIdioma: { nombre: string; etiqueta: string };
  tema: string;
  linea: string;
  encabezado: string;
  entrada: string;
  fuentes: string;
  datos: [string, string][];
  cv: { bajar: string; otro: string };
  escribir: string;
  trabajo: string;
  etiquetas: { problema: string; solucion: string; resultado: string; hechoCon: string };
  enlaces: Record<ClaseEnlace, string>;
  sinPublicar: string;
  casos: Record<Caso, TextosCaso>;
  piezas: {
    vera: {
      pregunta: string;
      respuesta: string;
      fuente: string;
      sinRespuesta: string;
      pie: string;
      // La demo contesta en español; en la página en inglés va también la traducción
      traducciones?: Record<'pregunta' | 'respuesta' | 'sinPregunta' | 'sinRespuesta', string>;
    };
    criba: { alt: string; pie: string; titulo: string; dijo: string; decia: string; filas: [string, string][] };
    foja: { factura: string; altFactura: string; revision: string; altRevision: string; pie: string };
    cryptomind: {
      antes: string;
      senal: string;
      mercado: string;
      despues: string;
      prometido: (porcentaje: number) => string;
      ayuda: string;
      columnas: [string, string];
      app: string;
      alt: string;
      pie: string;
    };
    futbot: {
      pregunta: string;
      consulta: string;
      columnas: [string, string];
      respuesta: string;
      sinDatos: string;
      pie: string;
    };
    hojaldre: { cuadricula: string; formula: string; alt: string; pie: string };
    duelo: { dibuja: string; adivina: string; pie: string };
  };
  otros: { titulo: string; lista: Record<Otro, { nombre: string; texto: string }> };
  experiencia: { fecha: string; titulo: string; lugar: string; texto: string }[];
  herramientas: { titulo: string; grupos: [string, string][] };
  contacto: { titulo: string; texto: string };
  noExiste: { titulo: string; texto: string; volver: string };
}
