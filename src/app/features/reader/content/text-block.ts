import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { HeadingBlock, ListBlock } from '../../../core/models';
import { FoldState } from '../../../core/reader/folds';
import { InlineText } from './inline-text';

/** Subtítulo ou lista de uma seção, nos dois modos de leitura. */
@Component({
  selector: 'lectio-text-block',
  imports: [InlineText, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-block.html',
  styleUrl: './text-block.css',
})
export class TextBlock {
  readonly block = input.required<HeadingBlock | ListBlock>();
  readonly docs = input(true);
  /** Subtítulo de parte recolhível (modo Documentação): aberta ou fechada. */
  readonly fold = input<FoldState | null>(null);
  readonly foldToggle = output<void>();

  /** O título sem links nem glossário: botão dentro de botão (ou de link) não vale. */
  protected readonly plainTitle = computed(() => {
    const b = this.block();
    const segments = b.type === 'heading' ? b.segments : [];
    return segments.map(({ text, code }) => (code ? { text, code } : { text }));
  });
}
