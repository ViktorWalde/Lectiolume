import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DataBackupPanel } from './data-backup';

/**
 * Rodapé da estante: notas sobre o acervo e a privacidade, backup local dos dados e links
 * para Créditos e licenças do acervo e para as licenças do software de terceiros
 * (copiadas para o site por scripts/prepare-pages.mjs).
 */
@Component({
  selector: 'lectio-home-footer',
  imports: [DataBackupPanel, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-footer.html',
  styleUrl: './home-footer.css',
})
export class HomeFooter {}
