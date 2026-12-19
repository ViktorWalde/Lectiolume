/**
 * A leitura das páginas do arquivo extraído (docs/09): o jsdom lê cada página sem rodar scripts,
 * e o núcleo (core) converte. Aqui ficam o catálogo dos nomes oficiais, a conversão na ordem de
 * leitura, os atalhos das páginas de palavra-chave e as páginas que ninguém cita.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { JSDOM } from 'jsdom';

import { sha256 } from './archive.mjs';

/** Lê a página sem rodar scripts nem buscar recursos (o padrão do jsdom). */
export const parse = (base, path) =>
  new JSDOM(readFileSync(join(base, path), 'utf8')).window.document;

/**
 * Páginas do arquivo pelo nome oficial no wiki: as cópias de redirecionamento (types.html,
 * compatible_type.html) viram a página de destino (type.html). Link quebrado vira null.
 */
export function pageCatalog(core, base) {
  const names = new Map();
  const missing = new Set();
  const canonical = (path) => {
    if (names.has(path)) return names.get(path);
    let name = null;
    if (existsSync(join(base, path))) {
      const found = core.canonicalPath(readFileSync(join(base, path), 'utf8'), path);
      name = existsSync(join(base, found)) ? found : path;
    } else missing.add(path);
    names.set(path, name);
    return name;
  };
  return { canonical, missing };
}

export function convertPages(core, base, plan, order) {
  const gaps = new core.Gaps();
  const pages = [];
  const duplicates = [];
  const seen = new Map();
  for (const path of order) {
    const doc = parse(base, path);
    const hash = sha256(core.contentRoot(doc, path).innerHTML);
    if (seen.has(hash)) {
      duplicates.push(`${path} = ${seen.get(hash)}`);
      continue;
    }
    seen.set(hash, path);
    const spec = { path, order: pages.length + 1, ...pick(plan, 'codeLanguage', 'siteBase') };
    const page = core.normalizePage(doc, spec);
    pages.push({ path, section: page.section });
    gaps.merge(page.gaps);
  }
  return { pages, gaps: gaps.toRecord(), duplicates };
}

/**
 * Página de palavra-chave (fora do recorte) que só aponta para a página que explica o uso:
 * o link vai direto para essa página. null se não é dessas ou não aponta para o recorte.
 */
export function aliasFinder(core, base, plan, canonical, include) {
  const found = new Map();
  return (path) => {
    if (!plan.series.aliasDirs?.some((dir) => path.startsWith(dir))) return null;
    if (!existsSync(join(base, path))) return null;
    if (!found.has(path)) {
      const links = core.pageLinks(core.contentRoot(parse(base, path), path), path);
      found.set(path, links.map(canonical).find((p) => p && include(p)) ?? null);
    }
    return found.get(path);
  };
}

const pick = (obj, ...keys) => Object.fromEntries(keys.map((k) => [k, obj[k]]));

/** Páginas das pastas do recorte que nenhuma página da obra cita (cópias não contam). */
export function unreached(base, plan, order, canonical) {
  const taken = new Set(order);
  return plan.scope
    .filter((s) => s.endsWith('/'))
    .flatMap((dir) => readdirSync(join(base, dir), { recursive: true }).map((f) => dir + f))
    .filter((p) => p.endsWith('.html') && !taken.has(canonical(p)))
    .sort();
}
