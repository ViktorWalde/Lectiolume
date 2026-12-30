import { Page } from '@playwright/test';

const GLOSSARY_ENTRY = {
  term: 'Undefined Behavior',
  category: 'Norma C',
  definition:
    'Comportamento para o qual a norma não impõe nenhum requisito; o compilador pode assumir que nunca ocorre.',
  curiosity: 'Permite otimizações agressivas, mas exige atenção com limites de array e ponteiros.',
};

interface FixtureOptions {
  /** Remove `editions` do volume para testar o tradutor nativo do navegador (camada 2). */
  readonly singleEdition?: boolean;
}

/**
 * Injeta um verbete de glossário no manifesto e no primeiro parágrafo de "Tópicos diversos de C"
 * durante o teste E2E (os volumes do cppreference ainda não trazem verbetes embutidos).
 */
export async function withGlossaryFixture(page: Page, options: FixtureOptions = {}): Promise<void> {
  await page.route('**/content/manifest.json', async (route) => {
    const response = await route.fetch();
    const json = (await response.json()) as {
      works: { id: string; editions?: unknown }[];
      glossary?: Record<string, unknown>;
    };
    json.glossary = { ...(json.glossary ?? {}), [GLOSSARY_ENTRY.term]: GLOSSARY_ENTRY };
    if (options.singleEdition) {
      for (const w of json.works) {
        if (w.id === 'linguagem-c-diversos') delete w.editions;
      }
    }
    await route.fulfill({ response, json });
  });

  await page.route('**/content/cppreference-c/diversos.pt-BR.json', async (route) => {
    const response = await route.fetch();
    const work = (await response.json()) as {
      editions?: unknown;
      sections: {
        blocks: { type: string; segments?: { text: string; glossaryTerm?: string }[] }[];
      }[];
    };
    if (options.singleEdition) delete work.editions;
    const firstParagraph = work.sections[0]?.blocks.find((b) => b.type === 'paragraph');
    if (firstParagraph?.segments) {
      firstParagraph.segments.unshift(
        { text: GLOSSARY_ENTRY.term, glossaryTerm: GLOSSARY_ENTRY.term },
        { text: ': ' },
      );
    }
    await route.fulfill({ response, json: work });
  });
}
