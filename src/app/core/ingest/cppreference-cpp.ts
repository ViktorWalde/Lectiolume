import { CPP_GUIDES } from './cpp-guide';
import { CPP_EXAMPLES } from './cppreference-cpp-examples';
import {
  CPPREFERENCE_ARCHIVE,
  CPPREFERENCE_SITE,
  cppreferenceEditions,
  CppreferencePlan,
} from './cppreference-plan';

const LANG = 'cpp/language/';

/**
 * Atributos padrão, depois da página geral (`attributes.html`), na ordem da tabela dela: do
 * C++11 ao C++26 e, por último, o do Transactional Memory TS. Sem isso, cada um entraria depois
 * da primeira página que o cita, espalhado por quatro volumes.
 */
const ATTRIBUTES = [
  'noreturn',
  'carries_dependency',
  'deprecated',
  'fallthrough',
  'nodiscard',
  'maybe_unused',
  'likely',
  'no_unique_address',
  'assume',
  'indeterminate',
  'optimize_for_synchronized',
];

const attributesInOrder = (): Record<string, string> =>
  Object.fromEntries(
    ATTRIBUTES.map((name, i) => [
      `${LANG}attributes/${name}.html`,
      i === 0 ? `${LANG}attributes.html` : `${LANG}attributes/${ATTRIBUTES[i - 1]}.html`,
    ]),
  );

/**
 * As conversões e os literais, que o índice põe em Expressões: com eles, o volume teria 35
 * páginas e quase o dobro dos blocos do maior volume do C, e paginaria devagar no celular.
 */
const CONVERSIONS_AND_LITERALS = [
  'implicit_conversion',
  'explicit_cast',
  'cast_operator',
  'usual_arithmetic_conversions',
  'static_cast',
  'dynamic_cast',
  'const_cast',
  'reinterpret_cast',
  'escape',
  'bool_literal',
  'integer_literal',
  'floating_literal',
  'character_literal',
  'string_literal',
  'nullptr',
  'user_literal',
].map((name) => `${LANG}${name}.html`);

/**
 * A referência da linguagem C++ (docs/11, § 10), dividida em volumes por assunto, como a do C.
 * Os assuntos vêm do índice da linguagem (`cpp/language.html`), na ordem de estudo: a mesma do
 * C até as funções, depois classes, templates e exceções, que só o C++ tem, e por fim o
 * pré-processador e os tópicos diversos. Duas páginas de um ou dois parágrafos entram no fim
 * da página do assunto delas (`merges`).
 */
export const CPPREFERENCE_CPP: CppreferencePlan = {
  sourceId: 'cppreference',
  archive: { ...CPPREFERENCE_ARCHIVE, extract: ['cpp'] },
  start: 'cpp/language.html',
  // O índice cita `keywords.html` e `comments.html`, cópias de `keyword` e `comment`.
  scope: [
    'cpp/language.html',
    LANG,
    'cpp/preprocessor.html',
    'cpp/preprocessor/',
    'cpp/keyword.html',
    'cpp/keywords.html',
    'cpp/comment.html',
    'cpp/comments.html',
  ],
  codeLanguage: 'cpp',
  siteBase: CPPREFERENCE_SITE,
  outputDir: 'cppreference-cpp/',
  work: cppreferenceEditions({
    id: 'linguagem-cpp',
    name: 'C++ language',
    original: `${CPPREFERENCE_SITE}cpp/language`,
    topics: { 'pt-BR': ['C++', 'Linguagem'], en: ['C++', 'Language'] },
    spineColor: '#1E4E79',
    spineAccent: '#A7C7E7',
  }),
  translations: 'content/translations/cppreference-cpp/pt-BR',
  series: {
    id: 'linguagem-cpp',
    title: { 'pt-BR': 'Linguagem C++', en: 'C++ language' },
    volumes: [
      { key: 'basicos', categories: [`${LANG}basic_concepts.html`, 'cpp/keywords.html'] },
      { key: 'expressoes', categories: [`${LANG}expressions.html`] },
      { key: 'conversoes', categories: [], pages: CONVERSIONS_AND_LITERALS },
      { key: 'comandos', categories: [`${LANG}statements.html`] },
      { key: 'declaracoes', categories: [`${LANG}declarations.html`] },
      { key: 'inicializacao', categories: [`${LANG}initialization.html`] },
      { key: 'funcoes', categories: [`${LANG}functions.html`] },
      { key: 'classes', categories: [`${LANG}classes.html`] },
      { key: 'templates', categories: [`${LANG}templates.html`] },
      { key: 'excecoes', categories: [`${LANG}exceptions.html`] },
      { key: 'preprocessador', categories: ['cpp/preprocessor.html'] },
      { key: 'diversos', categories: ['Miscellaneous', 'Idioms'] },
    ],
    follows: attributesInOrder(),
    merges: {
      [`${LANG}ndr.html`]: `${LANG}ub.html`,
      [`${LANG}template_metaprogramming.html`]: `${LANG}templates.html`,
    },
    drop: ['cpp/language.html'],
    aliasDirs: ['cpp/keyword/', 'cpp/identifier_with_special_meaning/'],
    track: {
      subtitle: 'Da base da linguagem a classes, templates e exceções, um assunto por volume',
      level: 'Iniciante → Avançado',
      accent: 'terracotta',
    },
  },
  guides: CPP_GUIDES,
  examples: CPP_EXAMPLES,
};
