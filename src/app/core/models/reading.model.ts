import { ContentBlock } from './blocks.model';
import { BlockId, SectionId, WorkId } from './ids.model';

/** Estado de leitura do usuário. Espelha `reading_progress` e `annotations` no banco. */

export type HighlightTone = 'amber' | 'sage' | 'terracotta';

/**
 * Ponto exato de leitura de uma obra. A posição é `lastBlockId`, que vale nos dois modos;
 * a abertura do Livro é derivada dele, porque depende de fonte, entrelinha e largura.
 */
export interface ReadingProgressRecord {
  readonly workId: WorkId;
  readonly percent: number;
  readonly lastSectionId: SectionId;
  readonly lastBlockId: BlockId;
  readonly scrollY: number;
  readonly scrollRatio: number;
  readonly updatedAt: number;
}

export interface AnnotationRecord {
  readonly id: string;
  readonly workId: WorkId;
  readonly sectionId: SectionId;
  readonly blockId: BlockId;
  readonly tone: HighlightTone;
  readonly bookmarked: boolean;
  readonly note: string;
  readonly excerpt: string;
  readonly updatedAt: number;
}

/* ---------- Modo Livro Aberto ---------- */

export interface BookPageItem {
  readonly sectionId: SectionId;
  readonly sectionTitle: string;
  readonly isSectionStart: boolean;
  readonly block: ContentBlock;
}

export interface BookPage {
  readonly pageNumber: number;
  readonly sectionTitle: string;
  readonly items: readonly BookPageItem[];
}

export type TurnDirection = 'next' | 'prev';
