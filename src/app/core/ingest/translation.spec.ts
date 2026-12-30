import {
  ContentBlock,
  ParagraphBlock,
  Section,
  SegmentLink,
  asBlockId,
  asSectionId,
} from '../models';
import type { VolumePage } from './guide';
import { emptyReport, translatePage, TranslationInput } from './translation';
import { fromMarkup, toMarkup } from './translation-markup';
import { textHash } from './text-hash';
import { pendingText } from './translation-pending';
import {
  blockSource,
  keepsAsIs,
  parseDictionary,
  parseTranslationFile,
  translateMarks,
} from './translation-source';

const LINK: SegmentLink = { url: 'pointer.html' };

const paragraph: ParagraphBlock = {
  id: asBlockId('s.intro.0'),
  type: 'paragraph',
  segments: [
    { text: 'A ' },
    { text: 'pointer', link: LINK },
    { text: ' to ' },
    { text: 'int', code: true },
    { text: ' (since C99).' },
  ],
};

function page(blocks: ContentBlock[], title = 'Pointer declaration'): VolumePage {
  const section: Section = { id: asSectionId('s'), order: 1, title, estimatedMin: 1, blocks };
  return { path: 'c/s.html', section };
}

const input = (file: string, dictionary = ''): TranslationInput => ({
  sections: new Map([['s', parseTranslationFile(file)]]),
  dictionary: parseDictionary(dictionary),
  authored: new Map(),
  noteTitle: 'Nota do Lectiolume',
});

describe('marcação do texto a traduzir', () => {
  it('código entre crases, links pelo número; volta igual ao original', () => {
    const links: SegmentLink[] = [];
    const text = toMarkup(paragraph.segments, links);
    expect(text).toBe('A [pointer](1) to `int` (since C99).');
    expect(links).toEqual([LINK]);
    expect(fromMarkup(text, links)).toEqual(paragraph.segments);
  });

  it('código com crase usa crase dupla; crase e barra soltas no texto vão escapadas', () => {
    const links: SegmentLink[] = [];
    const segments = [{ text: "'`'", code: true }, { text: ' and a ` tick\\' }];
    const text = toMarkup(segments, links);
    expect(text).toBe("``'`'`` and a \\` tick\\\\");
    expect(fromMarkup(text, links)).toEqual(segments);
  });

  it('recusa link que o original não tem e crase sem par', () => {
    expect(() => fromMarkup('[x](2)', [LINK])).toThrow('link 2');
    expect(() => fromMarkup('um `dois', [])).toThrow('crase sem par');
  });
});

describe('o que fica como está', () => {
  it('código, nomes de tipo do C, siglas e citações da norma não pedem tradução', () => {
    expect(keepsAsIs('`int x;`')).toBe(true);
    expect(keepsAsIs('unsigned long int (until C99)')).toBe(true);
    expect(keepsAsIs('IEEE-754')).toBe(true);
    expect(keepsAsIs('6.7.9/12-39 Initialization (p: 101-105)')).toBe(true);
    expect(keepsAsIs('J.2 Undefined behavior')).toBe(true);
    expect(keepsAsIs('4 Conformance (p: 9-10)')).toBe(true);
    expect(keepsAsIs('4/2 Undefined behavior (p: 8)')).toBe(true);
    expect(keepsAsIs('Annex L Analyzability (p: 652-653)')).toBe(true);
    expect(keepsAsIs('8 bits in a byte')).toBe(false);
    expect(keepsAsIs('Left-to-right')).toBe(false);
    expect(keepsAsIs('Output:')).toBe(false);
    // `and`, `or` e `not` também são palavras do inglês: sem crase, pedem tradução.
    expect(keepsAsIs('u or U')).toBe(false);
    expect(keepsAsIs('and')).toBe(false);
    expect(keepsAsIs('`and`')).toBe(true);
  });

  it('as marcas de versão saem em português', () => {
    expect(
      translateMarks('long long (since C99), x (until C23), y (optional), z (since C++11)'),
    ).toBe('long long (desde C99), x (até C23), y (opcional), z (desde C++11)');
  });
});

describe('edição traduzida', () => {
  const hash = blockSource(paragraph)?.hash ?? '';

  it('aplica a tradução do arquivo da seção, com o link e o código do original', () => {
    const file = `# comentário\n[title] ${textHash('Pointer declaration')}\nDeclaração de ponteiro\n\n[s.intro.0] ${hash}\nUm [ponteiro](1) para \`int\` (desde C99).\n`;
    const report = emptyReport();
    const out = translatePage(page([paragraph]), input(file), report);
    expect(out.section.title).toBe('Declaração de ponteiro');
    expect(out.section.blocks[0]).toEqual({
      ...paragraph,
      segments: [
        { text: 'Um ' },
        { text: 'ponteiro', link: LINK },
        { text: ' para ' },
        { text: 'int', code: true },
        { text: ' (desde C99).' },
      ],
    });
    expect(report).toMatchObject({ translated: 1, missing: [], stale: [], problems: [] });
  });

  it('original mudou: o bloco fica em inglês e conta como desatualizado', () => {
    const report = emptyReport();
    const out = translatePage(page([paragraph]), input('[s.intro.0] 0000000000\nVelho.'), report);
    expect(out.section.blocks[0]).toBe(paragraph);
    expect(report.stale).toEqual(['s.intro.0']);
  });

  it('título que fica como está ganha as marcas de versão em português', () => {
    const report = emptyReport();
    const title = '_Alignas (since C11) (deprecated in C23), alignas (since C23)';
    const out = translatePage(page([], title), input(''), report);
    expect(out.section.title).toBe('_Alignas (desde C11) (obsoleto no C23), alignas (desde C23)');
    expect(report.missing).toEqual([]);
  });

  it('tradução sem o código do original é um problema, não uma tradução', () => {
    const report = emptyReport();
    translatePage(page([paragraph]), input(`[s.intro.0] ${hash}\nUm [ponteiro](1).`), report);
    expect(report.problems[0]).toContain('código diferente do original');
  });

  it('dicionário e o que fica como está traduzem listas e tabelas sem arquivo', () => {
    const list: ContentBlock = {
      id: asBlockId('s.References.1'),
      type: 'list',
      listItems: [
        [{ text: 'C17 standard (ISO/IEC 9899:2018):' }],
        [{ text: '6.5.3 Unary operators' }],
      ],
    };
    const table: ContentBlock = {
      id: asBlockId('s.intro.2'),
      type: 'table',
      tableHeaders: ['Operator', 'Associativity'],
      tableRows: [['++\n--', 'Left-to-right']],
    };
    const dictionary =
      'C17 standard (ISO/IEC 9899:2018): => Norma C17 (ISO/IEC 9899:2018):\nOperator => Operador\nAssociativity => Associatividade\nLeft-to-right => Da esquerda para a direita';
    const report = emptyReport();
    const out = translatePage(page([list, table], 'sizeof'), input('', dictionary), report);
    expect(out.section.blocks[0]).toMatchObject({
      listItems: [
        [{ text: 'Norma C17 (ISO/IEC 9899:2018):' }],
        [{ text: '6.5.3 Unary operators' }],
      ],
    });
    expect(out.section.blocks[1]).toMatchObject({
      tableHeaders: ['Operador', 'Associatividade'],
      tableRows: [['++\n--', 'Da esquerda para a direita']],
    });
    expect(report).toMatchObject({ translated: 2, missing: [] });
  });

  it('pendências: só o que falta, no formato do arquivo, com o original no lugar do texto', () => {
    const table: ContentBlock = {
      id: asBlockId('s.intro.1'),
      type: 'table',
      tableRows: [['int', 'Left-to-right']],
    };
    const text = pendingText(page([paragraph, table]), input(''));
    expect(text).toBe(
      [
        `[title] ${textHash('Pointer declaration')}\nPointer declaration`,
        `[s.intro.0] ${hash}\nA [pointer](1) to \`int\` (since C99).`,
        `[s.intro.1] ${blockSource(table)?.hash}\nLeft-to-right => `,
      ].join('\n\n'),
    );
  });

  it('tabela com uma linha sem tradução fica no original, conta como faltando e vai para as pendências', () => {
    const table: ContentBlock = {
      id: asBlockId('s.intro.1'),
      type: 'table',
      tableRows: [['Suffix', 'u or U']],
    };
    const tableHash = blockSource(table)?.hash;
    const file = `[s.intro.1] ${tableHash}\nSuffix => Sufixo`;
    const report = emptyReport();
    const out = translatePage(page([table], 'sizeof'), input(file), report);
    expect(out.section.blocks[0]).toBe(table);
    expect(report).toMatchObject({ translated: 0, missing: ['s.intro.1'], problems: [] });
    expect(pendingText(page([table], 'sizeof'), input(file))).toBe(
      `[s.intro.1] ${tableHash}\nu or U => `,
    );
  });

  it('lista traduzida no arquivo precisa ter os mesmos itens', () => {
    const list: ContentBlock = {
      id: asBlockId('s.x.0'),
      type: 'list',
      listItems: [[{ text: 'one' }], [{ text: 'two' }]],
    };
    const report = emptyReport();
    const file = `[s.x.0] ${blockSource(list)?.hash}\n- um`;
    translatePage(page([list]), input(file), report);
    expect(report.problems).toEqual(['s.x.0: 1 itens na tradução, 2 no original']);
  });
});
