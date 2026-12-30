import { TextSegment } from '../models';
import { relink, translatedLinks } from './relink';

/** Traduz um texto; no app, o tradutor nativo do navegador; nos testes, um falso. */
export type TranslateText = (text: string) => Promise<string>;

const kept = (segment: TextSegment): boolean => !!segment.code || !!segment.glossaryTerm;

/**
 * Traduz o parágrafo inteiro, para a frase sair natural, e recoloca nele os trechos mantidos e
 * os links (relink). Se o tradutor mexeu num trecho mantido, traduz pedaço por pedaço entre
 * eles; cada pedaço guarda o próprio link.
 */
export async function translateSegments(
  segments: readonly TextSegment[],
  translate: TranslateText,
): Promise<TextSegment[]> {
  if (!segments.some((s) => !kept(s) && s.text.trim())) return [...segments];
  const whole = await translate(segments.map((s) => s.text).join(''));
  const resplit = keepSegments(whole, segments);
  if (resplit) return relink(resplit, await translatedLinks(segments, translate));
  const pieces: TextSegment[] = [];
  for (const s of segments) {
    pieces.push(kept(s) ? s : { ...s, text: await translatePiece(s.text, translate) });
  }
  return pieces;
}

/** Acha, em ordem, cada trecho mantido no texto traduzido; null se algum não aparece intacto. */
export function keepSegments(
  translated: string,
  segments: readonly TextSegment[],
): TextSegment[] | null {
  const out: TextSegment[] = [];
  let from = 0;
  for (const segment of segments.filter(kept)) {
    const at = translated.indexOf(segment.text, from);
    if (at < 0) return null;
    if (at > from) out.push({ text: translated.slice(from, at) });
    out.push(segment);
    from = at + segment.text.length;
  }
  if (from < translated.length) out.push({ text: translated.slice(from) });
  return out;
}

/** O tradutor apara os espaços das pontas; eles separam o pedaço dos vizinhos. */
export async function translatePiece(text: string, translate: TranslateText): Promise<string> {
  const core = text.trim();
  if (!core) return text;
  const lead = text.slice(0, text.indexOf(core));
  const trail = text.slice(lead.length + core.length);
  return lead + (await translate(core)) + trail;
}

export async function translateItems(
  items: readonly (readonly TextSegment[])[],
  translate: TranslateText,
): Promise<TextSegment[][]> {
  const out: TextSegment[][] = [];
  for (const item of items) out.push(await translateSegments(item, translate));
  return out;
}

export async function translateRows(
  rows: readonly (readonly string[])[],
  translate: TranslateText,
): Promise<string[][]> {
  const out: string[][] = [];
  for (const row of rows) out.push(await translateCells(row, translate));
  return out;
}

/** Célula a célula e, dentro dela, linha a linha: o tradutor juntaria as linhas numa só. */
export async function translateCells(
  cells: readonly string[],
  translate: TranslateText,
): Promise<string[]> {
  const out: string[] = [];
  for (const cell of cells) {
    const lines: string[] = [];
    for (const line of cell.split('\n')) {
      lines.push(looksLikeCode(line) ? line : await translatePiece(line, translate));
    }
    out.push(lines.join('\n'));
  }
  return out;
}

/** Célula sem palavras, ou com cara de código (std::span, f(x), unique_ptr, Vec<T>), não muda. */
export function looksLikeCode(text: string): boolean {
  const t = text.trim();
  if (!/\p{L}{2,}/u.test(t)) return true;
  if (/::|->|[(){}[\];<>=#]/.test(t)) return true;
  return /^[\w.]+$/.test(t) && /[._]|[a-z][A-Z]/.test(t);
}
