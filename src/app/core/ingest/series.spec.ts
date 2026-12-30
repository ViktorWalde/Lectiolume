import { ContentBlock, Section, WorkMeta, asBlockId, asSectionId } from '../models';
import { buildSeries } from './build-series';
import { authoredSegments, GuideLanguage, VolumeGuide, VolumePage } from './guide';
import { guideProblems } from './guide-checks';
import { SeriesSpec } from './series';

const heading = (sid: string, anchor: string, text: string): ContentBlock => ({
  id: asBlockId(`${sid}.${anchor}.0`),
  type: 'heading',
  headingLevel: 3,
  segments: [{ text }],
});
const paragraph = (id: string, text: string, url?: string): ContentBlock => ({
  id: asBlockId(id),
  type: 'paragraph',
  segments: [url ? { text, link: { url } } : { text }],
});

function page(path: string, title: string, blocks: ContentBlock[]): VolumePage {
  const id = asSectionId(path.replace(/\.html$/, '').replace(/[^A-Za-z0-9_-]+/g, '-'));
  const section: Section = { id, order: 0, title, estimatedMin: 1, blocks };
  return { path, section };
}

const segs = (b?: ContentBlock) =>
  b && (b.type === 'paragraph' || b.type === 'heading' || b.type === 'callout') ? b.segments : [];

const pages = (): VolumePage[] => [
  page('c/index.html', 'Index', [paragraph('c-index.intro.0', 'Índice')]),
  page('c/a.html', 'A', [
    paragraph('c-a.intro.0', 'veja b', 'b.html#Parte'),
    paragraph('c-a.intro.1', 'veja mini', 'mini.html'),
    heading('c-a', 'See_also', 'See also'),
    paragraph('c-a.See_also.1', 'fora', 'x/y.html'),
  ]),
  page('c/mini.html', 'Mini', [paragraph('c-mini.intro.0', 'Quase nada.')]),
  page('c/b.html', 'B', [
    heading('c-b', 'Parte', 'Parte'),
    paragraph('c-b.Parte.1', 'Texto de b.'),
  ]),
];

const guide = (key: string, cards: Record<string, string>): VolumeGuide => ({
  key,
  title: `Volume ${key}`,
  summary: 'Resumo.',
  objective: 'Objetivo.',
  intro: ['Comece por [A](c/a.html) e use `int`.'],
  cards,
  quiz: [
    {
      prompt: 'Qual?',
      code: 'int x;',
      options: ['um', 'dois'],
      answer: 1,
      explanation: 'Porque sim.',
      review: 'c/b.html#Parte',
    },
  ],
});

const spec: SeriesSpec = {
  id: 'serie',
  title: { 'pt-BR': 'Série', en: 'Series' },
  volumes: [
    { key: 'um', categories: [] },
    { key: 'dois', categories: [] },
  ],
  merges: { 'c/mini.html': 'c/a.html' },
  drop: ['c/index.html'],
  track: { subtitle: 'Do começo ao fim', level: 'Iniciante', accent: 'amber' },
};

const meta = { id: 'base', title: 'Base', language: 'en' } as WorkMeta;

function build(
  cardsOfOne: Record<string, string> = { 'c/a.html': 'Sobre A.' },
  language: GuideLanguage = 'pt-BR',
) {
  const assigned = new Map([
    ['c/a.html', 'um'],
    ['c/mini.html', 'um'],
    ['c/b.html', 'dois'],
  ]);
  const guides = [guide('um', cardsOfOne), guide('dois', { 'c/b.html': 'Sobre B.' })];
  const input = { spec, language, guides, meta, pages: pages(), assigned, codeLanguage: 'c' };
  const site = { canonical: (p: string) => p, alias: () => null, siteBase: 'https://site/w/' };
  return buildSeries(input, site);
}

describe('série de volumes', () => {
  it('divide em volumes com apresentação, páginas e exercícios, e a ficha da série', () => {
    const { works, problems } = build();
    expect(problems).toEqual([]);
    expect(works.map((w) => [w.id, w.sections.map((s) => s.id)])).toEqual([
      ['serie-um', ['apresentacao-um', 'c-a', 'exercicios-um']],
      ['serie-dois', ['apresentacao-dois', 'c-b', 'exercicios-dois']],
    ]);
    expect(works[1].series).toEqual({ id: 'serie', title: 'Série', volume: 2, volumes: 2 });
    expect(works[1].subtitle).toBe('Série · volume 2 de 2');
    expect(works[0].sections.map((s) => s.order)).toEqual([1, 2, 3]);
  });

  it('junta a página quase vazia antes das partes de referência, com um subtítulo', () => {
    const a = build().works[0].sections[1];
    expect(a.blocks.map((b) => b.id)).toEqual([
      'c-a.intro.0',
      'c-a.intro.1',
      'c-mini.titulo.0',
      'c-mini.intro.0',
      'c-a.See_also.0',
      'c-a.See_also.1',
    ]);
    expect(segs(a.blocks[2])).toEqual([{ text: 'Mini' }]);
  });

  it('resolve links entre volumes, para a página juntada e para fora', () => {
    const [um] = build().works;
    const a = um.sections[1];
    expect(segs(a.blocks[0])[0].link).toEqual({
      workId: 'serie-dois',
      sectionId: 'c-b',
      blockId: 'c-b.Parte.0',
    });
    expect(segs(a.blocks[1])[0].link).toEqual({
      workId: 'serie-um',
      sectionId: 'c-a',
      blockId: 'c-mini.titulo.0',
    });
    expect(segs(a.blocks.at(-1))[0].link).toEqual({ url: 'https://site/w/c/x/y' });
  });

  it('a apresentação tem os cartões e o caminho seguinte; os exercícios, o link para rever', () => {
    const [um] = build().works;
    const intro = um.sections[0];
    expect(intro.title).toBe('Apresentação');
    const cardsBlock = intro.blocks.find((b) => b.type === 'cards');
    expect(cardsBlock?.cards).toEqual([
      { title: 'A', text: [{ text: 'Sobre A.' }], link: { workId: 'serie-um', sectionId: 'c-a' } },
    ]);
    const after = segs(intro.blocks.at(-1))
      .filter((s) => s.link)
      .map((s) => s.link);
    expect(after).toEqual([
      { workId: 'serie-um', sectionId: 'exercicios-um' },
      { workId: 'serie-dois', sectionId: 'apresentacao-dois' },
    ]);
    const quizBlock = um.sections[2].blocks.find((b) => b.type === 'quiz');
    expect(quizBlock?.quiz.codeLanguage).toBe('c');
    expect(quizBlock?.quiz.review?.link).toEqual({
      workId: 'serie-dois',
      sectionId: 'c-b',
      blockId: 'c-b.Parte.0',
    });
  });

  it('a edição em inglês tem o texto fixo e a ficha em inglês, com os mesmos ids', () => {
    const pt = build().works[0];
    const en = build(undefined, 'en').works[0];
    expect(en.subtitle).toBe('Series · volume 1 of 2');
    expect(en.series?.title).toBe('Series');
    expect(en.sections.map((s) => s.title)).toEqual(['Overview', 'A', 'Exercises']);
    const ids = (w: typeof pt) => w.sections.flatMap((s) => s.blocks.map((b) => b.id));
    expect(ids(en)).toEqual(ids(pt));
  });

  it('a trilha tem o texto do plano da série e um passo por volume', () => {
    const { track } = build();
    expect(track).toMatchObject({
      id: 'trilha-serie',
      title: 'Série',
      subtitle: 'Do começo ao fim',
      level: 'Iniciante',
      accent: 'amber',
    });
    expect(track.steps.map((s) => [s.workId, s.sectionId, s.linearOrder])).toEqual([
      ['serie-um', 'apresentacao-um', 1],
      ['serie-dois', 'apresentacao-dois', 2],
    ]);
  });

  it('acusa página sem cartão e cartão de página de fora', () => {
    expect(build({ 'c/b.html': 'Errado.' }).problems).toEqual([
      'um: página sem cartão: c/a.html',
      'um: cartão de página de fora: c/b.html',
    ]);
  });
});

describe('texto do guia', () => {
  it('lê `código` e [rótulo](destino), com código dentro do rótulo', () => {
    expect(authoredSegments('Veja [a função `main`](c/main.html) e `int`.')).toEqual([
      { text: 'Veja ' },
      { text: 'a função ', link: { url: 'c/main.html' } },
      { text: 'main', code: true, link: { url: 'c/main.html' } },
      { text: ' e ' },
      { text: 'int', code: true },
      { text: '.' },
    ]);
  });

  it('aceita código com colchetes no rótulo; o guia acusa a marcação que sobrou', () => {
    expect(authoredSegments('[`[[x]]`](c/x.html)')).toEqual([
      { text: '[[x]]', code: true, link: { url: 'c/x.html' } },
    ]);
    const problems = build({ 'c/a.html': 'Veja [isto](c/b.html e `aqui.' }).problems;
    expect(problems).toEqual(['um: marcação não lida: Veja [isto](c/b.html e `aqui.']);
  });

  it('título, resumo e objetivo são texto puro: o guia acusa marcação neles', () => {
    const plain = { ...guide('um', { 'c/a.html': 'Sobre A.' }), objective: 'Usar `#include`.' };
    expect(guideProblems(plain, ['c/a.html'])).toEqual([
      'um: marcação em texto puro: Usar `#include`.',
    ]);
  });
});
