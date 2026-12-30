import { ContentBlock, Section, asBlockId, asSectionId } from '../models';
import { applyExampleRules } from './examples';
import type { VolumePage } from './guide';

function page(blocks: ContentBlock[]): VolumePage {
  const section: Section = {
    id: asSectionId('s'),
    order: 1,
    title: 'Pointer declaration',
    estimatedMin: 1,
    blocks,
  };
  return { path: 'c/s.html', section };
}

const code = (id: string, codeContent: string): ContentBlock => ({
  id: asBlockId(id),
  type: 'code',
  language: 'c',
  codeContent,
  runnable: true,
});

describe('exemplos com ajuste', () => {
  it('tira o botão, troca compilador e opções e põe a nota nos dois idiomas sem alterar a entrada', () => {
    const pages = [
      page([code('s.a.0', 'int main(void) { f(); }'), code('s.b.0', 'int main(void) { g(); }')]),
    ];
    const {
      pages: out,
      problems,
      notes,
    } = applyExampleRules(pages, [
      { page: 'c/s.html', code: 'f();', why: 'trecho', runnable: false },
      {
        page: 'c/s.html',
        code: 'g();',
        why: 'clang',
        runWith: { compiler: 'clang' },
        note: { en: 'Runs with `clang`.', 'pt-BR': 'Roda com `clang`.' },
      },
    ]);
    expect(problems).toEqual([]);
    const blocks = out[0].section.blocks;
    expect(
      blocks.map((b) => [
        b.id,
        b.type === 'code' ? b.runnable : undefined,
        b.type === 'code' ? b.runWith?.compiler : undefined,
      ]),
    ).toEqual([
      ['s.a.0', undefined, undefined],
      ['s.b.0', true, 'clang'],
      ['s.b.0.nota', undefined, undefined],
    ]);
    expect(blocks[2]).toMatchObject({ type: 'callout', calloutTitle: 'Lectiolume note' });
    expect(notes.get(asBlockId('s.b.0.nota'))).toBe('Roda com `clang`.');
    expect(pages[0].section.blocks).toHaveLength(2);
  });

  it('regra que não acha exatamente um exemplo é um problema', () => {
    const pages = [page([code('s.a.0', 'int main(void) {}')])];
    const { problems } = applyExampleRules(pages, [
      { page: 'c/s.html', code: 'nada', why: 'x', runnable: false },
    ]);
    expect(problems).toEqual(['exemplo c/s.html "nada": 0 blocos, e não 1']);
  });
});
