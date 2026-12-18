import type { InformeAnual, TransparenciaLabels } from './types';

// Español: lengua fuente. Textos tomados de la transcripción del Balance 2026
// (texto-slides.txt) y del resumen institucional aprobado (caption-ig.txt),
// con las correcciones acordadas: «UNDOC» → «UNODC» y «Convención
// Internacional» / «Convención» → «Convención Interamericana».

export const transparenciaLabelsEs: TransparenciaLabels = {
  metaTitle: 'Transparencia',
  metaDescription:
    'Informes anuales del Instituto de Victimología de Usina de Justicia (IVUJUS), empezando por el Informe Anual 2026 y Proyección 2027.',
  eyebrow: 'Instituto / Transparencia',
  heading: 'Transparencia',
  intro:
    'Informes anuales del Instituto de Victimología de Usina de Justicia (IVUJUS): el balance de cada año y su proyección.',
  informesEyebrow: 'Informes anuales',
  informesTitle: 'Informes publicados',
  leerInforme: 'Leer el informe',
  descargar: 'Descargar PDF',
  indice: 'En este informe',
  volver: 'Volver a Transparencia',
  direccionEyebrow: 'Dirección institucional',
  informeEyebrow: (anio) => `Transparencia / Informe anual ${anio}`,
  informeMetaDescription: (informe) => `${informe.titulo}. ${informe.subtitulo}. ${informe.resumen}`,
  home: 'Inicio',
  transparencia: 'Transparencia',
};

const informe2026: InformeAnual = {
  anio: 2026,
  slug: 'informe-anual-2026',
  publicado: true,
  titulo: 'Informe Anual 2026 y Proyección 2027',
  subtitulo: 'Hacia un derecho penal científico y con perspectiva de víctima',
  resumen:
    'Durante 2026, el Instituto de Victimología de Usina de Justicia consolidó su trabajo académico, su presencia internacional y el desarrollo de datos propios, con un horizonte común: un derecho penal científico y con perspectiva de víctima.',
  direccion: {
    nombre: 'Dra. María Jimena Molina',
    cargo: 'Directora del IVUJUS',
    texto: 'Este balance reúne el trabajo del Instituto bajo la dirección de la Dra. María Jimena Molina.',
    href: '/instituto/consejo-directivo/maria-jimena-molina',
  },
  descarga: {
    href: '/documentos/ivujus-informe-anual-2026.pdf',
    formato: 'PDF',
    bytes: 1491530,
  },
  secciones: [
    {
      tipo: 'mision',
      id: 'mision',
      eyebrow: 'Marco institucional',
      titulo: 'El Paradigma IVUJUS: Nuestra Misión Institucional',
      componentes: [
        { nombre: 'Victimología Penal', detalle: 'Disciplina autónoma' },
        { nombre: 'Derecho Científico', detalle: 'Rigor analítico' },
        { nombre: 'Derechos Humanos', detalle: 'Perspectiva de víctima' },
      ],
      centro: 'Justicia Real e Integral',
      parrafos: [
        'Durante 2026, consolidamos líneas de acción orientadas a posicionar la victimología penal como una disciplina autónoma y a impulsar un derecho penal con estricto rigor científico, articulando vínculos estratégicos globales.',
      ],
    },
    {
      tipo: 'ejes',
      id: 'ejes-2026',
      eyebrow: 'Balance estratégico',
      titulo: '2026. Los Ejes de Trabajo',
      ejes: [
        {
          id: 'eje-i',
          numero: 'I',
          titulo: 'Rigor Académico y Científico',
          grupos: [
            {
              titulo: 'Simposio',
              parrafos: [
                '1er Simposio Americano y Europeo de Victimología Penal: Realizado con el Colegio Público de la Abogacía (CABA).',
                'Suscripción de la Declaración de Buenos Aires (reclamo por un paradigma penal con perspectiva de víctima e impulso a universidades).',
                'Participación destacada de miembros de Usina de Justicia e IVUJUS.',
              ],
            },
            {
              titulo: 'Cristalización Editorial',
              parrafos: [
                'Proceso de compilación del libro colectivo Victimología Penal basado en las ponencias del Simposio.',
                'Publicación de dos artículos del análisis institucional en la revista Victimología (Ed. nº 35, dirigida por H. Marchiori).',
              ],
            },
            {
              titulo: 'Evidencia Empírica',
              parrafos: [
                'Elaboración y presentación de un informe estadístico propio sobre familiares de víctimas de homicidio y femicidio.',
              ],
            },
          ],
        },
        {
          id: 'eje-ii',
          numero: 'II',
          titulo: 'Incidencia Internacional y Diplomacia',
          grupos: [
            {
              titulo: 'Panamá',
              parrafos: [
                'Participación en la 56.ª Asamblea General de la OEA para impulsar la Convención Interamericana. Reuniones con Corte Suprema, Defensoría del Pueblo y Ministerio de la Mujer. (Apoyo de M. de la Luz Lima Malvido vía UNODC y Darío Solís).',
              ],
            },
            {
              titulo: 'Chile',
              parrafos: [
                'Reunión con Pía Green, Directora Ejecutiva de la Fundación Amparo y Justicia, trazando puentes académicos y de promoción de la Convención Interamericana.',
              ],
            },
            {
              titulo: 'Francia',
              parrafos: [
                'Presencia en la conferencia Victim Support Europe (VSEAC 2026) en París. Articulación de estándares avanzados.',
              ],
            },
            {
              titulo: 'República Dominicana',
              parrafos: [
                'Firma del convenio de colaboración académica y jurídica con el Instituto Dominicano de Derecho Procesal (INDROPRO).',
              ],
            },
            {
              titulo: 'España',
              parrafos: ['Articulación con la Universidad de Salamanca.'],
            },
          ],
        },
        {
          id: 'eje-iii',
          numero: 'III',
          titulo: 'Innovación y Datos',
          grupos: [
            {
              titulo: 'Ciencia de Datos y Tecnología',
              parrafos: [
                'Mapa Nacional del Delito: Plataforma pública interactiva (SNIC) con serie histórica desde 2014. Postulada al Premio INARIA 2026.',
                'Sistema \'Wrapped\' Criminal: Diseño de plataforma de sistematización urbana para predecir y observar patrones de violencia en ciudades argentinas.',
                'Actualización de Infraestructura: Renovación de portales web de Usina de Justicia e IVUJUS frente al avance de la IA.',
              ],
            },
            {
              titulo: 'Concientización Social',
              parrafos: [
                'Campaña #VictimasConDerechos y #yovotoporlaconvencion: Lanzamiento de micrositio interactivo y despliegue audiovisual en TikTok para la promoción de la Convención Interamericana.',
                'Expansión Digital: Creación del canal oficial de Instagram (@ivujus) para potenciar la difusión del acervo institucional.',
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: 'matriz',
      id: 'matriz-2027',
      eyebrow: 'Matriz estratégica',
      titulo: 'De la Acción a la Visión: Matriz de Proyección 2027',
      columnaArea: 'Área',
      columnaCapital: 'Capital 2026',
      columnaObjetivo: 'Objetivo 2027',
      filas: [
        {
          area: 'Academia',
          capital: '1er Simposio y ponencias especializadas.',
          objetivo: 'Publicación oficial y presentación del libro Victimología Penal.',
        },
        {
          area: 'Diplomacia',
          capital: 'Inserción en la 56.ª Asamblea de la OEA y redes internacionales.',
          objetivo:
            'Impulso para adoptar la Convención Interamericana y creación de la Red Americana y Europea de Victimología Penal.',
        },
        {
          area: 'Datos',
          capital: 'Lanzamiento del Mapa Nacional y bases estadísticas propias.',
          objetivo:
            'Ampliación del desarrollo de relevamientos estadísticos propios y artículos científicos de impacto.',
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'hitos-2027',
      eyebrow: 'Hitos y metas',
      titulo: 'Objetivos 2027: Hitos Conmemorativos y Normativos',
      grupos: [
        {
          titulo: '10° Aniversario de la Ley 27.372',
          parrafos: [
            'Organización de la jornada conmemorativa central por los diez años de la sanción de la ley de víctimas.',
            'Lanzamiento exclusivo del libro Manual de los Derechos y Garantías de las Víctimas de Delitos (Autor: Dr. Daniel Roggero).',
          ],
        },
        {
          titulo: 'Día Nacional de las Víctimas de Delito',
          parrafos: [
            'Elevación ante las autoridades del Poder Legislativo del proyecto de ley elaborado por el Dr. Daniel Roggero.',
            'Búsqueda de la institucionalización del 21 de junio en homenaje histórico a la sanción de la ley original.',
          ],
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'consolidacion-2027',
      eyebrow: 'Red de objetivos 2027',
      titulo: 'Objetivos 2027: Consolidación Global y Académica',
      grupos: [
        {
          titulo: 'Diplomacia',
          parrafos: [
            'Continuar y profundizar las gestiones diplomáticas e institucionales a nivel regional orientadas a promover la adopción definitiva de la Convención Interamericana.',
          ],
        },
        {
          titulo: 'Vanguardia Científica',
          parrafos: [
            'Editar, publicar y presentar la obra colectiva Victimología Penal. Sostener el ritmo de producción investigativa y ampliar sustancialmente el catálogo de artículos y relevamientos estadísticos.',
          ],
        },
        {
          titulo: 'Integración de Redes',
          parrafos: [
            'Fundar e impulsar la creación de la Red Americana y Europea de Victimología Penal. Consolidar los canales de comunicación y cooperación formal con referentes y especialistas internacionales.',
          ],
        },
      ],
    },
    {
      tipo: 'lista',
      id: 'hoja-de-ruta-2027',
      eyebrow: 'Plan estratégico',
      titulo: 'Hoja de Ruta 2027: Resumen Táctico',
      items: [
        {
          titulo: 'Jornada Conmemorativa',
          parrafos: [
            'Celebrar los 10 años de la ley 27.372 y presentar el Manual de los Derechos y Garantías de las Víctimas de Delitos (Dr. D. Roggero).',
          ],
        },
        {
          titulo: 'Publicación Fundamental',
          parrafos: ['Publicar y presentar oficialmente el libro Victimología Penal.'],
        },
        {
          titulo: 'Expansión Institucional',
          parrafos: ['Crear la Red Americana y Europea de Victimología Penal.'],
        },
        {
          titulo: 'Cabildeo Interamericano',
          parrafos: ['Continuar el trabajo diplomático para el impulso soberano de la Convención Interamericana.'],
        },
        {
          titulo: 'I+D Institucional',
          parrafos: ['Mantener en ascenso la producción científica y las métricas estadísticas propias.'],
        },
        {
          titulo: 'Iniciativa Legislativa',
          parrafos: [
            'Elevar el proyecto de ley (Dr. D. Roggero) para declarar el 21 de junio como Día Nacional de las Víctimas de Delito.',
          ],
        },
        {
          titulo: 'Sinergia Global',
          parrafos: [
            'Consolidar permanentemente el intercambio con especialistas internacionales del más alto nivel.',
          ],
        },
      ],
    },
    {
      tipo: 'cierre',
      id: 'cierre',
      texto:
        'Profundizando el desarrollo de un derecho penal con rigor científico y justicia real para las víctimas.',
      pie: 'Memoria 2026 - Visión 2027',
    },
  ],
};

export const informesEs: InformeAnual[] = [informe2026];
