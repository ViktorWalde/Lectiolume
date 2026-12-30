import { Section, Work, asBlockId, asSectionId, asWorkId } from '../models';
import { LinkContext, linkProblems, linkTarget, resolveSectionLinks } from './links';

const W = asWorkId('decl');
const S_PTR = asSectionId('c-language-pointer');
const S_SD = asSectionId('c-language-sd');
const B_AUTO = asBlockId('c-language-auto.titulo.0');
const B_NULL = asBlockId('c-language-pointer.Null_pointers.0');

const ctx: LinkContext = {
  places: new Map([
    ['c/language/pointer.html', { workId: W, sectionId: S_PTR }],
    ['c/language/auto.html', { workId: W, sectionId: S_SD, blockId: B_AUTO }],
  ]),
  canonical: (path) => (path === 'c/language/types.html' ? 'c/language/pointer.html' : path),
  alias: (path) => (path === 'c/keyword/auto.html' ? 'c/language/auto.html' : null),
  blockIds: new Set([B_NULL]),
  siteBase: 'https://en.cppreference.com/w/',
};

const FROM = 'c/language/array.html';

describe('destino dos links do arquivo', () => {
  it('página publicada vira trecho do acervo, com o bloco da âncora se ele existe', () => {
    expect(linkTarget('pointer.html', FROM, ctx)).toEqual({
      workId: 'decl',
      sectionId: 'c-language-pointer',
    });
    expect(linkTarget('pointer.html#Null_pointers', FROM, ctx)).toEqual({
      workId: 'decl',
      sectionId: 'c-language-pointer',
      blockId: 'c-language-pointer.Null_pointers.0',
    });
    expect(linkTarget('pointer.html#Sem_bloco', FROM, ctx)?.blockId).toBeUndefined();
  });

  it('redirecionamento, palavra-chave e página juntada chegam ao lugar certo', () => {
    expect(linkTarget('types.html', FROM, ctx)?.sectionId).toBe('c-language-pointer');
    expect(linkTarget('../keyword/auto.html', FROM, ctx)).toEqual({
      workId: 'decl',
      sectionId: 'c-language-sd',
      blockId: 'c-language-auto.titulo.0',
    });
  });

  it('o resto vai para o site da fonte; externo fica; o que não é página sai', () => {
    expect(linkTarget('../string/byte/strlen.html#Notes', FROM, ctx)).toEqual({
      url: 'https://en.cppreference.com/w/c/string/byte/strlen#Notes',
    });
    expect(linkTarget('https://open-std.org/x', FROM, ctx)).toEqual({
      url: 'https://open-std.org/x',
    });
    expect(linkTarget('javascript:void(0)', FROM, ctx)).toBeNull();
    expect(linkTarget('../../common/image.svg', FROM, ctx)).toBeNull();
  });
});

describe('links de uma seção', () => {
  const section = (): Section => ({
    id: S_PTR,
    order: 1,
    title: 'Pointer',
    estimatedMin: 1,
    blocks: [
      {
        id: asBlockId('b.intro.0'),
        type: 'paragraph',
        segments: [
          { text: 'ver', link: { url: 'pointer.html' } },
          { text: 'nulo', link: { url: '#Null_pointers' } },
          { text: 'strlen', code: true, link: { url: '../string/byte/strlen.html' } },
        ],
      },
      {
        id: asBlockId('b.intro.1'),
        type: 'list',
        listItems: [[{ text: 'x', link: { url: 'javascript:x' } }]],
      },
    ],
  });

  it('resolve sem alterar a entrada, tira o que não leva a lugar nenhum e conta', () => {
    const original = section();
    const { section: s, stats } = resolveSectionLinks(original, W, 'c/language/pointer.html', ctx);
    expect(stats).toEqual({ internal: 1, external: 1, dropped: 2 });
    expect(s.blocks[0]).toMatchObject({
      type: 'paragraph',
      segments: [
        { text: 'ver' },
        { text: 'nulo', link: { workId: W, sectionId: S_PTR, blockId: B_NULL } },
        {
          text: 'strlen',
          code: true,
          link: { url: 'https://en.cppreference.com/w/c/string/byte/strlen' },
        },
      ],
    });
    expect(s.blocks[1]).toMatchObject({ type: 'list', listItems: [[{ text: 'x' }]] });
    expect(original.blocks[0]).toMatchObject({
      segments: expect.arrayContaining([{ text: 'ver', link: { url: 'pointer.html' } }]),
    });
  });

  it('acusa link interno para seção ou bloco que não existe', () => {
    const work: Work = {
      ...({} as Work),
      id: W,
      sections: [
        {
          ...section(),
          blocks: [
            {
              id: asBlockId('b.0'),
              type: 'paragraph',
              segments: [
                { text: 'a', link: { workId: W, sectionId: S_PTR } },
                { text: 'b', link: { workId: W, sectionId: asSectionId('sumiu') } },
                { text: 'c', link: { workId: W, sectionId: S_PTR, blockId: asBlockId('x') } },
              ],
            },
          ],
        },
      ],
    };
    expect(linkProblems([work])).toEqual([
      'b.0: link para seção inexistente: decl/sumiu',
      'b.0: link para bloco inexistente: x',
    ]);
  });
});
