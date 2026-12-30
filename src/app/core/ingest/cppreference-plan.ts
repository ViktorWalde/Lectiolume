import { WorkMeta, asWorkId } from '../models';
import type { ExampleRule } from './examples';
import type { BilingualGuide, GuideLanguage } from './guide';
import type { SeriesSpec } from './series';

/** Arquivo de uma fonte numa versão fixa: o hash garante que a coleta pega sempre o mesmo. */
export interface ArchivePin {
  readonly url: string;
  readonly sha256: string;
  /** Data da versão (AAAA-MM-DD), que vai no rótulo da obra. */
  readonly retrieved: string;
  /** Pasta do arquivo onde ficam as páginas do idioma. */
  readonly root: string;
  /** Pastas a extrair, relativas a `root`. */
  readonly extract: readonly string[];
}

/** Como montar uma obra a partir do arquivo offline do cppreference. */
export interface CppreferencePlan {
  /** Id da fonte em SOURCE_CATALOG: a licença e a regra de uso vêm de lá. */
  readonly sourceId: string;
  readonly archive: ArchivePin;
  /** Página-índice que dá a ordem de leitura. */
  readonly start: string;
  /** O que entra: páginas exatas ou pastas terminadas em `/`. */
  readonly scope: readonly string[];
  readonly codeLanguage: string;
  readonly siteBase: string;
  /** Pasta das edições geradas, relativa a public/content/: um arquivo por volume e idioma. */
  readonly outputDir: string;
  /**
   * A ficha comum aos volumes em cada edição: a tradução em português (a padrão) e o original
   * em inglês. Cada volume troca id, título e resumo.
   */
  readonly work: Readonly<Record<GuideLanguage, WorkMeta>>;
  /** Pasta da tradução (docs/11 §9), relativa à raiz do projeto: um arquivo por seção. */
  readonly translations: string;
  readonly series: SeriesSpec;
  /** O guia escrito para o Lectiolume, nos dois idiomas: apresentação, cartões e exercícios. */
  readonly guides: readonly BilingualGuide[];
  /** Exemplos que o botão Executar trata de outro jeito (conferidos com o GCC 16). */
  readonly examples: readonly ExampleRule[];
}

const RETRIEVED = '2025-02-09';

/**
 * Arquivo offline oficial de 9 fev. 2025, listado em Cppreference:Archives e publicado no
 * GitHub por quem mantém o gerador do arquivo. É o mesmo para C e C++: cada plano extrai só a
 * pasta da sua linguagem.
 */
export const CPPREFERENCE_ARCHIVE: Omit<ArchivePin, 'extract'> = {
  url: 'https://github.com/PeterFeicht/cppreference-doc/releases/download/v20250209/html-book-20250209.tar.xz',
  sha256: 'ac50671a1f52d7f0ab0911d14450eb35e8c2f812edd0e426b2cd1e3d9db91d6f',
  retrieved: RETRIEVED,
  root: 'reference/en/',
};

export const CPPREFERENCE_SITE = 'https://en.cppreference.com/w/';

/** O que muda entre as obras do cppreference: a referência de origem, a cor e os temas. */
export interface CppreferenceWork {
  readonly id: string;
  /** Nome da referência no site (`C language`), que vai no título e no crédito. */
  readonly name: string;
  /** Página-índice da referência no site. */
  readonly original: string;
  readonly topics: Readonly<Record<GuideLanguage, readonly string[]>>;
  readonly spineColor: string;
  readonly spineAccent: string;
}

const LICENSE = 'CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/)';

/** O que muda na ficha entre as edições: idioma, autoria, rótulo da versão e crédito. */
function editionText(w: CppreferenceWork, language: GuideLanguage): Partial<WorkMeta> {
  if (language === 'pt-BR') {
    return {
      language: 'pt-BR',
      author: 'Colaboradores do cppreference.com',
      versionLabel: `cppreference, arquivo de ${RETRIEVED}`,
      attribution: `"${w.name}", do cppreference.com, pelos colaboradores do site, sob a licença ${LICENSE}. Original: ${w.original}, arquivo offline de ${RETRIEVED}. Adaptado para o Lectiolume: o texto foi traduzido para o português por tradução automática, ainda sem revisão humana, mantendo os termos técnicos em inglês; foi dividido em volumes por assunto e convertido para os blocos do leitor; a navegação do site e os avisos editoriais foram retirados; os links levam à página no Lectiolume ou no site; o botão de execução dos exemplos abre o Compiler Explorer. A apresentação, os exercícios e as notas do Lectiolume foram escritos para o Lectiolume e seguem a mesma licença.`,
    };
  }
  return {
    language: 'en',
    author: 'cppreference.com contributors',
    versionLabel: `cppreference, archive of ${RETRIEVED}`,
    attribution: `"${w.name}", from cppreference.com, by the site's contributors, under the ${LICENSE} license. Original: ${w.original}, offline archive of ${RETRIEVED}. Adapted for Lectiolume: the text was split into volumes by topic and converted to the reader's blocks; the site navigation and editorial notices were removed; links lead to the page in Lectiolume or on the site; the Run button opens the examples in Compiler Explorer. The overview, the exercises and the Lectiolume notes were written for Lectiolume and are under the same license.`,
  };
}

/** A ficha comum aos volumes numa edição; cada volume troca id, título e resumo. */
function edition(w: CppreferenceWork, language: GuideLanguage): WorkMeta {
  return {
    id: asWorkId(w.id),
    slug: w.id,
    title: w.name,
    subtitle: '',
    author: '',
    format: 'documentation',
    versionLabel: '',
    language,
    spineColor: w.spineColor,
    spineAccent: w.spineAccent,
    topics: [...w.topics[language]],
    summary: '',
    licenseCode: 'CC-BY-SA-3.0',
    sourceUrl: w.original,
    attribution: '',
    ...editionText(w, language),
  };
}

/** As fichas das duas edições: a tradução em português (a padrão) e o original em inglês. */
export const cppreferenceEditions = (
  w: CppreferenceWork,
): Readonly<Record<GuideLanguage, WorkMeta>> => ({
  'pt-BR': edition(w, 'pt-BR'),
  en: edition(w, 'en'),
});
