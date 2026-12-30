import { CodeContentBlock, ContentBlock, Section } from '../models';
import { extractBlockText } from '../reader/block-text';
import { BlockSink } from './block-sink';
import { walkBlocks } from './blocks';
import { flatText } from './dom';
import { Gaps } from './gaps';
import { sectionIdFor } from './scope';

/** Uma página do arquivo offline do cppreference, a converter numa seção. */
export interface PageSpec {
  /** Caminho no arquivo, relativo à raiz do idioma (ex.: `c/language/pointer.html`). */
  readonly path: string;
  readonly order: number;
  /** Linguagem dos quadros de sintaxe da obra (c, cpp). */
  readonly codeLanguage: string;
  /** Endereço do site que corresponde à raiz do arquivo (ex.: https://en.cppreference.com/w/). */
  readonly siteBase: string;
}

export interface NormalizedPage {
  readonly section: Section;
  /** O que ficou de fora ou foi simplificado nesta página, por tipo. */
  readonly gaps: Readonly<Record<string, number>>;
}

/** O conteúdo da página, sem o cabeçalho e o rodapé do site. */
export function contentRoot(doc: Document, path: string): Element {
  const root = doc.querySelector('#mw-content-text');
  if (!root) throw new Error(`${path}: página sem #mw-content-text`);
  return root;
}

/** Converte uma página: título, blocos com ids estáveis, tempo de leitura e o link do original. */
export function normalizePage(doc: Document, spec: PageSpec): NormalizedPage {
  const id = sectionIdFor(spec.path);
  const gaps = new Gaps();
  const sink = new BlockSink(id, gaps, spec.codeLanguage);
  walkBlocks(contentRoot(doc, spec.path), sink);
  const blocks = sink.blocks.map((block) => markForReader(block, spec.codeLanguage));
  const title = pageTitle(doc, spec.path);
  const section: Section = {
    id,
    order: spec.order,
    title,
    estimatedMin: readingMinutes(blocks),
    blocks,
    sourceUrl: spec.siteBase + spec.path.replace(/\.html$/, ''),
  };
  return { section, gaps: gaps.toRecord() };
}

/** Partes de consulta, que começam recolhidas no modo Documentação. */
const FOLDED_HEADINGS = new Set(['References', 'Defect reports', 'External links']);

const withoutRunnable = ({ runnable: _r, ...rest }: CodeContentBlock): CodeContentBlock => rest;

/**
 * O que o leitor faz com o bloco: a parte de referências começa recolhida; o exemplo que é um
 * programa inteiro (tem `main`) pode ser executado no Compiler Explorer. Quadro de sintaxe
 * chega com `runnable: false` e fica sem o botão.
 */
export function markForReader(block: ContentBlock, codeLanguage: string): ContentBlock {
  if (block.type === 'heading' && FOLDED_HEADINGS.has(extractBlockText(block))) {
    return { ...block, collapsed: true };
  }
  if (block.type !== 'code') return block;
  if (block.runnable === false) return withoutRunnable(block);
  const program = block.language === codeLanguage && /\bmain\s*\(/.test(block.codeContent);
  return program ? { ...block, runnable: true } : block;
}

/**
 * Título da página. Página ainda sem título no wiki mostra o próprio caminho
 * (`c/language/auto`): fica só o nome (`auto`).
 */
export function pageTitle(doc: Document, path: string): string {
  const title = flatText(doc.querySelector('#firstHeading'));
  const name = path.replace(/\.html$/, '');
  return !title || title === name ? (name.split('/').at(-1) ?? name) : title;
}

/** Minutos de leitura: 200 palavras por minuto, no mínimo um. */
export function readingMinutes(blocks: readonly ContentBlock[]): number {
  const words = blocks.map(extractBlockText).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
