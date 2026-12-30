/**
 * Identificadores nominais de obra, seção e bloco (A-6). Em tempo de execução continuam sendo
 * strings (URL, JSON e localStorage não mudam), mas o compilador impede trocar um pelo outro
 * (ex.: inverter `sectionId` e `blockId` numa chamada).
 */
declare const WORK_ID: unique symbol;
declare const SECTION_ID: unique symbol;
declare const BLOCK_ID: unique symbol;

export type WorkId = string & { readonly [WORK_ID]: true };
export type SectionId = string & { readonly [SECTION_ID]: true };
export type BlockId = string & { readonly [BLOCK_ID]: true };

/** Fronteiras (URL, JSON, DOM, armazenamento, pipeline) convertem texto bruto no id certo. */
export const asWorkId = (id: string): WorkId => id as WorkId;
export const asSectionId = (id: string): SectionId => id as SectionId;
export const asBlockId = (id: string): BlockId => id as BlockId;
