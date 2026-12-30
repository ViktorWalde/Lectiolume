import { expect, test } from '@playwright/test';

import { openHome, trackErrors } from './support/app';

test.describe('créditos e licenças', () => {
  test('abre pelo rodapé da estante, mostra fontes publicadas e catálogo avaliado', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await openHome(page);

    await page
      .locator('.home-footer')
      .getByRole('link', { name: 'Créditos e licenças' })
      .first()
      .click();
    await expect(page).toHaveURL(/\/creditos$/);
    await expect(page).toHaveTitle('Créditos e licenças · Lectiolume');

    const view = page.locator('.credits-view');
    await expect(view.getByRole('heading', { name: 'Créditos e licenças' })).toBeVisible();
    await expect(view).toContainText('Linguagem C');
    await expect(view).toContainText('8 volumes');
    await expect(view).toContainText('Linguagem C++');
    await expect(view).toContainText('12 volumes');
    await expect(view).toContainText('Creative Commons Atribuição-CompartilhaIgual 3.0');
    await expect(view).toContainText('cppreference.com');
    await expect(view).toContainText('C++ Core Guidelines');
    await expect(view.locator('a[href="3rdpartylicenses.txt"]')).toBeVisible();

    await view.getByRole('button', { name: /Voltar para a estante/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('.book-volume').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
});
