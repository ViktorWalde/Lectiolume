import { WorkId, WorkSummary } from '../models';
import { LicenseTerms, licenseLabel, licenseTerms } from './licenses';
import { SOURCE_CATALOG } from './source-catalog';
import { SourceRecord, SourceUse, sourceUse, translationLicense } from './sources';

/** Uma série ou obra publicada no acervo, resumida para a página de créditos e licenças. */
export interface PublishedCredit {
  readonly id: string;
  readonly title: string;
  readonly volumeCount: number;
  readonly firstWorkId: WorkId;
  readonly author: string;
  readonly versionLabel: string;
  readonly licenseCode: string | null;
  readonly licenseLabel: string | null;
  readonly licenseUrl: string | null;
  readonly sourceUrl: string | null;
  readonly attribution: string;
  readonly translated: boolean;
}

/** Uma fonte avaliada em SOURCE_CATALOG pronta para exibição na página de créditos e licenças. */
export interface CatalogSourceCredit {
  readonly source: SourceRecord;
  readonly use: SourceUse;
  readonly inCatalog: boolean;
  readonly licenseLabel: string;
  readonly licenseName: string;
  readonly licenseUrl: string | null;
  readonly obligations: readonly string[];
  /** Nota exibida sob a fonte: a do catálogo ou, em fontes só de referência, o motivo da licença. */
  readonly note: string | null;
  readonly translationLicenseLabel: string | null;
}

/**
 * Agrupa as obras publicadas por série (ou individualmente, se fora de série) para a lista
 * "No acervo" da página Créditos e licenças.
 */
export function publishedCredits(works: readonly WorkSummary[]): readonly PublishedCredit[] {
  const groups = new Map<string, WorkSummary[]>();
  for (const work of works) {
    const key = work.series?.id ?? work.id;
    const list = groups.get(key) ?? [];
    list.push(work);
    groups.set(key, list);
  }
  return Array.from(groups, ([id, list]) => buildPublishedCredit(id, list));
}

function buildPublishedCredit(id: string, list: readonly WorkSummary[]): PublishedCredit {
  const first = list[0];
  const terms = first.licenseCode ? licenseTerms(first.licenseCode) : undefined;
  return {
    id,
    title: first.series?.title ?? first.title,
    volumeCount: list.length,
    firstWorkId: first.id,
    author: first.author,
    versionLabel: first.versionLabel,
    licenseCode: first.licenseCode,
    licenseLabel: first.licenseCode ? licenseLabel(first.licenseCode) : null,
    licenseUrl: terms?.url ?? null,
    sourceUrl: first.sourceUrl,
    attribution: first.attribution,
    translated: list.some((w) => w.editions?.some((e) => e.kind === 'translation')),
  };
}

/** Licenças únicas adotadas pelas obras publicadas no acervo atual. */
export function publishedLicenses(works: readonly WorkSummary[]): readonly LicenseTerms[] {
  const seen = new Set<string>();
  const result: LicenseTerms[] = [];
  for (const work of works) {
    if (!work.licenseCode || seen.has(work.licenseCode)) continue;
    const terms = licenseTerms(work.licenseCode);
    if (!terms) continue;
    seen.add(work.licenseCode);
    result.push(terms);
  }
  return result;
}

/**
 * Todas as fontes avaliadas em SOURCE_CATALOG, com a decisão de uso (traduzir ou referência),
 * os termos da licença e se a fonte já tem obra publicada no acervo atual.
 */
export function catalogCredits(
  works: readonly WorkSummary[],
  catalog: readonly SourceRecord[] = SOURCE_CATALOG,
): readonly CatalogSourceCredit[] {
  return catalog.map((source) => {
    const terms = licenseTerms(source.license);
    const use = sourceUse(source);
    const translatedSpdx = translationLicense(source);
    const obligations = terms?.obligations ?? [];
    return {
      source,
      use,
      inCatalog: works.some((w) => matchesSource(w.sourceUrl, source.url)),
      licenseLabel: licenseLabel(source.license),
      licenseName: terms?.name ?? source.license,
      licenseUrl: terms?.url ?? null,
      obligations,
      note: sourceNote(source, use, obligations),
      translationLicenseLabel: translatedSpdx ? licenseLabel(translatedSpdx) : null,
    };
  });
}

function sourceNote(
  source: SourceRecord,
  use: SourceUse,
  obligations: readonly string[],
): string | null {
  if (source.note) return source.note;
  return use === 'reference' && obligations[0] ? asSentence(obligations[0]) : null;
}

function asSentence(text: string): string {
  const capitalized = text.charAt(0).toUpperCase() + text.slice(1);
  return capitalized.endsWith('.') ? capitalized : `${capitalized}.`;
}

function matchesSource(workUrl: string | null, sourceUrl: string): boolean {
  if (!workUrl) return false;
  return workUrl.startsWith(sourceUrl);
}
