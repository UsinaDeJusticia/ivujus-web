import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { resolveLocale } from '@/lib/i18n';
import { buildJsonLdScript, buildLocalizedMetadata, getSiteUrl } from '@/lib/seo';
import {
  getInforme,
  getTransparenciaLabels,
  informesSlugsEs,
  rutaInforme,
  type InformeAnual,
  type SeccionInforme,
} from '@/lib/transparencia';
import { Eyebrow } from '@/components/ui/SectionHeader';
import { LinkArrow } from '@/components/ui/Buttons';
import { SectionRail } from '@/components/ui/SectionRail';

// Solo existen los informes publicados del dataset: cualquier otro slug es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return informesSlugsEs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const informe = getInforme(slug, locale);
  if (!informe) return {};
  const labels = getTransparenciaLabels(locale);

  return buildLocalizedMetadata({
    locale,
    path: rutaInforme(informe),
    title: informe.titulo,
    description: labels.informeMetaDescription(informe),
  });
}

const SIZE_LOCALE: Record<string, string> = { es: 'es-AR', en: 'en-GB', fr: 'fr-FR' };

function formatSize(bytes: number, locale: string): string {
  const mb = bytes / (1024 * 1024);
  return `${new Intl.NumberFormat(SIZE_LOCALE[locale] ?? 'es-AR', { maximumFractionDigits: 1 }).format(mb)} MB`;
}

function tituloSeccion(seccion: SeccionInforme): string {
  return seccion.tipo === 'cierre' ? '' : seccion.titulo;
}

const H2 = 'm-0 text-balance text-[length:clamp(26px,3.2vw,36px)] leading-[1.2] text-[color:var(--ui-display-ink)]';
const BODY = 'm-0 max-w-[var(--container-prose)] text-pretty text-[16px] leading-[1.75] text-[color:var(--ui-ink-2)]';
const CARD =
  'rounded-md border border-[color:var(--ui-border)] bg-[color:var(--ui-bg-surface)] shadow-[var(--shadow-1)]';

function Encabezado({ seccion }: { seccion: Exclude<SeccionInforme, { tipo: 'cierre' }> }) {
  return (
    <div className="flex flex-col gap-4">
      {seccion.eyebrow ? <Eyebrow>{seccion.eyebrow}</Eyebrow> : null}
      <h2 id={`${seccion.id}-titulo`} className={H2}>
        {seccion.titulo}
      </h2>
    </div>
  );
}

function Parrafos({ parrafos }: { parrafos: string[] }) {
  return (
    <div className="space-y-3">
      {parrafos.map((parrafo) => (
        <p key={parrafo} className={BODY}>
          {parrafo}
        </p>
      ))}
    </div>
  );
}

function Bloque({ seccion, locale }: { seccion: SeccionInforme; locale: string }) {
  switch (seccion.tipo) {
    case 'texto':
      return (
        <div className="space-y-6">
          <Encabezado seccion={seccion} />
          <Parrafos parrafos={seccion.parrafos} />
        </div>
      );

    case 'mision':
      return (
        <div className="space-y-8">
          <Encabezado seccion={seccion} />
          <figure className="m-0">
            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-3">
              {seccion.componentes.map((componente) => (
                <li key={componente.nombre} className={`${CARD} flex flex-col gap-2 border-t-2 border-t-dorado-600 p-5`}>
                  <span className="font-[family-name:var(--font-display)] text-[19px] leading-[1.3] text-[color:var(--ui-display-ink)]">
                    {componente.nombre}
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ui-accent-ink)]">
                    {componente.detalle}
                  </span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-4 flex items-center justify-center gap-4 rounded-md bg-azul-900 px-6 py-5 text-center">
              <span aria-hidden="true" className="hidden h-px w-10 bg-dorado-600 sm:block" />
              <span className="font-[family-name:var(--font-display)] text-[length:clamp(20px,2.6vw,26px)] uppercase tracking-[0.08em] text-white">
                {seccion.centro}
              </span>
              <span aria-hidden="true" className="hidden h-px w-10 bg-dorado-600 sm:block" />
            </figcaption>
          </figure>
          <Parrafos parrafos={seccion.parrafos} />
        </div>
      );

    case 'ejes':
      return (
        <div className="space-y-8">
          <Encabezado seccion={seccion} />
          <div className="space-y-8">
            {seccion.ejes.map((eje) => (
              <article
                key={eje.id}
                id={eje.id}
                aria-labelledby={`${eje.id}-titulo`}
                className={`${CARD} scroll-mt-28 p-6 sm:p-8`}
              >
                <header className="flex items-center gap-4 border-b border-[color:var(--ui-border)] pb-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dorado-600 font-[family-name:var(--font-display)] text-[18px] text-[color:var(--ui-display-ink)]"
                  >
                    {eje.numero}
                  </span>
                  <h3 id={`${eje.id}-titulo`} className="m-0 text-[length:clamp(20px,2.4vw,26px)] leading-[1.25]">
                    <span className="sr-only">{locale === 'fr' ? 'Axe ' : locale === 'en' ? 'Area ' : 'Eje '}{eje.numero}: </span>
                    {eje.titulo}
                  </h3>
                </header>
                <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {eje.grupos.map((grupo) => (
                    <div key={grupo.titulo} className="space-y-3">
                      <h4 className="m-0 font-[family-name:var(--font-body)] text-[13px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ui-accent-ink)]">
                        {grupo.titulo}
                      </h4>
                      <ul className="m-0 list-none space-y-3 p-0">
                        {grupo.parrafos.map((parrafo) => (
                          <li
                            key={parrafo}
                            className="relative pl-4 text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)] before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-dorado-600"
                          >
                            {parrafo}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      );

    case 'matriz':
      return (
        <div className="space-y-8">
          <Encabezado seccion={seccion} />
          {/* Escritorio: tabla semántica. Celular: la misma información como lista de tarjetas. */}
          <table className="hidden w-full border-collapse text-left md:table print:table">
            <thead>
              <tr className="border-b-2 border-dorado-600">
                {[seccion.columnaArea, seccion.columnaCapital, seccion.columnaObjetivo].map((columna) => (
                  <th
                    key={columna}
                    scope="col"
                    className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ui-accent-ink)]"
                  >
                    {columna}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {seccion.filas.map((fila) => (
                <tr key={fila.area} className="border-b border-[color:var(--ui-border)] align-top">
                  <th
                    scope="row"
                    className="px-4 py-5 font-[family-name:var(--font-display)] text-[17px] font-normal uppercase tracking-[0.06em] text-[color:var(--ui-display-ink)]"
                  >
                    {fila.area}
                  </th>
                  <td className="px-4 py-5 text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)]">{fila.capital}</td>
                  <td className="px-4 py-5 text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)]">{fila.objetivo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="m-0 list-none space-y-4 p-0 md:hidden print:hidden">
            {seccion.filas.map((fila) => (
              <li key={fila.area} className={`${CARD} p-5`}>
                <h3 className="m-0 text-[18px] uppercase tracking-[0.06em]">{fila.area}</h3>
                <dl className="m-0 mt-4 space-y-3">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ui-accent-ink)]">
                      {seccion.columnaCapital}
                    </dt>
                    <dd className="m-0 mt-1 text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)]">{fila.capital}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--ui-accent-ink)]">
                      {seccion.columnaObjetivo}
                    </dt>
                    <dd className="m-0 mt-1 text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)]">{fila.objetivo}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'hitos':
      return (
        <div className="space-y-8">
          <Encabezado seccion={seccion} />
          <div className={`grid gap-6 md:grid-cols-2 ${seccion.grupos.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
            {seccion.grupos.map((grupo) => (
              <article key={grupo.titulo} className={`${CARD} flex flex-col gap-4 border-t-2 border-t-dorado-600 p-6`}>
                <h3 className="m-0 text-[20px] leading-[1.3]">{grupo.titulo}</h3>
                <ul className="m-0 list-none space-y-3 p-0">
                  {grupo.parrafos.map((parrafo) => (
                    <li key={parrafo} className="text-[15px] leading-[1.7] text-[color:var(--ui-ink-2)]">
                      {parrafo}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      );

    case 'lista':
      return (
        <div className="space-y-8">
          <Encabezado seccion={seccion} />
          <ol className="m-0 list-none space-y-0 p-0">
            {seccion.items.map((item, index) => (
              <li
                key={item.titulo}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-[color:var(--ui-border)] py-5 first:border-t sm:grid-cols-[3.5rem_minmax(0,1fr)]"
              >
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-display)] text-[22px] leading-[1.3] tabular-nums text-[color:var(--ui-accent-ink)]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="space-y-1.5">
                  <h3 className="m-0 font-[family-name:var(--font-body)] text-[15px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ui-display-ink)]">
                    {item.titulo}
                  </h3>
                  {item.parrafos.map((parrafo) => (
                    <p key={parrafo} className={BODY}>
                      {parrafo}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'cierre':
      return (
        <figure className="m-0 flex flex-col items-center gap-6 rounded-md bg-azul-900 px-6 py-12 text-center sm:px-12">
          <span aria-hidden="true" className="h-px w-16 bg-dorado-600" />
          <blockquote className="m-0 max-w-[28ch] text-balance font-[family-name:var(--font-display)] text-[length:clamp(22px,3vw,32px)] leading-[1.35] text-white">
            {seccion.texto}
          </blockquote>
          {seccion.pie ? (
            <figcaption className="text-[11px] font-semibold uppercase tracking-[0.22em] text-dorado-400">
              {seccion.pie}
            </figcaption>
          ) : null}
        </figure>
      );
  }
}

function Direccion({ informe, locale, eyebrow }: { informe: InformeAnual; locale: string; eyebrow: string }) {
  if (!informe.direccion) return null;
  const { direccion } = informe;
  return (
    <aside aria-label={eyebrow} className={`${CARD} flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6`}>
      <div className="space-y-1">
        <Eyebrow>{eyebrow}</Eyebrow>
        <p className="m-0 text-[15px] leading-7 text-[color:var(--ui-ink-2)]">{direccion.texto}</p>
      </div>
      <Link
        href={`/${locale}${direccion.href}`}
        className="shrink-0 text-[14px] font-semibold text-[color:var(--ui-link)] underline-offset-4 hover:underline"
      >
        {direccion.nombre} · {direccion.cargo}
      </Link>
    </aside>
  );
}

export default async function InformeAnualPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = resolveLocale(locale);
  const informe = getInforme(slug, locale);
  if (!informe) notFound();
  const labels = getTransparenciaLabels(locale);
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${resolvedLocale}${rutaInforme(informe)}`;

  const seccionesIndice = informe.secciones.filter((seccion) => seccion.tipo !== 'cierre');

  const reportJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    name: informe.titulo,
    alternativeHeadline: informe.subtitulo,
    description: informe.resumen,
    url: pageUrl,
    inLanguage: resolvedLocale,
    ...(informe.direccion
      ? {
          contributor: {
            '@type': 'Person',
            name: informe.direccion.nombre,
            jobTitle: informe.direccion.cargo,
            url: `${siteUrl}/${resolvedLocale}${informe.direccion.href}`,
          },
        }
      : {}),
    publisher: {
      '@type': 'NGO',
      name: 'Instituto de Victimología de Usina de Justicia',
      url: siteUrl,
    },
    ...(informe.descarga
      ? {
          encoding: {
            '@type': 'MediaObject',
            contentUrl: `${siteUrl}${informe.descarga.href}`,
            encodingFormat: 'application/pdf',
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: resolvedLocale,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: labels.home, item: `${siteUrl}/${resolvedLocale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: labels.transparencia,
        item: `${siteUrl}/${resolvedLocale}/transparencia`,
      },
      { '@type': 'ListItem', position: 3, name: informe.titulo, item: pageUrl },
    ],
  };

  return (
    <main className="bg-[color:var(--ui-bg-page)]">
      {/* Índice lateral: solo desde 1440px, donde queda margen libre al costado. */}
      <div className="print:hidden">
        <SectionRail
          showFrom="wide"
          ariaLabel={labels.indice}
          items={seccionesIndice.map((seccion) => ({ id: seccion.id, label: tituloSeccion(seccion) }))}
        />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={buildJsonLdScript(reportJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={buildJsonLdScript(breadcrumbJsonLd)} />

      <article className="mx-auto max-w-[var(--container-default)] px-6 py-16 sm:px-10">
        <header className="space-y-6 border-b border-[color:var(--ui-border)] pb-10">
          <nav aria-label={labels.transparencia} className="print:hidden">
            <LinkArrow href={`/${resolvedLocale}/transparencia`}>{labels.volver}</LinkArrow>
          </nav>
          <Eyebrow>{labels.informeEyebrow(informe.anio)}</Eyebrow>
          <h1 className="max-w-[20ch] text-balance text-[length:clamp(32px,5vw,56px)] leading-[1.1]">{informe.titulo}</h1>
          <p className="m-0 max-w-[40ch] text-balance font-[family-name:var(--font-display)] text-[length:clamp(18px,2.2vw,24px)] italic leading-[1.4] text-[color:var(--ui-accent-ink)]">
            {informe.subtitulo}
          </p>
          <p className="m-0 max-w-[var(--container-prose)] text-pretty text-[17px] leading-[1.75] text-[color:var(--ui-ink-2)]">
            {informe.resumen}
          </p>

          {informe.descarga ? (
            <div className="flex flex-wrap items-center gap-4 pt-2 print:hidden">
              <a
                href={informe.descarga.href}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-transparent bg-dorado-600 px-5 py-3 text-[12px] font-semibold uppercase leading-none tracking-[0.18em] text-gris-950 no-underline outline-none transition-[background-color,scale] duration-[var(--motion-base)] ease-[var(--easing-standard)] hover:bg-dorado-700 focus-visible:shadow-[var(--shadow-focus)] motion-safe:active:scale-[0.97]"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {labels.descargar}
                <span className="font-normal normal-case tracking-normal opacity-80">
                  ({informe.descarga.formato}, {formatSize(informe.descarga.bytes, resolvedLocale)})
                </span>
              </a>
            </div>
          ) : null}
        </header>

        <div className="mt-8">
          <Direccion informe={informe} locale={resolvedLocale} eyebrow={labels.direccionEyebrow} />
        </div>

        {/* Índice en la página: útil en pantallas donde no aparece el índice lateral y para lectores de pantalla. */}
        <nav aria-labelledby="indice-informe" className="mt-10 print:hidden">
          <h2 id="indice-informe" className="m-0 font-[family-name:var(--font-body)] text-[12px] font-semibold uppercase tracking-[0.2em] text-[color:var(--ui-accent-ink)]">
            {labels.indice}
          </h2>
          <ol className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
            {seccionesIndice.map((seccion, index) => (
              <li key={seccion.id}>
                <a
                  href={`#${seccion.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--ui-border)] px-3.5 py-2 text-[13px] leading-none text-[color:var(--ui-ink-2)] no-underline outline-none transition-[border-color,background-color] duration-[var(--motion-fast)] ease-[var(--easing-standard)] hover:border-dorado-600 hover:bg-[color:var(--ui-bg-muted)] focus-visible:shadow-[var(--shadow-focus)]"
                >
                  <span aria-hidden="true" className="tabular-nums text-[color:var(--ui-accent-ink)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {tituloSeccion(seccion)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-6">
          {informe.secciones.map((seccion) => (
            <section
              key={seccion.id}
              id={seccion.id}
              aria-labelledby={seccion.tipo === 'cierre' ? undefined : `${seccion.id}-titulo`}
              aria-label={seccion.tipo === 'cierre' ? seccion.texto : undefined}
              className="scroll-mt-28 border-t border-[color:var(--ui-border)] py-12 first:border-t-0 sm:py-14 print:break-inside-avoid"
            >
              <Bloque seccion={seccion} locale={resolvedLocale} />
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
