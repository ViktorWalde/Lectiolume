import { BlockId, Section } from '../models';

/**
 * Partes recolhíveis do modo Documentação. Cada subtítulo abre uma parte: ele e os blocos até
 * o próximo subtítulo de nível igual ou maior (um subtítulo 4 fica dentro da parte do 3 acima).
 * A seção termina todas as partes.
 */

export type FoldState = 'open' | 'closed';

/** Subtítulo → blocos da parte dele (sem o próprio subtítulo), em todas as seções. */
export function foldParts(sections: readonly Section[]): Map<BlockId, BlockId[]> {
  const parts = new Map<BlockId, BlockId[]>();
  for (const section of sections) addSectionFolds(section, parts);
  return parts;
}

function addSectionFolds(section: Section, parts: Map<BlockId, BlockId[]>): void {
  const open: { id: BlockId; level: number }[] = [];
  for (const block of section.blocks) {
    if (block.type === 'heading') {
      while (open.length > 0 && open[open.length - 1].level >= block.headingLevel) open.pop();
      for (const above of open) parts.get(above.id)?.push(block.id);
      open.push({ id: block.id, level: block.headingLevel });
      parts.set(block.id, []);
    } else {
      for (const above of open) parts.get(above.id)?.push(block.id);
    }
  }
}

/** Subtítulos que começam fechados (as partes de consulta). */
export function initiallyClosed(sections: readonly Section[]): Set<BlockId> {
  const closed = new Set<BlockId>();
  for (const section of sections) {
    for (const block of section.blocks) {
      if (block.type === 'heading' && block.collapsed) closed.add(block.id);
    }
  }
  return closed;
}

/** Blocos escondidos pelas partes fechadas. */
export function hiddenBlocks(
  parts: ReadonlyMap<BlockId, readonly BlockId[]>,
  closed: ReadonlySet<BlockId>,
): Set<BlockId> {
  const hidden = new Set<BlockId>();
  for (const heading of closed) for (const id of parts.get(heading) ?? []) hidden.add(id);
  return hidden;
}

/** Subtítulos fechados que escondem o bloco: abri-los o põe à vista. */
export function closedAround(
  parts: ReadonlyMap<BlockId, readonly BlockId[]>,
  closed: ReadonlySet<BlockId>,
  blockId: BlockId,
): BlockId[] {
  return [...closed].filter((heading) => parts.get(heading)?.includes(blockId));
}
