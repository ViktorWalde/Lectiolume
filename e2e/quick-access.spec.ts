import { Page, expect, test } from '@playwright/test';

import { openHome, openWork, trackErrors } from './support/app';

const quick = (page: Page) => page.locator('.quick[data-variant="shelf"]');

/** Grifa o primeiro bloco da obra aberta (o toque revela a barra de cores). */
async function highlightFirstBlock(page: Page, tone: 'amber' | 'sage'): Promise<void> {
  const block = page.locator('.doc-block').first();
  await block.click();
  await block.locator(`.hl-dot.${tone}`).click();
  await expect(page.locator('.lectio-toast')).toContainText('Grifo salvo');
}

test.describe('acesso rápido', () => {
  test('fixar pelo Sumário, abrir pela estante, pelas teclas 1 a 9 e pela busca', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await openHome(page);
    await expect(quick(page)).toHaveCount(0); // nada fixado nem visitado ainda

    await openWork(page, 'Tópicos diversos de C');
    await page.keyboard.press('t');
    const toc = page.locator('.toc-panel');
    await toc.getByRole('button', { name: '☆ Fixar obra' }).click();
    await expect(toc.getByRole('button', { name: '★ Obra fixada' })).toBeVisible();
    await toc.locator('.toc-row').nth(2).locator('.toc-pin').click();
    await expect(page.locator('.lectio-toast')).toContainText('tecla 2');

    await openHome(page);
    await expect(quick(page).locator('.quick-group').first().locator('kbd')).toHaveText(['1', '2']);
    await expect(quick(page)).toContainText('Recentes');

    await page.keyboard.press('2');
    await expect(page).toHaveURL(/\/ler\/linguagem-c-diversos\/c-language-conformance$/);
    await expect(page.locator('#sec-c-language-conformance .doc-section-title')).toBeInViewport();

    // Busca vazia: fixados e recentes antes da lista de obras; digitar os esconde.
    await page.keyboard.press('Control+k');
    const panel = page.locator('.quick[data-variant="panel"]');
    await expect(panel).toContainText('Fixados');
    await expect(panel).toContainText('Recentes');
    await page.locator('.search-input').fill('exceções');
    await expect(panel).toHaveCount(0);
    await page.keyboard.press('Escape');

    // Desfixar na estante: a obra sai, a seção vira a tecla 1.
    await openHome(page);
    await quick(page).getByRole('button', { name: 'Desafixar Tópicos diversos de C' }).click();
    await expect(quick(page).locator('.quick-group').first().locator('kbd')).toHaveText(['1']);
    await page.keyboard.press('1');
    await expect(page).toHaveURL(/\/ler\/linguagem-c-diversos\/c-language-conformance$/);
    expect(errors).toEqual([]);
  });

  test('caderno de todas as obras: filtra por obra e salta para o grifo de outra', async ({
    page,
  }) => {
    await openHome(page);
    await openWork(page, 'Tópicos diversos de C');
    await highlightFirstBlock(page, 'amber');
    await openHome(page);
    await openWork(page, 'Exceções em C++');
    await highlightFirstBlock(page, 'sage');

    await page.keyboard.press('g');
    await expect(page.locator('.note-card')).toHaveCount(1); // só a obra aberta
    const scope = page.locator('.notebook-scope select');
    await scope.selectOption('all');
    await expect(page.locator('.note-card')).toHaveCount(2);
    await expect(page.locator('.note-work')).toHaveText([
      'Exceções em C++',
      'Tópicos diversos de C',
    ]);
    await scope.selectOption('work:linguagem-c-diversos');
    await expect(page.locator('.note-card')).toHaveCount(1);

    await page.locator('.note-card').getByRole('button', { name: 'Ir ao trecho →' }).click();
    await expect(page).toHaveURL(
      /\/ler\/linguagem-c-diversos\/apresentacao-diversos#apresentacao-diversos\.intro\.0$/,
    );
    await expect(page.locator('[id="blk-apresentacao-diversos.intro.0"]')).toBeInViewport();
  });
});
