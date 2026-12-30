import { ContentBlock, Section, SegmentLink, TextSegment, Work } from '../models';

/** Todos os links presentes num bloco, para validação da série. */
function blockLinks(block: ContentBlock): SegmentLink[] {
  const fromSegs = (segs: readonly TextSegment[]): SegmentLink[] =>
    segs.flatMap((s) => (s.link ? [s.link] : []));
  switch (block.type) {
    case 'paragraph':
    case 'heading':
    case 'callout':
      return fromSegs(block.segments);
    case 'list':
      return block.listItems.flatMap(fromSegs);
    case 'cards':
      return block.cards.flatMap((c) => [c.link, ...fromSegs(c.text)]);
    case 'quiz':
      return [
        ...fromSegs(block.quiz.prompt),
        ...block.quiz.options.flatMap(fromSegs),
        ...fromSegs(block.quiz.explanation),
        ...(block.quiz.review ? [block.quiz.review.link] : []),
      ];
    case 'code':
    case 'table':
      return [];
  }
}

/** Links da série que não levam a lugar nenhum: obra, seção ou bloco que não existe. */
export function linkProblems(works: readonly Work[]): string[] {
  const sections = new Map(works.flatMap((w) => w.sections.map((s) => [`${w.id}/${s.id}`, s])));
  const blocks = works.flatMap((w) => w.sections.flatMap((s) => s.blocks));
  return blocks.flatMap((block) =>
    blockLinks(block)
      .map((link) => brokenLink(link, sections))
      .filter((p): p is string => !!p)
      .map((p) => `${block.id}: ${p}`),
  );
}

function brokenLink(link: SegmentLink, sections: ReadonlyMap<string, Section>): string | null {
  if (link.url !== undefined) {
    return /^https?:\/\//i.test(link.url) ? null : `link não resolvido: ${link.url}`;
  }
  const section = sections.get(`${link.workId}/${link.sectionId}`);
  if (!section) return `link para seção inexistente: ${link.workId}/${link.sectionId}`;
  if (link.blockId && !section.blocks.some((b) => b.id === link.blockId)) {
    return `link para bloco inexistente: ${link.blockId}`;
  }
  return null;
}
