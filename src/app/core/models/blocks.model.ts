import { BlockId, SectionId, WorkId } from './ids.model';

/**
 * Blocos refluíveis de uma seção, modelados como união discriminada por `type` (A-6): cada tipo
 * exige os próprios campos e recusa os dos outros, de modo que um bloco inválido não compila.
 */

/** Destino interno de um link no texto: uma seção do acervo (e um bloco, se houver). */
export interface InternalLink {
  readonly workId: WorkId;
  readonly sectionId: SectionId;
  readonly blockId?: BlockId;
  readonly url?: never;
}

/** Destino externo de um link no texto: abre fora do app, numa aba nova. */
export interface ExternalLink {
  readonly url: string;
  readonly workId?: never;
  readonly sectionId?: never;
  readonly blockId?: never;
}

/** Destino de um link no texto: ou trecho do acervo, ou endereço externo. */
export type SegmentLink = InternalLink | ExternalLink;

export interface TextSegment {
  readonly text: string;
  readonly glossaryTerm?: string;
  readonly mark?: boolean;
  readonly code?: boolean;
  readonly link?: SegmentLink;
}

export type CalloutKind = 'note' | 'tip' | 'warning';

/** Cartão de uma página de apresentação: o título, uma linha sobre o assunto e o destino. */
export interface ContentCard {
  readonly title: string;
  readonly text: readonly TextSegment[];
  readonly link: SegmentLink;
}

export interface QuizReview {
  readonly label: string;
  readonly link: SegmentLink;
}

/** Pergunta de exercício: alternativas, a certa, a explicação e onde o assunto é explicado. */
export interface QuizQuestion {
  readonly prompt: readonly TextSegment[];
  /** Trecho de código que a pergunta comenta, e a linguagem dele. */
  readonly code?: string;
  readonly codeLanguage?: string;
  readonly options: readonly (readonly TextSegment[])[];
  /** Índice da alternativa certa em `options`. */
  readonly answer: number;
  readonly explanation: readonly TextSegment[];
  readonly review?: QuizReview;
}

/** Compilador e opções de um exemplo executável (ex.: um exemplo de antes do C23, `-std=c17`). */
export interface RunSettings {
  readonly compiler?: 'gcc' | 'clang';
  /** Opções somadas às de sempre (`-O2 -Wall`). */
  readonly options?: string;
}

export interface BlockBase {
  readonly id: BlockId;
  /**
   * Recuo do bloco, em níveis: o texto que a fonte recua sob o anterior (a classificação dos
   * tipos, em que "signed integer types" fica sob "basic types").
   */
  readonly indent?: number;
}

export interface ParagraphBlock extends BlockBase {
  readonly type: 'paragraph';
  readonly segments: readonly TextSegment[];
}

export interface HeadingBlock extends BlockBase {
  readonly type: 'heading';
  /** Subtítulo dentro da seção: 3 abaixo do título da seção, 4 abaixo de um subtítulo 3. */
  readonly headingLevel: 3 | 4;
  readonly segments: readonly TextSegment[];
  /** Subtítulo cuja parte começa recolhida no modo Documentação (ex.: referências à norma). */
  readonly collapsed?: boolean;
}

export interface ListBlock extends BlockBase {
  readonly type: 'list';
  /** Itens de uma lista; cada item é uma linha de texto. */
  readonly listItems: readonly (readonly TextSegment[])[];
  readonly listOrdered?: boolean;
}

export interface CalloutBlock extends BlockBase {
  readonly type: 'callout';
  readonly calloutKind: CalloutKind;
  readonly calloutTitle: string;
  readonly segments: readonly TextSegment[];
}

export interface CodeContentBlock extends BlockBase {
  readonly type: 'code';
  readonly language: string;
  readonly codeContent: string;
  readonly codeTitle?: string;
  /** Código que é um programa completo: o leitor oferece executá-lo no Compiler Explorer. */
  readonly runnable?: boolean;
  /** Como executar este exemplo, quando não é com o compilador e as opções de sempre. */
  readonly runWith?: RunSettings;
}

export interface TableBlock extends BlockBase {
  readonly type: 'table';
  /** Legenda da tabela. */
  readonly tableCaption?: string;
  readonly tableHeaders?: readonly string[];
  /** Células em texto; `\n` separa as linhas de uma célula. */
  readonly tableRows: readonly (readonly string[])[];
}

export interface CardsContentBlock extends BlockBase {
  readonly type: 'cards';
  readonly cards: readonly ContentCard[];
}

export interface QuizContentBlock extends BlockBase {
  readonly type: 'quiz';
  readonly quiz: QuizQuestion;
}

export type ContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | ListBlock
  | CalloutBlock
  | CodeContentBlock
  | TableBlock
  | CardsContentBlock
  | QuizContentBlock;

export type ContentBlockType = ContentBlock['type'];
