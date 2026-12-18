import type { Metadata } from 'next';

import { resolveLocale } from '@/lib/i18n';
import { buildJsonLdScript, buildLocalizedMetadata, getSiteUrl } from '@/lib/seo';
import {
  getInformesPublicados,
  getTransparenciaLabels,
  rutaInforme,
} from '@/lib/transparencia';
import { Eyebrow, SectionHeader } from '@/components/ui/SectionHeader';
import { LinkArrow } from '@/components/ui/Buttons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const labels = getTransparenciaLabels(locale);

  return buildLocalizedMetadata({
    locale,
    path: '/transparencia',
    title: labels.metaTitle,
    description: labels.metaDescription,
  });
}

export default async function TransparenciaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const labels = getTransparenciaLabels(locale);
  const informes = getInformesPublicados(locale);
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${resolvedLocale}/transparencia`;

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: labels.metaTitle,
    description: labels.metaDescription,
    url: pageUrl,
    inLanguage: resolvedLocale,
    isPartOf: { '@type': 'WebSite', name: 'IVUJUS', url: siteUrl },
    about: { '@type': 'NGO', name: 'Instituto de Victimología de Usina de Justicia', url: siteUrl },
    hasPart: informes.map((informe) => ({
      '@type': 'Report',
      name: informe.titulo,
      url: `${siteUrl}/${resolvedLocale}${rutaInforme(informe)}`,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: resolvedLocale,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: labels.home, item: `${siteUrl}/${resolvedLocale}` },
      { '@type': 'ListItem', position: 2, name: labels.transparencia, item: pageUrl },
    ],
  };

  return (
    <main className="bg-[color:var(--ui-bg-page)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={buildJsonLdScript(collectionJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={buildJsonLdScript(breadcrumbJsonLd)} />

      <div className="mx-auto max-w-[var(--container-default)] space-y-14 px-6 py-16 sm:px-10">
        <header className="space-y-4 border-b border-[color:var(--ui-border)] pb-8">
          <Eyebrow>{labels.eyebrow}</Eyebrow>
          <h1 className="text-balance text-[length:clamp(30px,4.5vw,48px)]">{labels.heading}</h1>
          <p className="m-0 max-w-[60ch] text-pretty text-[17px] leading-[1.7] text-[color:var(--ui-ink-3)]">
            {labels.intro}
          </p>
        </header>

        <section aria-labelledby="informes-anuales" className="space-y-8">
          <SectionHeader eyebrow={labels.informesEyebrow} title={<span id="informes-anuales">{labels.informesTitle}</span>} />

          <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
            {informes.map((informe) => {
              const href = `/${resolvedLocale}${rutaInforme(informe)}`;
              return (
                <li key={informe.slug}>
                  <article className="group relative flex h-full flex-col gap-5 rounded-md border border-[color:var(--ui-border)] bg-[color:var(--ui-bg-surface)] p-6 shadow-[var(--shadow-1)] transition-[box-shadow,border-color] duration-[var(--motion-base)] ease-[var(--easing-emphasized)] hover:border-dorado-600 hover:shadow-[var(--shadow-2)] sm:p-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-[family-name:var(--font-display)] text-[length:clamp(40px,6vw,56px)] leading-none tabular-nums text-[color:var(--ui-display-ink)]">
                        {informe.anio}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-dorado-600/60" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-[length:var(--text-lg)] leading-[1.3]">
                        {informe.titulo}
                      </h3>
                      <p className="m-0 text-sm italic leading-6 text-[color:var(--ui-accent-ink)]">{informe.subtitulo}</p>
                    </div>
                    <p className="m-0 text-[15px] leading-7 text-[color:var(--ui-ink-3)]">{informe.resumen}</p>
                    <div className="mt-auto pt-2">
                      <LinkArrow href={href}>{labels.leerInforme}</LinkArrow>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </main>
  );
}
