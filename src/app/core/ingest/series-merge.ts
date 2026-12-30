import { BlockId, Section, asBlockId } from '../models';
import type { VolumePage } from './guide';

/** Id do subtítulo que abre, na página de destino, uma página juntada (`merges`). */
export const joinedHeadingId = (section: Section): BlockId => asBlockId(`${section.id}.titulo.0`);

/**
 * Junta cada página de `merges` no fim da página de destino (antes das partes de referência),
 * aberta por um subtítulo com o título dela. Os ids dos blocos continuam os da página
 * original: um link para uma âncora dela continua achando o bloco.
 */
export function joinPages(
  pages: readonly VolumePage[],
  merges: Readonly<Record<string, string>>,
): VolumePage[] {
  const byPath = new Map(pages.map((p) => [p.path, { ...p, section: { ...p.section } }]));
  for (const [path, into] of Object.entries(merges)) {
    const from = byPath.get(path);
    const target = byPath.get(into);
    if (!from || !target) throw new Error(`junção impossível: ${path} → ${into}`);
    const headingId = joinedHeadingId(from.section);
    const blocks = [...target.section.blocks];
    blocks.splice(
      tailStart(blocks),
      0,
      {
        id: headingId,
        type: 'heading',
        headingLevel: 3,
        segments: [{ text: from.section.title }],
      },
      ...from.section.blocks,
    );
    const estimatedMin = target.section.estimatedMin + from.section.estimatedMin;
    target.section = { ...target.section, blocks, estimatedMin };
    byPath.delete(path);
  }
  return pages.flatMap((p) => byPath.get(p.path) ?? []);
}

/**
 * Partes do fim de uma página do cppreference, que ficam depois do texto juntado. Achadas pela
 * âncora do subtítulo (o id do bloco), que é a mesma no original e na tradução.
 */
const TAIL_ANCHOR = /\.(See_also|References|Defect_reports|External_links)(_\d+)?\.0$/;

function tailStart(blocks: Section['blocks']): number {
  const at = blocks.findIndex((b) => b.type === 'heading' && TAIL_ANCHOR.test(b.id));
  return at < 0 ? blocks.length : at;
}
