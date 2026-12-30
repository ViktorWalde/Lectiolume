import {
  CalloutBlock,
  ContentBlock,
  HeadingBlock,
  ListBlock,
  ParagraphBlock,
  TableBlock,
  TextSegment,
} from '../models';
import { checkCode, fromMarkup, MarkupError } from './translation-markup';
import { BlockSource, keepsAsIs, splitPair, translateMarks } from './translation-source';
import type { TranslationReport } from './translation';

/**
 * Aplica a tradução a um bloco (docs/11 §5): as linhas do arquivo da seção ou, sem elas, o
 * dicionário e o que fica como está. Confere que o código e os links são os do original.
 */

/** Tradução com problema (marcação ou código diferentes do original) vai para o relatório. */
export function attempt(
  id: string,
  report: TranslationReport | null,
  run: () => ContentBlock | null,
): ContentBlock | null {
  try {
    return run();
  } catch (err) {
    report?.problems.push(`${id}: ${(err as Error).message}`);
    return null;
  }
}

/**
 * O bloco com o texto traduzido: das linhas do arquivo da seção ou, sem elas, do dicionário e do
 * que fica como está. null se falta tradução para alguma parte.
 */
export function applyLines(
  block: ContentBlock,
  source: BlockSource,
  lines: readonly string[] | null,
  dictionary: ReadonlyMap<string, string>,
): ContentBlock | null {
  const lookup = makeLookup(dictionary);
  const parse = (text: string, original: string): TextSegment[] => {
    const segments = fromMarkup(text, source.links);
    checkCode(original, segments, source.links);
    return segments;
  };
  switch (block.type) {
    case 'paragraph':
    case 'heading':
    case 'callout':
      return translateText(block, source, lines, { lookup, parse });
    case 'list':
      return translateList(block, source, lines, { lookup, parse });
    case 'table':
      return translateTable(block, tableCellLookup(lines, lookup));
    case 'code':
    case 'cards':
    case 'quiz':
      return block;
  }
}

const makeLookup =
  (dictionary: ReadonlyMap<string, string>) =>
  (line: string): string | null =>
    dictionary.get(line) ?? (keepsAsIs(line) ? translateMarks(line) : null);

interface LineHelpers {
  readonly lookup: (line: string) => string | null;
  readonly parse: (text: string, original: string) => TextSegment[];
}

function translateText<B extends ParagraphBlock | HeadingBlock | CalloutBlock>(
  block: B,
  source: BlockSource,
  lines: readonly string[] | null,
  { lookup, parse }: LineHelpers,
): B | null {
  const text = lines ? lines.join(' ') : lookup(source.lines[0]);
  return text === null ? null : { ...block, segments: parse(text, source.lines[0]) };
}

function translateList(
  block: ListBlock,
  source: BlockSource,
  lines: readonly string[] | null,
  { lookup, parse }: LineHelpers,
): ListBlock | null {
  const items = lines ? itemLines(lines) : source.lines.map(lookup);
  if (items.length !== source.lines.length) {
    throw new MarkupError(`${items.length} itens na tradução, ${source.lines.length} no original`);
  }
  if (items.some((item) => item === null)) return null;
  return { ...block, listItems: items.map((item, i) => parse(item ?? '', source.lines[i])) };
}

function tableCellLookup(
  lines: readonly string[] | null,
  lookup: (line: string) => string | null,
): (text: string) => string | null {
  const local = new Map(lines ? lines.filter(Boolean).map(splitPair) : []);
  return (text: string): string | null => {
    const out = text.split('\n').map((line) => local.get(line) ?? lookup(line));
    return out.some((line) => line === null) ? null : out.join('\n');
  };
}

function itemLines(lines: readonly string[]): string[] {
  return lines.map((line) => {
    if (!line.startsWith('- ')) throw new MarkupError(`item sem "- ": ${line.slice(0, 40)}`);
    return line.slice(2);
  });
}

function translateTable(
  block: TableBlock,
  cell: (text: string) => string | null,
): TableBlock | null {
  let complete = true;
  const each = (text: string): string => {
    if (!text) return text;
    const out = cell(text);
    if (out === null) complete = false;
    return out ?? text;
  };
  const out: TableBlock = {
    ...block,
    ...(block.tableCaption !== undefined && { tableCaption: each(block.tableCaption) }),
    ...(block.tableHeaders && { tableHeaders: block.tableHeaders.map(each) }),
    tableRows: block.tableRows.map((r) => r.map(each)),
  };
  return complete ? out : null;
}
