import {
  BlockId,
  CalloutBlock,
  CodeContentBlock,
  ContentBlock,
  RunSettings,
  asBlockId,
} from '../models';
import { authoredSegments } from './guide';
import type { VolumePage } from './guide';

/**
 * Ajuste de um exemplo da fonte no botão Executar. O exemplo é achado pela página e por um
 * trecho que só o código dele tem: o id do bloco muda quando a conversão muda, o código não.
 */
interface ExampleRuleBase {
  /** Caminho da página no arquivo (`c/language/inline.html`). */
  readonly page: string;
  /** Trecho do código que identifica o exemplo na página. */
  readonly code: string;
  /** Por que o exemplo tem ajuste: fica no código, para quem mantém. */
  readonly why: string;
  /** Nota do Lectiolume logo depois do exemplo, nos dois idiomas (com `código`). */
  readonly note?: Readonly<Record<'en' | 'pt-BR', string>>;
}

/** Toda regra muda o botão: ou o tira, ou troca compilador e opções. */
export type ExampleRule = ExampleRuleBase &
  (
    | {
        /** Não roda sozinho (trecho de programa, vários arquivos, erro de propósito). */
        readonly runnable: false;
        readonly runWith?: never;
      }
    | { readonly runnable?: never; readonly runWith: RunSettings }
  );

/** Título da nota do Lectiolume em cada idioma. */
export const NOTE_TITLE: Readonly<Record<'en' | 'pt-BR', string>> = {
  en: 'Lectiolume note',
  'pt-BR': 'Nota do Lectiolume',
};

/** Id da nota que segue o exemplo: o do bloco de código, com `.nota`. */
export const noteId = (codeBlockId: BlockId): BlockId => asBlockId(`${codeBlockId}.nota`);

export interface AppliedExamples {
  /** Páginas já com os ajustes e notas aplicados, sem alterar a entrada. */
  readonly pages: readonly VolumePage[];
  /** Regra que não achou exatamente um exemplo: a página ou o código mudou. */
  readonly problems: string[];
  /** As notas postas nas páginas, com o texto da tradução (id da nota → texto). */
  readonly notes: ReadonlyMap<BlockId, string>;
}

/**
 * Aplica as regras nas páginas convertidas: tira o botão, troca compilador e opções e põe a
 * nota (em inglês, a do original) depois do exemplo.
 */
export function applyExampleRules(
  pages: readonly VolumePage[],
  rules: readonly ExampleRule[],
): AppliedExamples {
  const problems: string[] = [];
  const notes = new Map<BlockId, string>();
  const out = pages.map((p) => ({
    ...p,
    section: { ...p.section, blocks: [...p.section.blocks] },
  }));

  for (const rule of rules) {
    const page = out.find((p) => p.path === rule.page);
    const blocks = page?.section.blocks ?? [];
    // Só os exemplos com o botão: a saída e os outros arquivos do mesmo exemplo repetem o trecho.
    const found = blocks.filter(
      (b): b is CodeContentBlock =>
        b.type === 'code' && !!b.runnable && b.codeContent.includes(rule.code),
    );
    if (found.length !== 1) {
      problems.push(`exemplo ${rule.page} "${rule.code}": ${found.length} blocos, e não 1`);
      continue;
    }
    const [block] = found;
    const at = blocks.indexOf(block);
    const updated = applyRuleToBlock(block, rule);
    blocks[at] = updated;
    if (rule.note) {
      const id = noteId(block.id);
      blocks.splice(at + 1, 0, noteBlock(id, block, rule.note.en));
      notes.set(id, rule.note['pt-BR']);
    }
  }
  return { pages: out, problems, notes };
}

const withoutRunnable = ({ runnable: _r, ...rest }: CodeContentBlock): CodeContentBlock => rest;

function applyRuleToBlock(block: CodeContentBlock, rule: ExampleRule): CodeContentBlock {
  return rule.runnable === false
    ? withoutRunnable(block)
    : { ...block, runWith: { ...rule.runWith } };
}

function noteBlock(id: BlockId, after: ContentBlock, text: string): CalloutBlock {
  return {
    id,
    type: 'callout',
    calloutKind: 'note',
    calloutTitle: NOTE_TITLE.en,
    segments: authoredSegments(text),
    ...(after.indent ? { indent: after.indent } : {}),
  };
}
