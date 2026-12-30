import { ContentBlock, SectionId, asBlockId } from '../models';
import { Gaps } from './gaps';
import { textHash } from './text-hash';

type DistributiveOmit<T, K extends keyof T> = T extends unknown ? Omit<T, K> : never;

/** Bloco ainda sem id; preserva a união discriminada de ContentBlock. */
export type NewBlock = DistributiveOmit<ContentBlock, 'id'>;

/**
 * Recebe os blocos de uma seção e dá a cada um um id estável:
 * `<seção>.<âncora>.<n>`, com a âncora do subtítulo mais próximo acima (ou `intro`) e `n`
 * contado dentro dela. Mudar uma parte da página não mexe nos ids das outras.
 */
export class BlockSink {
  readonly blocks: ContentBlock[] = [];
  private anchor = 'intro';
  private index = 0;
  private depth = 0;
  private readonly usedAnchors = new Set(['intro']);

  constructor(
    private readonly sectionId: SectionId,
    readonly gaps: Gaps,
    /** Linguagem dos blocos de sintaxe, que não trazem a própria. */
    readonly codeLanguage: string,
  ) {}

  /**
   * A partir daqui os ids contam a partir desta âncora (a de um subtítulo). Âncora repetida na
   * mesma seção ganha `_2`, `_3`…
   */
  startAnchor(anchor: string): void {
    const base = anchorId(anchor);
    let unique = base;
    for (let n = 2; this.usedAnchors.has(unique); n++) unique = `${base}_${n}`;
    this.usedAnchors.add(unique);
    this.anchor = unique;
    this.index = 0;
  }

  /** Os blocos que `convert` gerar saem um nível mais recuados (o `<dd>` do HTML). */
  indented(convert: () => void): void {
    this.depth++;
    try {
      convert();
    } finally {
      this.depth--;
    }
  }

  add(block: NewBlock): ContentBlock {
    return this.insert(this.blocks.length, block);
  }

  /** Põe o bloco numa posição anterior; o id segue a contagem, sem renumerar os outros. */
  insert(position: number, block: NewBlock): ContentBlock {
    const depth = block.indent ?? this.depth;
    const id = asBlockId(`${this.sectionId}.${this.anchor}.${this.index++}`);
    const full: ContentBlock =
      depth > 0 && block.type !== 'heading'
        ? ({ id, ...block, indent: depth } as ContentBlock)
        : ({ id, ...block } as ContentBlock);
    this.blocks.splice(position, 0, full);
    return full;
  }
}

/**
 * Tamanho máximo da âncora no id. Com a seção e o número, o id fica abaixo dos 120 caracteres
 * do banco; a âncora mais longa da linguagem C tem 60 e fica como está.
 */
export const MAX_ANCHOR = 64;

/**
 * Âncora segura para id de DOM, fragmento de URL e chave de grifo. Letras, dígitos, `_`, `.` e
 * `-` ficam; o resto vira `.XX` (o código do caractere), como o MediaWiki já faz: `:` e `::`
 * continuam diferentes. Âncora longa demais (o título inteiro de uma parte, com a versão) fica
 * com o começo e o hash do resto: a mesma âncora dá sempre o mesmo id, e o link também a acha.
 */
export function anchorId(raw: string): string {
  const safe = [...raw.trim().replace(/\s+/g, '_')]
    .map((c) =>
      /[A-Za-z0-9_.-]/.test(c) ? c : `.${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()}`,
    )
    .join('');
  if (safe.length > MAX_ANCHOR) {
    const hash = textHash(safe);
    return `${safe.slice(0, MAX_ANCHOR - hash.length - 1)}_${hash}`;
  }
  return safe || 'x';
}
