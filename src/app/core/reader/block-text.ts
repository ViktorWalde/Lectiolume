import { ContentBlock, QuizQuestion, TextSegment } from '../models';

const joinSegments = (segments: readonly TextSegment[]): string =>
  segments.map((s) => s.text).join('');

/** Texto plano de um bloco, usado para busca, trechos de grifo e peso de paginação. */
export function extractBlockText(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
    case 'heading':
    case 'callout':
      return joinSegments(block.segments);
    case 'list':
      return block.listItems.map(joinSegments).join('\n');
    case 'code':
      return `${block.codeTitle ?? ''} ${block.codeContent}`;
    case 'table':
      return block.tableRows.flat().join(' ');
    case 'cards':
      return block.cards.map((c) => `${c.title} ${joinSegments(c.text)}`).join('\n');
    case 'quiz':
      return quizText(block.quiz);
  }
}

/** A pergunta e as alternativas; a resposta e a explicação ficam fora (não entregam na busca). */
function quizText(quiz: QuizQuestion): string {
  const parts = [joinSegments(quiz.prompt), quiz.code ?? '', ...quiz.options.map(joinSegments)];
  return parts.filter(Boolean).join('\n');
}
