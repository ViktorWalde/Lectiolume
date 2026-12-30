import { ContentBlock } from './blocks.model';
import { SectionId, WorkId } from './ids.model';

/** Conteúdo publicado: obras, seções e fichas. Espelha `works` / `sections` no banco. */

export type WorkFormat = 'documentation' | 'book';

export interface GlossaryEntry {
  readonly term: string;
  readonly category: string;
  readonly definition: string;
  readonly curiosity?: string;
}

export interface Section {
  readonly id: SectionId;
  readonly order: number;
  readonly title: string;
  readonly estimatedMin: number;
  readonly blocks: readonly ContentBlock[];
  /** Página da fonte que deu origem à seção, quando a obra junta várias páginas. */
  readonly sourceUrl?: string;
  /**
   * Idioma da seção, quando não é o da obra: a apresentação e os exercícios escritos em
   * português numa obra em inglês. O tradutor do navegador não mexe nela.
   */
  readonly language?: string;
}

/**
 * Edição de uma obra (docs/11 §7): o original, no idioma da fonte, ou a tradução. As edições
 * têm as mesmas seções e os mesmos blocos, com os mesmos ids.
 */
export interface WorkEdition {
  readonly language: string;
  readonly kind: 'original' | 'translation';
  /** Arquivo da edição, no manifesto do acervo publicado. */
  readonly file?: string;
}

/** Obra que é um volume de uma série (a linguagem C, dividida por assunto). */
export interface WorkSeries {
  readonly id: string;
  readonly title: string;
  /** Posição na série, a partir de 1. */
  readonly volume: number;
  readonly volumes: number;
}

/** Identificação e apresentação de uma obra: o que a ficha e a obra completa têm em comum. */
export interface WorkMeta {
  readonly id: WorkId;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly author: string;
  readonly format: WorkFormat;
  readonly versionLabel: string;
  /** Idioma do texto (BCP 47, ex.: pt-BR, en). Define o par do tradutor do navegador. */
  readonly language: string;
  readonly spineColor: string;
  readonly spineAccent: string;
  readonly topics: readonly string[];
  readonly summary: string;
  /**
   * Identificador SPDX da licença da fonte (ex.: CC-BY-SA-3.0). null apenas em fixtures sem
   * licença definida; no acervo publicado e no banco é obrigatória (works.license_id NOT NULL).
   */
  readonly licenseCode: string | null;
  /** Página da fonte original; null quando não há fonte de terceiros. */
  readonly sourceUrl: string | null;
  /** Crédito exibido no fim da obra. */
  readonly attribution: string;
  readonly series?: WorkSeries;
  /**
   * As edições da obra, a padrão primeiro; esta é a de `language`. Só existe quando há mais de
   * uma: o leitor troca entre elas.
   */
  readonly editions?: readonly WorkEdition[];
}

/** Ficha da obra no manifesto do acervo: estante, busca e "Continuar Lendo" não precisam do texto. */
export interface WorkSummary extends WorkMeta {
  /** Tempo total de leitura estimado, em minutos (soma das seções). */
  readonly estimatedMin: number;
}

/** Obra completa, carregada quando é aberta. */
export interface Work extends WorkMeta {
  readonly sections: readonly Section[];
}
