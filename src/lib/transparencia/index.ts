// Punto de entrada de la sección Transparencia. Ver types.ts para el modelo
// de datos y cómo sumar el informe de un año nuevo.
import { pickLocale, type Locale } from '../i18n';

import { informesEn, transparenciaLabelsEn } from './en';
import { informesEs, transparenciaLabelsEs } from './es';
import { informesFr, transparenciaLabelsFr } from './fr';
import type { InformeAnual, TransparenciaLabels } from './types';

export type * from './types';

// Exportado para que scripts/check-i18n.ts compare los tres idiomas.
export const transparenciaByLocale: Record<Locale, { labels: TransparenciaLabels; informes: InformeAnual[] }> = {
  es: { labels: transparenciaLabelsEs, informes: informesEs },
  en: { labels: transparenciaLabelsEn, informes: informesEn },
  fr: { labels: transparenciaLabelsFr, informes: informesFr },
};

export function getTransparenciaLabels(locale: string): TransparenciaLabels {
  return pickLocale(transparenciaByLocale, locale).labels;
}

/** Informes publicados, del más reciente al más antiguo. */
export function getInformesPublicados(locale: string): InformeAnual[] {
  return pickLocale(transparenciaByLocale, locale)
    .informes.filter((informe) => informe.publicado)
    .toSorted((a, b) => b.anio - a.anio);
}

export function getInforme(slug: string, locale: string): InformeAnual | undefined {
  return getInformesPublicados(locale).find((informe) => informe.slug === slug);
}

/** Slugs publicados, en español (los slugs no cambian por idioma). */
export const informesSlugsEs: string[] = informesEs
  .filter((informe) => informe.publicado)
  .map((informe) => informe.slug);

export const informesPublicadosEs: InformeAnual[] = getInformesPublicados('es');

/** Ruta sin prefijo de idioma del informe. */
export function rutaInforme(informe: Pick<InformeAnual, 'slug'>): string {
  return `/transparencia/${informe.slug}`;
}
