import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CatalogSourceCredit } from '../../core/content/credits';

/** Lista de fontes avaliadas para o acervo, com licença, evidência da leitura e observações. */
@Component({
  selector: 'lectio-source-catalog-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './source-catalog-list.html',
  styleUrl: './source-catalog-list.css',
})
export class SourceCatalogList {
  readonly heading = input.required<string>();
  readonly entries = input.required<readonly CatalogSourceCredit[]>();
  readonly referenceOnly = input(false);
}
