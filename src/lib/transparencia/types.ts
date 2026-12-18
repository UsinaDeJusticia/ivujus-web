// Modelo de datos de la sección Transparencia (informes anuales del IVUJUS).
//
// Pensado para alojar un informe por año. Para publicar el informe de un año
// nuevo (2027, 2028, …) alcanza con:
//   1. Agregar el objeto `InformeAnual` en es.ts, en.ts y fr.ts (misma forma
//      en los tres idiomas; TypeScript y `bun run check:i18n` lo verifican).
//   2. Si hay descarga, dejar el PDF en public/documentos/.
// La ruta /[locale]/transparencia/[slug], el índice, el sitemap y llms.txt se
// arman solos a partir de esta lista.
//
// Las secciones son una lista de bloques tipados (`SeccionInforme`) en vez de
// campos fijos, así un informe futuro puede tener otras secciones, otro orden
// u otro tipo de bloque sin cambiar la estructura de datos. Si hace falta un
// tipo de bloque nuevo, se suma a la unión y a su componente en la página.

/** Descarga limpia del informe (PDF sin marca de agua, alojado en public/). */
export interface DescargaInforme {
  /** Ruta pública, p. ej. '/documentos/ivujus-informe-anual-2026.pdf'. */
  href: string;
  formato: 'PDF';
  /** Peso en bytes, para mostrar «PDF, 1,5 MB». */
  bytes: number;
}

export interface ItemConTitulo {
  titulo: string;
  /** Párrafos del ítem. */
  parrafos: string[];
}

/** Texto corrido con título. */
export interface SeccionTexto {
  tipo: 'texto';
  id: string;
  eyebrow?: string;
  titulo: string;
  parrafos: string[];
}

/** Diagrama de la misión: componentes que convergen en un centro. */
export interface SeccionMision {
  tipo: 'mision';
  id: string;
  eyebrow?: string;
  titulo: string;
  componentes: { nombre: string; detalle: string }[];
  centro: string;
  parrafos: string[];
}

/** Ejes de trabajo de un año, cada uno con sus grupos de hitos. */
export interface SeccionEjes {
  tipo: 'ejes';
  id: string;
  eyebrow?: string;
  titulo: string;
  ejes: {
    id: string;
    /** Numeral del eje, p. ej. «I». */
    numero: string;
    titulo: string;
    grupos: ItemConTitulo[];
  }[];
}

/** Tabla capital del año → objetivo del año siguiente. */
export interface SeccionMatriz {
  tipo: 'matriz';
  id: string;
  eyebrow?: string;
  titulo: string;
  columnaArea: string;
  columnaCapital: string;
  columnaObjetivo: string;
  filas: { area: string; capital: string; objetivo: string }[];
}

/** Hitos agrupados por tema (p. ej. un aniversario y una iniciativa). */
export interface SeccionHitos {
  tipo: 'hitos';
  id: string;
  eyebrow?: string;
  titulo: string;
  grupos: ItemConTitulo[];
}

/** Lista numerada de acciones. */
export interface SeccionLista {
  tipo: 'lista';
  id: string;
  eyebrow?: string;
  titulo: string;
  items: ItemConTitulo[];
}

/** Frase de cierre. */
export interface SeccionCierre {
  tipo: 'cierre';
  id: string;
  texto: string;
  pie?: string;
}

export type SeccionInforme =
  | SeccionTexto
  | SeccionMision
  | SeccionEjes
  | SeccionMatriz
  | SeccionHitos
  | SeccionLista
  | SeccionCierre;

/** Referencia a una autoridad del instituto. */
export interface DireccionInstitucional {
  nombre: string;
  cargo: string;
  /** Frase completa que presenta la dirección institucional. */
  texto: string;
  /** Perfil en el sitio, sin prefijo de idioma. */
  href: string;
}

export interface InformeAnual {
  /** Año que cubre el informe. */
  anio: number;
  /** Segmento de URL, igual en los tres idiomas. */
  slug: string;
  /** Solo los informes publicados generan página y aparecen en el índice. */
  publicado: boolean;
  titulo: string;
  subtitulo: string;
  /** Bajada corta para el índice y las meta descripciones. */
  resumen: string;
  direccion?: DireccionInstitucional;
  descarga?: DescargaInforme;
  secciones: SeccionInforme[];
}

/** Textos de interfaz de la sección, por idioma. */
export interface TransparenciaLabels {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  informesEyebrow: string;
  informesTitle: string;
  leerInforme: string;
  descargar: string;
  indice: string;
  volver: string;
  direccionEyebrow: string;
  informeEyebrow: (anio: number) => string;
  informeMetaDescription: (informe: InformeAnual) => string;
  home: string;
  transparencia: string;
}
