import { extractBlockText } from '../reader/block-text';
import {
  BlockId,
  ContentBlock,
  Section,
  SectionId,
  SegmentLink,
  WorkId,
  asBlockId,
  asSectionId,
  asWorkId,
} from './index';

describe('contratos de tipos de conteúdo (A-6)', () => {
  it('união discriminada recusa blocos e links inválidos em tempo de compilação', () => {
    const id = asBlockId('b1');

    // @ts-expect-error bloco code exige language e codeContent
    const codeMissingContent: ContentBlock = { id, type: 'code', language: 'c' };
    // @ts-expect-error bloco heading exige headingLevel e segments
    const headingMissingLevel: ContentBlock = { id, type: 'heading', segments: [] };
    // @ts-expect-error bloco callout exige calloutKind e calloutTitle
    const calloutMissingKind: ContentBlock = {
      id,
      type: 'callout',
      calloutTitle: 'Nota',
      segments: [],
    };
    // @ts-expect-error bloco paragraph não aceita campo de lista
    const paragraphWithList: ContentBlock = { id, type: 'paragraph', segments: [], listItems: [] };
    // @ts-expect-error bloco table exige tableRows
    const tableMissingRows: ContentBlock = { id, type: 'table', tableHeaders: ['A'] };
    // @ts-expect-error link interno exige sectionId
    const brokenInternal: SegmentLink = { workId: asWorkId('w') };
    // @ts-expect-error link não pode misturar destino interno e url externa
    const mixedLink: SegmentLink = {
      workId: asWorkId('w'),
      sectionId: asSectionId('s'),
      url: 'https://example.com',
    };

    expect([
      codeMissingContent,
      headingMissingLevel,
      calloutMissingKind,
      paragraphWithList,
      tableMissingRows,
      brokenInternal,
      mixedLink,
    ]).toHaveLength(7);
  });

  it('ids nominais impedem trocar WorkId, SectionId e BlockId de lugar', () => {
    const accept = (w: WorkId, s: SectionId, b: BlockId): string => `${w}/${s}#${b}`;
    const w = asWorkId('obra');
    const s = asSectionId('sec');
    const b = asBlockId('blk');

    expect(accept(w, s, b)).toBe('obra/sec#blk');
    // @ts-expect-error ordem invertida entre sectionId e blockId
    accept(w, b, s);
    // @ts-expect-error string solta não substitui WorkId
    accept('obra', s, b);
  });

  it('modelos são somente leitura em tempo de compilação', () => {
    const block: ContentBlock = {
      id: asBlockId('p1'),
      type: 'paragraph',
      segments: [{ text: 'Olá' }],
    };
    const section: Section = {
      id: asSectionId('s1'),
      order: 1,
      title: 'Introdução',
      estimatedMin: 1,
      blocks: [block],
    };

    const mutate = () => {
      // @ts-expect-error blocks é readonly
      section.blocks.push(block);
      // @ts-expect-error segments é readonly
      block.segments = [];
    };

    expect(typeof mutate).toBe('function');
    expect(section.blocks).toHaveLength(1);
  });

  it('extractBlockText cobre todos os oito tipos de bloco pelo discriminante', () => {
    const samples: readonly ContentBlock[] = [
      { id: asBlockId('1'), type: 'paragraph', segments: [{ text: 'parágrafo' }] },
      { id: asBlockId('2'), type: 'heading', headingLevel: 3, segments: [{ text: 'subtítulo' }] },
      {
        id: asBlockId('3'),
        type: 'callout',
        calloutKind: 'note',
        calloutTitle: 'Nota',
        segments: [{ text: 'destaque' }],
      },
      { id: asBlockId('4'), type: 'list', listItems: [[{ text: 'um' }], [{ text: 'dois' }]] },
      {
        id: asBlockId('5'),
        type: 'code',
        language: 'c',
        codeTitle: 'ex.c',
        codeContent: 'int x = 0;',
      },
      { id: asBlockId('6'), type: 'table', tableRows: [['a', 'b']] },
      {
        id: asBlockId('7'),
        type: 'cards',
        cards: [
          {
            title: 'Cartão',
            text: [{ text: 'resumo' }],
            link: { workId: asWorkId('w'), sectionId: asSectionId('s') },
          },
        ],
      },
      {
        id: asBlockId('8'),
        type: 'quiz',
        quiz: {
          prompt: [{ text: 'Pergunta?' }],
          options: [[{ text: 'A' }], [{ text: 'B' }]],
          answer: 0,
          explanation: [{ text: 'Explicação fora da busca.' }],
        },
      },
    ];

    expect(samples.map(extractBlockText)).toEqual([
      'parágrafo',
      'subtítulo',
      'destaque',
      'um\ndois',
      'ex.c int x = 0;',
      'a b',
      'Cartão resumo',
      'Pergunta?\nA\nB',
    ]);
  });
});
