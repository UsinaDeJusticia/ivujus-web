import type { InformeAnual, TransparenciaLabels } from './types';

// Version française. Traduction fidèle de es.ts selon
// docs/GLOSARIO-TRADUCCION.md : slugs et chemins de fichiers copiés tels
// quels, noms de personnes et d'institutions non traduits, noms de pays avec
// leur exonyme, titre espagnol conservé pour les ouvrages publiés en espagnol.
// Espace fine insécable (\u202f) avant les deux-points.

export const transparenciaLabelsFr: TransparenciaLabels = {
  metaTitle: 'Transparence',
  metaDescription:
    "Rapports annuels de l'Institut de Victimologie d'Usina de Justicia (IVUJUS), à commencer par le Rapport annuel 2026 et les perspectives 2027.",
  eyebrow: 'Institut / Transparence',
  heading: 'Transparence',
  intro:
    "Rapports annuels de l'Institut de Victimologie d'Usina de Justicia (IVUJUS)\u202f: le bilan de chaque année et ses perspectives.",
  informesEyebrow: 'Rapports annuels',
  informesTitle: 'Rapports publiés',
  leerInforme: 'Lire le rapport',
  descargar: 'Télécharger le PDF',
  indice: 'Dans ce rapport',
  volver: 'Retour à Transparence',
  direccionEyebrow: 'Direction institutionnelle',
  informeEyebrow: (anio) => `Transparence / Rapport annuel ${anio}`,
  informeMetaDescription: (informe) => `${informe.titulo}. ${informe.subtitulo}. ${informe.resumen}`,
  home: 'Accueil',
  transparencia: 'Transparence',
};

const informe2026: InformeAnual = {
  anio: 2026,
  slug: 'informe-anual-2026',
  publicado: true,
  titulo: 'Rapport annuel 2026 et perspectives 2027',
  subtitulo: 'Vers un droit pénal scientifique et centré sur la perspective de la victime',
  resumen:
    "Au cours de l'année 2026, l'Institut de Victimologie d'Usina de Justicia a consolidé son travail académique, sa présence internationale et le développement de données propres, avec un horizon commun\u202f: un droit pénal scientifique et centré sur la perspective de la victime.",
  direccion: {
    nombre: 'Dra. María Jimena Molina',
    cargo: "Directrice de l'IVUJUS",
    texto: "Ce bilan réunit le travail de l'Institut sous la direction de la Dra. María Jimena Molina.",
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
      eyebrow: 'Cadre institutionnel',
      titulo: 'Le paradigme IVUJUS\u202f: notre mission institutionnelle',
      componentes: [
        { nombre: 'Victimologie pénale', detalle: 'Discipline autonome' },
        { nombre: 'Droit scientifique', detalle: 'Rigueur analytique' },
        { nombre: 'Droits humains', detalle: 'Perspective centrée sur la victime' },
      ],
      centro: 'Justice réelle et intégrale',
      parrafos: [
        "Au cours de l'année 2026, nous avons consolidé des axes d'action visant à positionner la victimologie pénale comme une discipline autonome et à promouvoir un droit pénal d'une rigueur scientifique stricte, en articulant des liens stratégiques à l'échelle mondiale.",
      ],
    },
    {
      tipo: 'ejes',
      id: 'ejes-2026',
      eyebrow: 'Bilan stratégique',
      titulo: '2026. Les axes de travail',
      ejes: [
        {
          id: 'eje-i',
          numero: 'I',
          titulo: 'Rigueur académique et scientifique',
          grupos: [
            {
              titulo: 'Symposium',
              parrafos: [
                "1er Symposium américain et européen de victimologie pénale\u202f: organisé avec le Colegio Público de la Abogacía (CABA).",
                "Signature de la Déclaration de Buenos Aires (appel en faveur d'un paradigme pénal centré sur la perspective de la victime et mobilisation des universités).",
                "Participation remarquée de membres d'Usina de Justicia et de l'IVUJUS.",
              ],
            },
            {
              titulo: 'Aboutissement éditorial',
              parrafos: [
                "Processus de compilation de l'ouvrage collectif Victimología Penal, fondé sur les communications du Symposium.",
                "Publication de deux articles d'analyse institutionnelle dans la revue Victimología (nº 35, sous la direction de H. Marchiori).",
              ],
            },
            {
              titulo: 'Preuves empiriques',
              parrafos: [
                "Élaboration et présentation d'un rapport statistique propre sur les proches de victimes d'homicide et de féminicide.",
              ],
            },
          ],
        },
        {
          id: 'eje-ii',
          numero: 'II',
          titulo: 'Rayonnement international et diplomatie',
          grupos: [
            {
              titulo: 'Panama',
              parrafos: [
                "Participation à la 56e Assemblée générale de l'OEA pour promouvoir la Convention interaméricaine. Réunions avec la Cour suprême, le Défenseur du peuple et le ministère de la Femme. (Soutien de M. de la Luz Lima Malvido via l'ONUDC et de Darío Solís).",
              ],
            },
            {
              titulo: 'Chili',
              parrafos: [
                "Réunion avec Pía Green, directrice exécutive de la Fundación Amparo y Justicia, pour tisser des liens académiques et promouvoir la Convention interaméricaine.",
              ],
            },
            {
              titulo: 'France',
              parrafos: [
                "Présence à la conférence Victim Support Europe (VSEAC 2026) à Paris. Articulation de standards avancés.",
              ],
            },
            {
              titulo: 'République dominicaine',
              parrafos: [
                "Signature de la convention de collaboration académique et juridique avec l'Instituto Dominicano de Derecho Procesal (INDROPRO).",
              ],
            },
            {
              titulo: 'Espagne',
              parrafos: ["Articulation avec l'Universidad de Salamanca."],
            },
          ],
        },
        {
          id: 'eje-iii',
          numero: 'III',
          titulo: 'Innovation et données',
          grupos: [
            {
              titulo: 'Science des données et technologie',
              parrafos: [
                "Mapa Nacional del Delito (Carte nationale de la criminalité)\u202f: plateforme publique interactive (SNIC) avec une série historique depuis 2014. Candidat au prix INARIA 2026.",
                "Système «\u202fWrapped\u202f» Criminal\u202f: conception d'une plateforme de systématisation urbaine pour prédire et observer les schémas de violence dans les villes argentines.",
                "Mise à jour de l'infrastructure\u202f: rénovation des portails web d'Usina de Justicia et de l'IVUJUS face à l'essor de l'IA.",
              ],
            },
            {
              titulo: 'Sensibilisation sociale',
              parrafos: [
                "Campagne #VictimasConDerechos et #yovotoporlaconvencion\u202f: lancement d'un microsite interactif et déploiement audiovisuel sur TikTok pour la promotion de la Convention interaméricaine.",
                "Expansion numérique\u202f: création du compte officiel Instagram (@ivujus) pour renforcer la diffusion du patrimoine institutionnel.",
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: 'matriz',
      id: 'matriz-2027',
      eyebrow: 'Matrice stratégique',
      titulo: "De l'action à la vision\u202f: matrice des perspectives 2027",
      columnaArea: 'Domaine',
      columnaCapital: 'Acquis 2026',
      columnaObjetivo: 'Objectif 2027',
      filas: [
        {
          area: 'Monde académique',
          capital: '1er Symposium et communications spécialisées.',
          objetivo: "Publication officielle et présentation de l'ouvrage Victimología Penal.",
        },
        {
          area: 'Diplomatie',
          capital: "Participation à la 56e Assemblée de l'OEA et réseaux internationaux.",
          objetivo:
            "Promotion de l'adoption de la Convention interaméricaine et création du Réseau américain et européen de victimologie pénale.",
        },
        {
          area: 'Données',
          capital: 'Lancement du Mapa Nacional et bases statistiques propres.',
          objetivo:
            "Développement accru des relevés statistiques propres et d'articles scientifiques à fort impact.",
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'hitos-2027',
      eyebrow: 'Jalons et objectifs',
      titulo: 'Objectifs 2027\u202f: jalons commémoratifs et normatifs',
      grupos: [
        {
          titulo: '10e anniversaire de la loi 27.372',
          parrafos: [
            "Organisation de la journée commémorative centrale pour les dix ans de l'adoption de la loi sur les victimes.",
            "Lancement exclusif de l'ouvrage Manual de los Derechos y Garantías de las Víctimas de Delitos (auteur\u202f: Dr Daniel Roggero).",
          ],
        },
        {
          titulo: 'Journée nationale des victimes d’infractions',
          parrafos: [
            "Présentation aux autorités du pouvoir législatif du projet de loi élaboré par le Dr Daniel Roggero.",
            "Volonté d'institutionnaliser le 21 juin en hommage historique à l'adoption de la loi d'origine.",
          ],
        },
      ],
    },
    {
      tipo: 'hitos',
      id: 'consolidacion-2027',
      eyebrow: "Réseau d'objectifs 2027",
      titulo: 'Objectifs 2027\u202f: consolidation mondiale et académique',
      grupos: [
        {
          titulo: 'Diplomatie',
          parrafos: [
            "Poursuivre et approfondir les démarches diplomatiques et institutionnelles au niveau régional visant à promouvoir l'adoption définitive de la Convention interaméricaine.",
          ],
        },
        {
          titulo: 'Avant-garde scientifique',
          parrafos: [
            "Éditer, publier et présenter l'ouvrage collectif Victimología Penal. Maintenir le rythme de la production de recherche et élargir substantiellement le catalogue d'articles et de relevés statistiques.",
          ],
        },
        {
          titulo: 'Intégration des réseaux',
          parrafos: [
            "Fonder et promouvoir la création du Réseau américain et européen de victimologie pénale. Consolider les canaux de communication et de coopération formelle avec des référents et spécialistes internationaux.",
          ],
        },
      ],
    },
    {
      tipo: 'lista',
      id: 'hoja-de-ruta-2027',
      eyebrow: 'Plan stratégique',
      titulo: 'Feuille de route 2027\u202f: résumé tactique',
      items: [
        {
          titulo: 'Journée commémorative',
          parrafos: [
            "Célébrer les 10 ans de la loi 27.372 et présenter le Manual de los Derechos y Garantías de las Víctimas de Delitos (Dr D. Roggero).",
          ],
        },
        {
          titulo: 'Publication fondamentale',
          parrafos: ["Publier et présenter officiellement l'ouvrage Victimología Penal."],
        },
        {
          titulo: 'Expansion institutionnelle',
          parrafos: ['Créer le Réseau américain et européen de victimologie pénale.'],
        },
        {
          titulo: 'Plaidoyer interaméricain',
          parrafos: [
            "Poursuivre le travail diplomatique pour la promotion souveraine de la Convention interaméricaine.",
          ],
        },
        {
          titulo: 'R&D institutionnelle',
          parrafos: ['Maintenir la progression de la production scientifique et des indicateurs statistiques propres.'],
        },
        {
          titulo: 'Initiative législative',
          parrafos: [
            "Présenter le projet de loi (Dr D. Roggero) visant à déclarer le 21 juin Journée nationale des victimes d'infractions.",
          ],
        },
        {
          titulo: 'Synergie mondiale',
          parrafos: [
            "Consolider en permanence les échanges avec des spécialistes internationaux du plus haut niveau.",
          ],
        },
      ],
    },
    {
      tipo: 'cierre',
      id: 'cierre',
      texto:
        "Approfondir le développement d'un droit pénal rigoureux sur le plan scientifique et d'une justice réelle pour les victimes.",
      pie: 'Mémoire 2026 - Vision 2027',
    },
  ],
};

export const informesFr: InformeAnual[] = [informe2026];
