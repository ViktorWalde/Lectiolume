/**
 * Link que abre um exemplo no Compiler Explorer (godbolt.org), já compilado e executado. O
 * código vai dentro do próprio link (estado do cliente em base64), então nada é enviado ao
 * site antes de a pessoa tocar no botão. Formato: https://godbolt.org/clientstate/<base64>.
 */

const SITE = 'https://godbolt.org/clientstate/';

import { RunSettings } from '../models';

/** O que o Compiler Explorer precisa para compilar uma linguagem do acervo. */
interface Toolchain {
  /** Id da linguagem no Compiler Explorer. */
  readonly language: string;
  readonly compilers: Readonly<Record<'gcc' | 'clang', string>>;
  /** A norma de sempre; uma regra com `-std=` nas opções troca por outra. */
  readonly std?: string;
}

/**
 * Compiladores conferidos em godbolt.org/api/compilers/c e /c++: x86-64 gcc 16.2, o de sempre,
 * e x86-64 clang 23.1.0, para os exemplos em que o GCC foge da norma ou que a página manda ver
 * no Clang. O C usa a norma padrão do GCC 16 (C23); o C++ fixa o C++23, a norma em vigor, que
 * o GCC 16 só usa com `-std` (o padrão dele é C++20) e que os exemplos do cppreference usam.
 */
const TOOLCHAINS: Readonly<Record<string, Toolchain>> = {
  c: { language: 'c', compilers: { gcc: 'cg162', clang: 'cclang2310' } },
  cpp: { language: 'c++', compilers: { gcc: 'g162', clang: 'clang2310' }, std: '-std=c++23' },
};

const OPTIONS = '-O2 -Wall';

/** Linguagens com compilador configurado; as outras ficam sem o botão. */
export const canRun = (language: string | undefined): boolean =>
  !!language && language in TOOLCHAINS;

/** As opções de sempre, a norma da linguagem (se a regra não troca) e as da regra. */
function optionsFor(toolchain: Toolchain, run?: RunSettings): string {
  const extra = run?.options ?? '';
  const std = /(^|\s)-std=/.test(extra) ? '' : (toolchain.std ?? '');
  return [OPTIONS, std, extra].filter(Boolean).join(' ');
}

export function compilerExplorerUrl(source: string, language: string, run?: RunSettings): string {
  const toolchain = TOOLCHAINS[language];
  const options = optionsFor(toolchain, run);
  const compiler = { id: toolchain.compilers[run?.compiler ?? 'gcc'], options, libs: [] };
  const state = {
    sessions: [
      {
        id: 1,
        language: toolchain.language,
        source,
        compilers: [],
        executors: [
          {
            compilerVisible: false,
            compilerOutputVisible: true,
            arguments: '',
            argumentsVisible: false,
            stdin: '',
            stdinVisible: false,
            compiler,
          },
        ],
      },
    ],
  };
  return SITE + base64Url(asciiJson(state));
}

/** JSON só com ASCII: o resto vira `\uXXXX`, e cada caractere é um byte. */
function asciiJson(value: unknown): string {
  return JSON.stringify(value).replace(
    /[\u007f-￿]/g,
    (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`,
  );
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/** Base64 com o alfabeto de URL (`-` e `_`), sem `=`, de um texto ASCII. */
export function base64Url(ascii: string): string {
  let out = '';
  for (let i = 0; i < ascii.length; i += 3) {
    const n =
      (ascii.charCodeAt(i) << 16) |
      ((ascii.charCodeAt(i + 1) || 0) << 8) |
      (ascii.charCodeAt(i + 2) || 0);
    const chars = Math.min(4, ascii.length - i + 1);
    for (let k = 0; k < chars; k++) out += ALPHABET[(n >> (18 - 6 * k)) & 63];
  }
  return out;
}
