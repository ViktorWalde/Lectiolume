import type { VolumeGuide } from '../../guide';

export const PREPROCESSOR: VolumeGuide = {
  key: 'preprocessador',
  title: 'O pré-processador de C++',
  summary:
    '#include, #define, function-like macros, compilação condicional, #pragma, #line, #error e #warning. Em português, com o original em inglês a um toque.',
  objective:
    'Usar #include, macros e compilação condicional, e saber por que o C++ moderno prefere constexpr e módulos.',
  intro: [
    'O pré-processador roda antes da compilação propriamente dita: inclui arquivos, troca as macros pelo texto delas e escolhe quais trechos do código seguem adiante. Ele não conhece tipos nem scopes, só texto, e por isso o C++ moderno prefere, onde dá, `constexpr` às macros e [módulos](cpp/language/modules.html) aos headers.',
    'Comece pela [página geral](cpp/preprocessor.html), siga com [`#include`](cpp/preprocessor/include.html) e [`#define`](cpp/preprocessor/replace.html), que estão em quase todo arquivo, e com a [compilação condicional](cpp/preprocessor/conditional.html), base dos include guards. As outras três páginas são curtas e servem de consulta. As diretivas são quase as mesmas do C.',
  ],
  cards: {
    'cpp/preprocessor.html':
      'O que o pré-processador faz antes da compilação, e a lista das diretivas.',
    'cpp/preprocessor/conditional.html':
      '`#if`, `#ifdef`, `#elifdef` (C++23) e os outros: compilar trechos só sob uma condição.',
    'cpp/preprocessor/replace.html':
      '`#define`: object-like e function-like macros, `#` e `##`, `__VA_ARGS__` e as macros predefinidas.',
    'cpp/preprocessor/include.html':
      '`#include`: a diferença entre `<arquivo>` e `"arquivo"`, e o `__has_include` (C++17).',
    'cpp/preprocessor/impl.html':
      '`#pragma` e `_Pragma`: o que cada compilador decide fazer, como o `#pragma once`.',
    'cpp/preprocessor/line.html':
      '`#line`: muda o número de linha e o nome de arquivo que as mensagens mostram.',
    'cpp/preprocessor/error.html':
      '`#error` e `#warning` (C++23): parar a compilação, ou só avisar, com uma mensagem.',
  },
  quiz: [
    {
      prompt: 'Quanto vale `n`?',
      code: `#define DOBRO(x) x * 2
int n = DOBRO(1 + 2);`,
      options: ['6', '5', '9', 'Não compila'],
      answer: 1,
      explanation:
        'A macro troca texto: `DOBRO(1 + 2)` vira `1 + 2 * 2`, que dá 5. Ponha parênteses no parâmetro e no corpo, `((x) * 2)`, ou prefira uma função `constexpr`, que não tem esse problema.',
      review: 'cpp/preprocessor/replace.html',
    },
    {
      prompt:
        'Para que serve o trio `#ifndef MEU_HEADER_H`, `#define MEU_HEADER_H` e `#endif` em volta de um header?',
      options: [
        'Para o header compilar mais rápido',
        'Para o conteúdo entrar uma vez só em cada translation unit, mesmo incluído várias vezes',
        'Para esconder o header dos outros arquivos',
        'Para declarar uma macro pública',
      ],
      answer: 1,
      explanation:
        'Na primeira inclusão, a macro ainda não existe: o conteúdo entra e a macro é definida. Nas seguintes, o `#ifndef` falha, e o conteúdo é pulado. O `#pragma once` faz o mesmo e é aceito pelos compiladores principais, mas não está na norma.',
      review: 'cpp/preprocessor/conditional.html',
    },
    {
      prompt: 'Qual a diferença entre `#include <x.h>` e `#include "x.h"`?',
      options: [
        'Nenhuma',
        'Com aspas, o compilador costuma procurar primeiro junto do arquivo atual, e depois nos lugares de `<>`',
        '`<>` é só para a biblioteca padrão, e as aspas, só para os arquivos do projeto',
        'As aspas não aceitam caminhos com pasta',
      ],
      answer: 1,
      explanation:
        'Os lugares de busca são implementation-defined. Na prática, a forma com aspas procura primeiro a partir da pasta do arquivo que inclui e, se não achar, se comporta como `<>`, que procura nas pastas do sistema e nas indicadas com `-I`.',
      review: 'cpp/preprocessor/include.html',
    },
    {
      prompt: 'Em `#if VERSAO >= 2`, se `VERSAO` não foi definida, o que acontece?',
      options: [
        'Erro: a macro não existe',
        'O identificador vale 0, a condição é falsa e o trecho é pulado',
        'A condição é verdadeira',
        'O pré-processador pergunta ao compilador',
      ],
      answer: 1,
      explanation:
        'Num `#if`, todo identificador que sobra depois da troca das macros (e não é `true` nem `false`) vale 0. É uma fonte de erros silenciosos; com `-Wundef`, o GCC e o Clang avisam.',
      review: 'cpp/preprocessor/conditional.html',
    },
    {
      prompt: 'Quanto vale `s`?',
      code: `#define NOME(x) #x
const char* s = NOME(a + b);`,
      options: ['`"x"`', '`"a + b"`', 'O valor de `a + b`', 'Não compila'],
      answer: 1,
      explanation:
        'O operador `#` transforma o argumento da macro numa string literal, com o texto como foi escrito. O `##` faz outra coisa: cola dois tokens num só.',
      review: 'cpp/preprocessor/replace.html',
    },
  ],
};
