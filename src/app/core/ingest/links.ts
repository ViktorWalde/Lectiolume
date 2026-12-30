import {
  BlockId,
  ContentBlock,
  ContentCard,
  QuizQuestion,
  Section,
  SectionId,
  SegmentLink,
  TextSegment,
  WorkId,
  asBlockId,
} from '../models';
import { anchorId } from './block-sink';
import { resolveLink, sectionIdFor } from './scope';

export { linkProblems } from './link-checks';

/** Onde uma página do arquivo foi parar no acervo. */
export interface PagePlace {
  readonly workId: WorkId;
  readonly sectionId: SectionId;
  /** Página juntada a outra: o subtítulo que a abre. */
  readonly blockId?: BlockId;
}

export interface LinkContext {
  /** Páginas publicadas, pelo caminho oficial. */
  readonly places: ReadonlyMap<string, PagePlace>;
  /** Caminho oficial (um redirecionamento vira o destino). */
  readonly canonical: (path: string) => string;
  /** Página que só aponta para outra (a de uma palavra-chave): a página de destino. */
  readonly alias: (path: string) => string | null;
  /** Ids de todos os blocos publicados, para conferir a âncora do link. */
  readonly blockIds: ReadonlySet<BlockId>;
  /** Endereço do site que corresponde à raiz do arquivo. */
  readonly siteBase: string;
}

export interface LinkStats {
  internal: number;
  external: number;
  dropped: number;
}

export const emptyLinkStats = (): LinkStats => ({ internal: 0, external: 0, dropped: 0 });

/**
 * Destino de um `href` do arquivo, visto da página `from`: um trecho do acervo, se a página foi
 * publicada (com o bloco da âncora, se ele existe); senão, a página no site da fonte. null para
 * o que não é página (imagem, `javascript:`).
 */
export function linkTarget(href: string, from: string, ctx: LinkContext): SegmentLink | null {
  if (/^https?:\/\//i.test(href)) return { url: href };
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) return null;
  const [pathPart, fragment] = splitHash(href);
  const path = pathPart ? resolveLink(from, pathPart) : from;
  if (!path?.endsWith('.html')) return null;
  return placeOf(path, fragment, ctx) ?? { url: siteUrl(ctx.siteBase, path, fragment) };
}

function placeOf(path: string, fragment: string, ctx: LinkContext): SegmentLink | null {
  const direct = ctx.canonical(path);
  const page = ctx.places.has(direct) ? direct : ctx.alias(direct);
  const place = page ? ctx.places.get(page) : undefined;
  if (!page || !place) return null;
  const anchored = fragment ? asBlockId(`${sectionIdFor(page)}.${anchorId(fragment)}.0`) : null;
  const blockId = anchored && ctx.blockIds.has(anchored) ? anchored : place.blockId;
  return blockId
    ? { workId: place.workId, sectionId: place.sectionId, blockId }
    : { workId: place.workId, sectionId: place.sectionId };
}

function splitHash(href: string): [string, string] {
  const at = href.indexOf('#');
  if (at < 0) return [href.split('?')[0], ''];
  return [href.slice(0, at).split('?')[0], safeDecode(href.slice(at + 1))];
}

function safeDecode(fragment: string): string {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}

const siteUrl = (base: string, path: string, fragment: string): string =>
  base + path.replace(/\.html$/, '') + (fragment ? `#${fragment}` : '');

type ResolveLink = (link: SegmentLink | undefined) => SegmentLink | undefined;

/**
 * Troca o `href` guardado na conversão (inlineSegments, authoredSegments) pelo destino final,
 * em todos os blocos da seção, devolvendo uma seção nova sem alterar a entrada. Link para a
 * própria seção, sem âncora, sai: não leva a lugar nenhum. `from` é o caminho da página de
 * origem ('' no texto do guia).
 */
export function resolveSectionLinks(
  section: Section,
  workId: WorkId,
  from: string,
  ctx: LinkContext,
): { readonly section: Section; readonly stats: LinkStats } {
  const stats = emptyLinkStats();
  const pointless = (target: SegmentLink): boolean =>
    target.workId === workId && target.sectionId === section.id && !target.blockId;
  const resolve: ResolveLink = (link) => {
    if (!link?.url) return link;
    const target = linkTarget(link.url, from, ctx);
    if (!target || pointless(target)) {
      stats.dropped++;
      return undefined;
    }
    stats[target.workId ? 'internal' : 'external']++;
    return target;
  };
  const blocks = section.blocks.map((block) => resolveBlock(block, resolve));
  return { section: { ...section, blocks }, stats };
}

function resolveBlock(block: ContentBlock, resolve: ResolveLink): ContentBlock {
  switch (block.type) {
    case 'paragraph':
    case 'heading':
    case 'callout':
      return { ...block, segments: resolveSegments(block.segments, resolve) };
    case 'list':
      return { ...block, listItems: block.listItems.map((i) => resolveSegments(i, resolve)) };
    case 'cards':
      return { ...block, cards: block.cards.map((c) => resolveCard(c, resolve)) };
    case 'quiz':
      return { ...block, quiz: resolveQuiz(block.quiz, resolve) };
    case 'code':
    case 'table':
      return block;
  }
}

const withoutLink = ({ link: _l, ...plain }: TextSegment): TextSegment => plain;

const resolveSegments = (segments: readonly TextSegment[], resolve: ResolveLink): TextSegment[] =>
  segments.map((seg) => {
    if (!seg.link) return seg;
    const link = resolve(seg.link);
    return link ? { ...seg, link } : withoutLink(seg);
  });

const resolveCard = (card: ContentCard, resolve: ResolveLink): ContentCard => ({
  ...card,
  text: resolveSegments(card.text, resolve),
  link: resolve(card.link) ?? card.link,
});

function resolveQuiz(quiz: QuizQuestion, resolve: ResolveLink): QuizQuestion {
  const reviewLink = quiz.review ? resolve(quiz.review.link) : undefined;
  return {
    ...quiz,
    prompt: resolveSegments(quiz.prompt, resolve),
    options: quiz.options.map((opt) => resolveSegments(opt, resolve)),
    explanation: resolveSegments(quiz.explanation, resolve),
    ...(quiz.review && reviewLink ? { review: { ...quiz.review, link: reviewLink } } : {}),
  };
}

export function addStats(into: LinkStats, more: LinkStats): void {
  into.internal += more.internal;
  into.external += more.external;
  into.dropped += more.dropped;
}
