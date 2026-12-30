import { Page } from '@playwright/test';

/**
 * Fixados, recentes e grifos já gravados no navegador, iguais a cada execução: a regressão
 * visual do acesso rápido não depende de cliques nem do relógio.
 */
const DIVERSOS = 'Tópicos diversos de C';
const EXCECOES = 'Exceções em C++';
const COMANDOS = 'Statements em C';

const QUICK_STATE: Record<string, unknown> = {
  'lectio.v1.pins': [
    {
      workId: 'linguagem-c-diversos',
      sectionId: null,
      workTitle: DIVERSOS,
      sectionTitle: null,
      at: 1,
    },
    {
      workId: 'linguagem-c-comandos',
      sectionId: 'c-language-for',
      workTitle: COMANDOS,
      sectionTitle: 'Loop for',
      at: 2,
    },
  ],
  'lectio.v1.recents': [
    {
      workId: 'linguagem-cpp-excecoes',
      sectionId: 'cpp-language-try',
      workTitle: EXCECOES,
      sectionTitle: 'Bloco try',
      at: 4,
    },
    {
      workId: 'linguagem-c-diversos',
      sectionId: 'c-language-conformance',
      workTitle: DIVERSOS,
      sectionTitle: 'Conformidade',
      at: 3,
    },
  ],
  'lectio.v1.annotations': [
    annotation(
      {
        workId: 'linguagem-cpp-excecoes',
        sectionId: 'apresentacao-excecoes',
        blockId: 'apresentacao-excecoes.intro.0',
      },
      'sage',
      6,
    ),
    annotation(
      {
        workId: 'linguagem-c-diversos',
        sectionId: 'apresentacao-diversos',
        blockId: 'apresentacao-diversos.intro.0',
      },
      'amber',
      5,
    ),
  ],
};

interface BlockRef {
  readonly workId: string;
  readonly sectionId: string;
  readonly blockId: string;
}

function annotation(ref: BlockRef, tone: string, at: number) {
  return {
    id: `${ref.workId}:${ref.blockId}`,
    ...ref,
    tone,
    bookmarked: true,
    note: '',
    excerpt: 'Trecho grifado para a regressão visual do caderno.',
    updatedAt: at,
  };
}

/** Grava o estado antes de o app ler o armazenamento, a cada carregamento da página. */
export async function seedQuickState(page: Page): Promise<void> {
  await page.addInitScript((state) => {
    for (const [key, value] of Object.entries(state))
      localStorage.setItem(key, JSON.stringify(value));
  }, QUICK_STATE);
}
