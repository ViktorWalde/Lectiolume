import { expect, test } from '@playwright/test';

import { openHome, trackErrors } from './support/app';

/** No servidor de desenvolvimento e numa máquina de CI, abrir um volume grande demora. */
const OPEN = { timeout: 30_000 };
const SITE = 'https://godbolt.org/clientstate/';

/** O compilador que o botão Executar pede ao Compiler Explorer: o link leva a sessão em base64. */
function runSession(href: string | null) {
  const state = JSON.parse(Buffer.from((href ?? '').replace(SITE, ''), 'base64url').toString());
  const [session] = state.sessions;
  return { language: session.language, ...session.executors[0].compiler };
}

/** Os volumes do C++ gerados pelo pipeline, lidos pelo manifesto como o site os lê. */
test.describe('acervo gerado: linguagem C++ do cppreference, em volumes', () => {
  test.describe.configure({ timeout: 90_000 });

  test('a estante tem a série do C++ em 12 volumes; o primeiro abre na apresentação', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await openHome(page);
    await expect(page.locator('.shelf-series', { hasText: 'Linguagem C++' })).toContainText(
      '12 volumes por assunto',
    );
    await expect(page.locator('.book-volume .volume-format', { hasText: 'de 12' })).toHaveCount(12);

    await page.getByRole('button', { name: 'Abrir Conceitos básicos de C++', exact: true }).click();
    await expect(page).toHaveURL(/\/ler\/linguagem-cpp-basicos\/apresentacao-basicos$/, OPEN);
    await expect(page.locator('.cards .card')).toHaveCount(24, OPEN);
    expect(errors).toEqual([]);
  });

  test('exemplo de C++ roda no GCC em C++23; a regra do exemplo troca a norma', async ({
    page,
  }) => {
    await page.goto('/ler/linguagem-cpp-funcoes/cpp-language-lambda');
    const run = page.locator('#sec-cpp-language-lambda').getByRole('link', { name: /Executar/ });
    await expect(run.first()).toHaveAttribute(
      'href',
      /^https:\/\/godbolt\.org\/clientstate\//,
      OPEN,
    );
    expect(runSession(await run.first().getAttribute('href'))).toMatchObject({
      language: 'c++',
      id: 'g162',
      options: '-O2 -Wall -std=c++23',
    });

    // A especificação dinâmica de exceções saiu no C++17: o exemplo roda em C++14.
    await page.goto('/ler/linguagem-cpp-excecoes/cpp-language-except_spec');
    const section = page.locator('#sec-cpp-language-except_spec');
    const old = section.getByRole('link', { name: /Executar/ });
    await expect(old).toHaveCount(1, OPEN);
    expect(runSession(await old.getAttribute('href'))).toMatchObject({
      options: '-O2 -Wall -std=c++14',
    });
  });

  test('abre na tradução em português; "Ver original" troca para o inglês e volta', async ({
    page,
  }) => {
    await page.goto('/ler/linguagem-cpp-funcoes/cpp-language-lambda');
    const article = page.locator('article.docs-article');
    const section = page.locator('#sec-cpp-language-lambda');
    const title = section.locator('.doc-section-title');
    await expect(article).toHaveAttribute('lang', 'pt-BR', OPEN);
    await expect(title).toHaveText('Lambda expressions (desde C++11)');
    await expect(section).toContainText('Constrói uma closure');
    await expect(section.locator('pre.code-pre, code.inline-code').first()).toHaveAttribute(
      'translate',
      'no',
    );

    await page.getByRole('button', { name: 'Ver o original em inglês' }).click();
    await expect(article).toHaveAttribute('lang', 'en', OPEN);
    await expect(title).toHaveText('Lambda expressions (since C++11)');
    await expect(title).toBeInViewport(OPEN);
    await expect(page).toHaveURL(/\/cpp-language-lambda$/);
    await expect(section).toContainText('Constructs a closure');

    await page.getByRole('button', { name: 'Ver tradução' }).click();
    await expect(article).toHaveAttribute('lang', 'pt-BR', OPEN);
    await expect(title).toHaveText('Lambda expressions (desde C++11)');
  });
});
