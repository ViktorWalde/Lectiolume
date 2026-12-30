import {
  AnnotationRecord,
  ReadingProgressRecord,
  asBlockId,
  asSectionId,
  asWorkId,
} from '../core/models';
import { QuickEntry } from '../core/quick-access/quick-access';

/** Registros completos para os testes de backup: só o que importa em cada caso varia. */
export const progress = (workId: string, updatedAt: number): ReadingProgressRecord => ({
  workId: asWorkId(workId),
  percent: 40,
  lastSectionId: asSectionId(`${workId}-s1`),
  lastBlockId: asBlockId(`${workId}-b3`),
  scrollY: 900,
  scrollRatio: 0.4,
  updatedAt,
});

export const annotation = (
  workId: string,
  blockId: string,
  updatedAt: number,
): AnnotationRecord => ({
  id: `${workId}:${blockId}`,
  workId: asWorkId(workId),
  sectionId: asSectionId(`${workId}-s1`),
  blockId: asBlockId(blockId),
  tone: 'amber',
  bookmarked: true,
  note: '',
  excerpt: 'trecho',
  updatedAt,
});

export const place = (workId: string, sectionId: string | null, at: number): QuickEntry => ({
  workId: asWorkId(workId),
  sectionId: sectionId === null ? null : asSectionId(sectionId),
  workTitle: `Obra ${workId}`,
  sectionTitle: sectionId ? `Seção ${sectionId}` : null,
  at,
});
