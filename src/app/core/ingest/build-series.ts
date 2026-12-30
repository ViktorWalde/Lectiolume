import { LearningTrack, Work, asWorkId } from '../models';
import { isAuthored } from './guide';
import {
  addStats,
  emptyLinkStats,
  LinkContext,
  linkProblems,
  LinkStats,
  resolveSectionLinks,
} from './links';
import {
  draftSeries,
  joinedHeadingId,
  SeriesInput,
  seriesPages,
  seriesPlaces,
  seriesTrack,
} from './series';

/** O que a ingestão sabe dos arquivos e do site para resolver os links (tools/ingest). */
export type SiteLinks = Omit<LinkContext, 'places' | 'blockIds'>;

export interface BuiltSeries {
  readonly works: Work[];
  readonly track: LearningTrack;
  /** Problemas que impedem publicar: página sem volume, cartão faltando, link quebrado. */
  readonly problems: string[];
  readonly links: LinkStats;
}

/**
 * Monta a série inteira: resolve os links de cada página (com o caminho dela, antes de juntar
 * páginas), divide em volumes com a apresentação e os exercícios, resolve os links do guia e
 * confere que todo link interno chega a um bloco que existe.
 */
export function buildSeries(input: SeriesInput, site: SiteLinks): BuiltSeries {
  const places = seriesPlaces(input);
  const pages = seriesPages(input);
  const blockIds = new Set(pages.flatMap((p) => p.section.blocks.map((b) => b.id)));
  const merged = pages.filter((p) => input.spec.merges?.[p.path]);
  for (const page of merged) blockIds.add(joinedHeadingId(page.section));
  const ctx: LinkContext = { ...site, places, blockIds };

  const links = emptyLinkStats();
  const resolvedPages = pages.map((page) => {
    const workId = places.get(page.path)?.workId ?? asWorkId('');
    const { section, stats } = resolveSectionLinks(page.section, workId, page.path, ctx);
    addStats(links, stats);
    return { ...page, section };
  });
  const draft = draftSeries({ ...input, pages: resolvedPages });
  const works = draft.works.map((work) => ({
    ...work,
    sections: work.sections.map((section) => {
      if (!isAuthored(section)) return section;
      const resolved = resolveSectionLinks(section, work.id, '', ctx);
      addStats(links, resolved.stats);
      return resolved.section;
    }),
  }));
  return {
    works,
    track: seriesTrack(input.spec, input.guides),
    problems: [...draft.problems, ...linkProblems(works)],
    links,
  };
}
