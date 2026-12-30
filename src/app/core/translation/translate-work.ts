import { ContentBlock, Section, SectionId, TableBlock, Work } from '../models';
import {
  TranslateText,
  translateCells,
  translateItems,
  translatePiece,
  translateRows,
  translateSegments,
} from './translate-text';

export { keepSegments, looksLikeCode, translateSegments } from './translate-text';
export type { TranslateText } from './translate-text';

export interface TranslationPair {
  readonly source: string;
  readonly target: string;
}

export const samePair = (a: TranslationPair | null, b: TranslationPair | null): boolean =>
  a?.source === b?.source && a?.target === b?.target;

/** Português ⇄ inglês, pelo idioma principal (pt-BR → pt). Outro idioma: sem tradução. */
export function translationPair(language: string): TranslationPair | null {
  const base = language.toLowerCase().split('-')[0];
  if (base === 'pt') return { source: 'pt', target: 'en' };
  if (base === 'en') return { source: 'en', target: 'pt' };
  return null;
}

/**
 * Ordem de tradução: a seção aberta primeiro, depois as seguintes e, por fim, as anteriores.
 * Seção com idioma próprio (o guia em português de uma obra em inglês) fica como está.
 */
export function translationOrder(
  sections: readonly Section[],
  openId: SectionId | null,
): Section[] {
  const open = Math.max(
    0,
    sections.findIndex((s) => s.id === openId),
  );
  return [...sections.slice(open), ...sections.slice(0, open)].filter((s) => !s.language);
}

/** A obra com as seções já traduzidas no lugar das originais (mesmos ids). */
export function withTranslatedSections(
  work: Work,
  translated: ReadonlyMap<SectionId, Section>,
): Work {
  if (translated.size === 0) return work;
  return { ...work, sections: work.sections.map((s) => translated.get(s.id) ?? s) };
}

/** Seção traduzida e quantos trechos ficaram no original porque o tradutor falhou neles. */
export interface TranslatedSection {
  readonly section: Section;
  readonly failed: number;
}

/**
 * Traduz o título e os blocos de uma seção, um por vez (o tradutor do navegador atende em
 * fila). Bloco que falha fica no original. Devolve null se `cancelled` virar true no meio.
 */
export async function translateSection(
  section: Section,
  translate: TranslateText,
  cancelled: () => boolean,
): Promise<TranslatedSection | null> {
  let failed = 0;
  const attempt = async <T>(original: T, work: () => Promise<T>): Promise<T> => {
    try {
      return await work();
    } catch {
      failed++;
      return original;
    }
  };
  const title = await attempt(section.title, () => translate(section.title));
  const blocks: ContentBlock[] = [];
  for (const block of section.blocks) {
    if (cancelled()) return null;
    blocks.push(await attempt(block, () => translateBlock(block, translate)));
  }
  return { section: { ...section, title, blocks }, failed };
}

/** Traduz o texto de um bloco. Código, código no meio do texto e termos do glossário não mudam. */
export async function translateBlock(
  block: ContentBlock,
  translate: TranslateText,
): Promise<ContentBlock> {
  switch (block.type) {
    case 'code':
    case 'cards':
    case 'quiz':
      return block;
    case 'table':
      return translateTableBlock(block, translate);
    case 'list':
      return { ...block, listItems: await translateItems(block.listItems, translate) };
    case 'callout':
      return {
        ...block,
        calloutTitle: await translatePiece(block.calloutTitle, translate),
        segments: await translateSegments(block.segments, translate),
      };
    case 'paragraph':
    case 'heading':
      return { ...block, segments: await translateSegments(block.segments, translate) };
  }
}

async function translateTableBlock(
  block: TableBlock,
  translate: TranslateText,
): Promise<TableBlock> {
  return {
    ...block,
    ...(block.tableCaption !== undefined && {
      tableCaption: await translatePiece(block.tableCaption, translate),
    }),
    ...(block.tableHeaders && {
      tableHeaders: await translateCells(block.tableHeaders, translate),
    }),
    tableRows: await translateRows(block.tableRows, translate),
  };
}
