import { C_GUIDES } from './c-guide';
import { C_EXAMPLES } from './cppreference-c-examples';
import {
  CPPREFERENCE_ARCHIVE,
  CPPREFERENCE_SITE,
  cppreferenceEditions,
  CppreferencePlan,
} from './cppreference-plan';

/**
 * Piloto: a referência da linguagem C (docs/11, § 10), dividida em volumes por assunto. Os
 * assuntos vêm do índice da linguagem (`c/language.html`), na ordem de estudo: expressões antes
 * de comandos, declarações antes de inicialização.
 */
export const CPPREFERENCE_C: CppreferencePlan = {
  sourceId: 'cppreference',
  archive: { ...CPPREFERENCE_ARCHIVE, extract: ['c'] },
  start: 'c/language.html',
  scope: [
    'c/language.html',
    'c/language/',
    'c/preprocessor.html',
    'c/preprocessor/',
    'c/keyword.html',
    'c/comment.html',
  ],
  codeLanguage: 'c',
  siteBase: CPPREFERENCE_SITE,
  outputDir: 'cppreference-c/',
  work: cppreferenceEditions({
    id: 'linguagem-c',
    name: 'C language',
    original: `${CPPREFERENCE_SITE}c/language`,
    topics: { 'pt-BR': ['C', 'Linguagem'], en: ['C', 'Language'] },
    spineColor: '#34495E',
    spineAccent: '#A9C3D6',
  }),
  translations: 'content/translations/cppreference-c/pt-BR',
  series: {
    id: 'linguagem-c',
    title: { 'pt-BR': 'Linguagem C', en: 'C language' },
    volumes: [
      { key: 'basicos', categories: ['c/language/basic_concepts.html', 'c/keyword.html'] },
      { key: 'expressoes', categories: ['c/language/expressions.html'] },
      { key: 'comandos', categories: ['c/language/statements.html'] },
      { key: 'declaracoes', categories: ['c/language/declarations.html'] },
      { key: 'inicializacao', categories: ['c/language/initialization.html'] },
      { key: 'funcoes', categories: ['c/language/functions.html'] },
      { key: 'preprocessador', categories: ['c/preprocessor.html'] },
      { key: 'diversos', categories: ['Miscellaneous'] },
    ],
    // O índice não lista estas; a ordem de leitura (quem cita primeiro) as poria longe.
    follows: {
      'c/language/typeof.html': 'c/language/typedef.html',
      'c/language/escape.html': 'c/language/character_constant.html',
    },
    merges: { 'c/language/auto.html': 'c/language/storage_duration.html' },
    drop: ['c/language.html'],
    aliasDirs: ['c/keyword/'],
    track: {
      subtitle: 'Da base da linguagem ao pré-processador, um assunto por volume',
      level: 'Iniciante → Avançado',
      accent: 'sage',
    },
  },
  guides: C_GUIDES,
  examples: C_EXAMPLES,
};
