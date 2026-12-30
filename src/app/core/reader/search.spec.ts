import { buildWork } from '../../testing/content-fixtures';
import { Work, asBlockId, asSectionId } from '../models';
import { countTopics, filterCatalog, searchInWork, searchWorks } from './search';

const WORKS: readonly Work[] = [
  {
    ...buildWork({ id: 'cpp-moderno', sections: 2, blocksPerSection: 2 }),
    title: 'C++ Moderno',
    topics: ['C++', 'Linguagem'],
    sections: [
      {
        id: asSectionId('s1'),
        order: 1,
        title: 'Tratamento de erros',
        estimatedMin: 5,
        blocks: [
          {
            id: asBlockId('b1'),
            type: 'paragraph',
            segments: [{ text: 'Uso de std::expected para compor caminhos de erro.' }],
          },
          {
            id: asBlockId('b2'),
            type: 'paragraph',
            segments: [{ text: 'Outro bloco de texto de exemplo com detalhes.' }],
          },
        ],
      },
      {
        id: asSectionId('s2'),
        order: 2,
        title: 'Padrões',
        estimatedMin: 5,
        blocks: [
          {
            id: asBlockId('b3'),
            type: 'paragraph',
            segments: [{ text: 'Mais um exemplo de std::expected em bibliotecas.' }],
          },
        ],
      },
    ],
  },
  {
    ...buildWork({ id: 'embarcados-livro', sections: 1, blocksPerSection: 1 }),
    title: 'Firmware Determinístico',
    format: 'book',
    topics: ['Embarcados', 'C'],
  },
  {
    ...buildWork({ id: 'kotlin-guia', sections: 1, blocksPerSection: 1 }),
    title: 'Kotlin e Coroutines',
    topics: ['Kotlin'],
  },
  {
    ...buildWork({ id: 'robotica-guia', sections: 1, blocksPerSection: 1 }),
    title: 'Sistemas Autônomos',
    topics: ['Robótica'],
  },
];

describe('filterCatalog', () => {
  const all = { query: '', topic: null, format: 'all' as const };

  it('returns the full catalog without filters', () => {
    expect(filterCatalog(WORKS, all)).toHaveLength(WORKS.length);
  });

  it('filters by format and topic together', () => {
    const out = filterCatalog(WORKS, { ...all, format: 'book', topic: 'Embarcados' });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((w) => w.format === 'book' && w.topics.includes('Embarcados'))).toBe(true);
  });

  it('matches the query case-insensitively against title, author, summary and topics', () => {
    expect(filterCatalog(WORKS, { ...all, query: '  KOTLIN ' }).map((w) => w.id)).toContain(
      'kotlin-guia',
    );
  });
});

describe('searchWorks', () => {
  it('returns everything for a blank query', () => {
    expect(searchWorks(WORKS, '   ')).toBe(WORKS);
  });

  it('finds works by topic', () => {
    expect(searchWorks(WORKS, 'robótica').map((w) => w.id)).toEqual(['robotica-guia']);
  });
});

describe('searchInWork', () => {
  const work = WORKS[0];

  it('ignores queries shorter than two characters', () => {
    expect(searchInWork(work, 'a')).toEqual([]);
  });

  it('returns one hit per matching block with a context snippet', () => {
    const hits = searchInWork(work, 'std::expected');
    expect(hits.length).toBeGreaterThan(0);
    for (const h of hits) {
      expect(h.snippet.toLowerCase()).toContain('std::expected');
      expect(work.sections.find((s) => s.id === h.sectionId)).toBeDefined();
    }
    expect(new Set(hits.map((h) => h.blockId)).size).toBe(hits.length);
  });

  it('respects the result limit', () => {
    expect(searchInWork(work, 'e', 3).length).toBe(0);
    expect(searchInWork(work, 'de', 2).length).toBeLessThanOrEqual(2);
  });
});

describe('countTopics', () => {
  it('counts each topic once per work', () => {
    const total = countTopics(WORKS).reduce((acc, t) => acc + t.count, 0);
    expect(total).toBe(WORKS.reduce((acc, w) => acc + w.topics.length, 0));
  });
});
