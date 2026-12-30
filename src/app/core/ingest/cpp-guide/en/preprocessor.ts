import type { VolumeGuide } from '../../guide';

export const PREPROCESSOR: VolumeGuide = {
  key: 'preprocessador',
  title: 'The C++ preprocessor',
  summary:
    '#include, #define, function-like macros, conditional compilation, #pragma, #line, #error and #warning.',
  objective:
    'Use #include, macros and conditional compilation, and know why modern C++ prefers constexpr and modules.',
  intro: [
    'The preprocessor runs before compilation proper: it includes files, replaces macros with their text and chooses which parts of the code go on. It knows nothing about types or scopes, only text, which is why modern C++ prefers, where it can, `constexpr` to macros and [modules](cpp/language/modules.html) to headers.',
    'Start with the [general page](cpp/preprocessor.html), go on to [`#include`](cpp/preprocessor/include.html) and [`#define`](cpp/preprocessor/replace.html), which are in almost every file, and to [conditional compilation](cpp/preprocessor/conditional.html), the basis of include guards. The other three pages are short and serve as reference. The directives are almost the same as in C.',
  ],
  cards: {
    'cpp/preprocessor.html':
      'What the preprocessor does before compilation, and the list of directives.',
    'cpp/preprocessor/conditional.html':
      '`#if`, `#ifdef`, `#elifdef` (C++23) and the others: compiling parts only under a condition.',
    'cpp/preprocessor/replace.html':
      '`#define`: object-like and function-like macros, `#` and `##`, `__VA_ARGS__` and the predefined macros.',
    'cpp/preprocessor/include.html':
      '`#include`: the difference between `<file>` and `"file"`, and `__has_include` (C++17).',
    'cpp/preprocessor/impl.html':
      '`#pragma` and `_Pragma`: what each compiler decides to do, such as `#pragma once`.',
    'cpp/preprocessor/line.html':
      '`#line`: changes the line number and file name that messages show.',
    'cpp/preprocessor/error.html':
      '`#error` and `#warning` (C++23): stop the compilation, or just warn, with a message.',
  },
  quiz: [
    {
      prompt: 'What is the value of `n`?',
      code: `#define TWICE(x) x * 2
int n = TWICE(1 + 2);`,
      options: ['6', '5', '9', 'It does not compile'],
      answer: 1,
      explanation:
        'The macro replaces text: `TWICE(1 + 2)` becomes `1 + 2 * 2`, which gives 5. Put parentheses around the parameter and the body, `((x) * 2)`, or prefer a `constexpr` function, which does not have this problem.',
      review: 'cpp/preprocessor/replace.html',
    },
    {
      prompt:
        'What is the trio `#ifndef MY_HEADER_H`, `#define MY_HEADER_H` and `#endif` around a header for?',
      options: [
        'To make the header compile faster',
        'So that the contents go into each translation unit only once, even if included several times',
        'To hide the header from other files',
        'To declare a public macro',
      ],
      answer: 1,
      explanation:
        'On the first inclusion, the macro does not exist yet: the contents go in and the macro is defined. On the next ones, the `#ifndef` fails and the contents are skipped. `#pragma once` does the same and is accepted by the major compilers, but it is not in the standard.',
      review: 'cpp/preprocessor/conditional.html',
    },
    {
      prompt: 'What is the difference between `#include <x.h>` and `#include "x.h"`?',
      options: [
        'None',
        'With quotes, the compiler usually searches next to the current file first, and then in the places of `<>`',
        '`<>` is only for the standard library, and quotes only for project files',
        'Quotes do not accept paths with folders',
      ],
      answer: 1,
      explanation:
        'The search places are implementation-defined. In practice, the quoted form searches first from the folder of the including file and, if nothing is found, behaves like `<>`, which searches the system folders and those given with `-I`.',
      review: 'cpp/preprocessor/include.html',
    },
    {
      prompt: 'In `#if VERSION >= 2`, if `VERSION` was never defined, what happens?',
      options: [
        'An error: the macro does not exist',
        'The identifier is 0, the condition is false and the part is skipped',
        'The condition is true',
        'The preprocessor asks the compiler',
      ],
      answer: 1,
      explanation:
        'In an `#if`, every identifier left after macro replacement (other than `true` and `false`) becomes 0. It is a source of silent bugs; with `-Wundef`, GCC and Clang warn.',
      review: 'cpp/preprocessor/conditional.html',
    },
    {
      prompt: 'What is the value of `s`?',
      code: `#define NAME(x) #x
const char* s = NAME(a + b);`,
      options: ['`"x"`', '`"a + b"`', 'The value of `a + b`', 'It does not compile'],
      answer: 1,
      explanation:
        'The `#` operator turns the macro argument into a string literal, with the text as it was written. `##` does something else: it pastes two tokens into one.',
      review: 'cpp/preprocessor/replace.html',
    },
  ],
};
