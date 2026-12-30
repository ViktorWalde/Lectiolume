import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { catalogCredits, publishedCredits, publishedLicenses } from '../../core/content/credits';
import { licenseLabel } from '../../core/content/licenses';
import { StatusNote } from '../../shared/status-note/status-note';
import { LibraryStore } from '../../state/library-store';
import { ReaderSession } from '../../state/reader-session';
import { SourceCatalogList } from './source-catalog-list';

/**
 * Tela de Créditos e licenças (rota /creditos, docs/11 §8): mostra as fontes publicadas no
 * acervo, o catálogo completo de fontes avaliadas, as licenças adotadas e o aviso de software
 * de terceiros.
 */
@Component({
  selector: 'lectio-credits-view',
  imports: [StatusNote, SourceCatalogList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './credits-view.html',
  styleUrl: './credits-view.css',
})
export class CreditsView {
  protected readonly library = inject(LibraryStore);
  protected readonly session = inject(ReaderSession);

  protected readonly published = computed(() => publishedCredits(this.library.works()));
  protected readonly licenses = computed(() => publishedLicenses(this.library.works()));
  protected readonly catalog = computed(() => catalogCredits(this.library.works()));
  protected readonly translatable = computed(() =>
    this.catalog().filter((item) => item.use === 'translate'),
  );
  protected readonly references = computed(() =>
    this.catalog().filter((item) => item.use === 'reference'),
  );
  protected readonly labelOf = licenseLabel;
}
