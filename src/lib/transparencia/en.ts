import type { InformeAnual, TransparenciaLabels } from './types';

// English version. Faithful translation of es.ts following
// docs/GLOSARIO-TRADUCCION.md: slugs and file paths are copied verbatim,
// names of people and institutions are not translated, country names take
// their English form, and the Spanish title of a work published in Spanish
// is kept.

export const transparenciaLabelsEn: TransparenciaLabels = {
  metaTitle: 'Transparency',
  metaDescription:
    'Annual reports of the Institute of Victimology of Usina de Justicia (IVUJUS), starting with the 2026 Annual Report and 2027 Outlook.',
  eyebrow: 'Institute / Transparency',
  heading: 'Transparency',
  intro:
    'Annual reports of the Institute of Victimology of Usina de Justicia (IVUJUS): the review of each year and its outlook.',
  informesEyebrow: 'Annual reports',
  informesTitle: 'Published reports',
  leerInforme: 'Read the report',
  descargar: 'Download PDF',
  indice: 'In this report',
  volver: 'Back to Transparency',
  direccionEyebrow: 'Institutional leadership',
  informeEyebrow: (anio) => `Transparency / Annual report ${anio}`,
  informeMetaDescription: (informe) => `${informe.titulo}. ${informe.subtitulo}. ${informe.resumen}`,
  home: 'Home',
  transparencia: 'Transparency',
};

const informe2026: InformeAnual = {
  anio: 2026,
  slug: 'informe-anual-2026',
  publicado: true,
  titulo: '2026 Annual Report and 2027 Outlook',
  subtitulo: 'Towards a scientific criminal law with a victim-centred perspective',
  resumen:
    'During 2026, the Institute of Victimology of Usina de Justicia consolidated its academic work, its international presence and the development of its own data, with a common horizon: a scientific criminal law with a victim-centred perspective.',
  direccion: {
    nombre: 'Dra. María Jimena Molina',
    cargo: 'Director of IVUJUS',
    texto: 'This review brings together the work of the Institute under the leadership of Dra. María Jimena Molina.',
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
      eyebrow: 'Institutional framework',
      titulo: 'The IVUJUS Paradigm: Our Institutional Mission',
      componentes: [
        { nombre: 'Criminal Victimology', detalle: 'Autonomous discipline' },
        { nombre: 'Scientific Law', detalle: 'Analytical rigour' },
        { nombre: 'Human Rights', detalle: 'Victim-centred perspective' },
      ],
      centro: 'Real and Comprehensive Justice',
      parrafos: [
        'During 2026, we consolidated lines of action aimed at positioning criminal victimology as an autonomous discipline and at promoting a criminal law with strict scientific rigour, building strategic global ties.',
      ],
    },
    {
      tipo: 'ejes',
      id: 'ejes-2026',
      eyebrow: 'Strategic review',
      titulo: '2026. Areas of Work',
      ejes: [
        {
          id: 'eje-i',
          numero: 'I',
          titulo: 'Academic and Scientific Rigour',
          grupos: [
            {
              titulo: 'Symposium',
              parrafos: [
                '1st American and European Symposium on Criminal Victimology: held with the Colegio Público de la Abogacía (CABA).',
                'Signing of the Buenos Aires Declaration (a call for a criminal paradigm with a victim-centred perspective and an appeal to universities).',
                'Outstanding participation by members of Usina de Justicia and IVUJUS.',
              ],
            },
            {
              titulo: 'Publishing Milestone',
              parrafos: [
                'Compilation process of the collective book Victimología Penal, based on the papers presented at the Symposium.',
                'Publication of two articles of institutional analysis in the journal Victimología (issue no. 35, edited by H. Marchiori).',
              ],
            },
            {
              titulo: 'Empirical Evidence',
              parrafos: [
                'Preparation and presentation of an in-house statistical report on relatives of victims of homicide and femicide.',
              ],
            },
          ],
        },
        {
          id: 'eje-ii',
          numero: 'II',
          titulo: 'International Advocacy and Diplomacy',
          grupos: [
            {
              titulo: 'Panama',
              parrafos: [
                'Participation in the 56th General Assembly of the OAS to promote the Inter-American Convention. Meetings with the Supreme Court, the Ombudsman’s Office and the Ministry of Women. (Support from M. de la Luz Lima Malvido through UNODC and from Darío Solís).',
              ],
            },
            {
              titulo: 'Chile',
              parrafos: [
                'Meeting with Pía Green, Executive Director of the Fundación Amparo y Justicia, building academic bridges and promoting the Inter-American Convention.',
              ],
            },
            {
              titulo: 'France',
              parrafos: [
                'Presence at the Victim Support Europe conference (VSEAC 2026) in Paris. Engagement with advanced standards.',
              ],
            },
            {
              titulo: 'Dominican Republic',
              parrafos: [
                'Signing of the academic and legal cooperation agreement with the Instituto Dominicano de Derecho Procesal (INDROPRO).',
              ],
            },
            {
              titulo: 'Spain',
              parrafos: ['Engagement with the Universidad de Salamanca.'],
            },
          ],
        },
        {
          id: 'eje-iii',
          numero: 'III',
          titulo: 'Innovation and Data',
          grupos: [
            {
              titulo: 'Data Science and Technology',
              parrafos: [
                'Mapa Nacional del Delito (National Crime Map): interactive public platform (SNIC) with a historical series since 2014. Nominated for the INARIA Award 2026.',
                '‘Wrapped’ Criminal system: design of an urban systematisation platform to predict and observe patterns of violence in Argentine cities.',
                'Infrastructure Update: renewal of the Usina de Justicia and IVUJUS web portals in response to the advance of AI.',
              ],
            },
            {
              titulo: 'Social Awareness',
              parrafos: [
                '#VictimasConDerechos and #yovotoporlaconvencion campaign: launch of an interactive microsite and audiovisual outreach on TikTok to promote the Inter-American Convention.',
                'Digital Expansion: creation of the official Instagram channel (@ivujus) to strengthen the dissemination of the institutional body of work.',
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: 'matriz',
      id: 'matriz-2027',
      eyebrow: 'Strategic matrix',
      titulo: 'From Action to Vision: 2027 Outlook Matrix',
      columnaArea: 'Area',
      columnaCapital: '2026 Assets',
      columnaObjetivo: '2027 Objective',
      filas: [
        {
          area: 'Academia',
          capital: '1st Symposium and specialised papers.',
          objetivo: 'Official publication and presentation of the book Victimología Penal.',
        },
        {
          area: 'Diplomacy',
          capital: 'Presence at the 56th OAS General Assembly and international networks.',
          objetivo:
            'Advocacy for the adoption of the Inter-American Convention and creation of the American and European Network of Criminal Victimology.',
        },
        {
          area: 'Data',
          capital: 'Launch of the Mapa Nacional and in-house statistical databases.',
          objetivo:
            'Expanded development of in-house statistical surveys and high-impact scientific articles.',
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'hitos-2027',
      eyebrow: 'Milestones and goals',
      titulo: '2027 Objectives: Commemorative and Legislative Milestones',
      grupos: [
        {
          titulo: '10th Anniversary of Law 27.372',
          parrafos: [
            'Organisation of the central commemorative conference day marking ten years since the enactment of the victims’ law.',
            'Exclusive launch of the book Manual de los Derechos y Garantías de las Víctimas de Delitos (Author: Dr. Daniel Roggero).',
          ],
        },
        {
          titulo: 'National Day of Victims of Crime',
          parrafos: [
            'Submission to the authorities of the Legislature of the bill drafted by Dr. Daniel Roggero.',
            'Seeking the institutionalisation of 21 June in historical tribute to the enactment of the original law.',
          ],
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'consolidacion-2027',
      eyebrow: 'Network of 2027 objectives',
      titulo: '2027 Objectives: Global and Academic Consolidation',
      grupos: [
        {
          titulo: 'Diplomacy',
          parrafos: [
            'Continue and deepen diplomatic and institutional efforts at regional level aimed at promoting the definitive adoption of the Inter-American Convention.',
          ],
        },
        {
          titulo: 'Scientific Leadership',
          parrafos: [
            'Edit, publish and present the collective work Victimología Penal. Sustain the pace of research output and substantially expand the catalogue of articles and statistical surveys.',
          ],
        },
        {
          titulo: 'Network Integration',
          parrafos: [
            'Found and promote the creation of the American and European Network of Criminal Victimology. Consolidate channels of communication and formal cooperation with international leaders and specialists.',
          ],
        },
      ],
    },
    {
      tipo: 'lista',
      id: 'hoja-de-ruta-2027',
      eyebrow: 'Strategic plan',
      titulo: '2027 Roadmap: Tactical Summary',
      items: [
        {
          titulo: 'Commemorative Conference',
          parrafos: [
            'Celebrate the 10 years of Law 27.372 and present the Manual de los Derechos y Garantías de las Víctimas de Delitos (Dr. D. Roggero).',
          ],
        },
        {
          titulo: 'Foundational Publication',
          parrafos: ['Publish and officially present the book Victimología Penal.'],
        },
        {
          titulo: 'Institutional Expansion',
          parrafos: ['Create the American and European Network of Criminal Victimology.'],
        },
        {
          titulo: 'Inter-American Advocacy',
          parrafos: ['Continue the diplomatic work for the sovereign promotion of the Inter-American Convention.'],
        },
        {
          titulo: 'Institutional R&D',
          parrafos: ['Keep institutional scientific output and in-house statistical metrics on the rise.'],
        },
        {
          titulo: 'Legislative Initiative',
          parrafos: [
            'Submit the bill (Dr. D. Roggero) to declare 21 June National Day of Victims of Crime.',
          ],
        },
        {
          titulo: 'Global Synergy',
          parrafos: [
            'Permanently consolidate exchanges with international specialists of the highest level.',
          ],
        },
      ],
    },
    {
      tipo: 'cierre',
      id: 'cierre',
      texto:
        'Deepening the development of a criminal law with scientific rigour and real justice for victims.',
      pie: '2026 Review - 2027 Vision',
    },
  ],
};

export const informesEn: InformeAnual[] = [informe2026];
