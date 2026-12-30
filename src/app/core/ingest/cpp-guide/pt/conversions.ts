import type { VolumeGuide } from '../../guide';

export const CONVERSIONS: VolumeGuide = {
  key: 'conversoes',
  title: 'Conversões e literais em C++',
  summary:
    'Conversões implícitas, os quatro casts nomeados, o cast no estilo C, user-defined conversions e os literais de números, caracteres e strings. Em português, com o original em inglês a um toque.',
  objective:
    'Saber quais conversões acontecem sozinhas, qual cast usar em cada caso e qual é o tipo de cada literal.',
  intro: [
    'Este volume continua o anterior com duas partes que o índice da referência põe em Expressões e que aqui ganham um volume próprio. A primeira são as conversões: as [implícitas](cpp/language/implicit_conversion.html), que o compilador faz sozinho (e que pesam na escolha da sobrecarga numa chamada), e as explícitas, os casts. O C++ separa os casts por intenção: [`static_cast`](cpp/language/static_cast.html), [`dynamic_cast`](cpp/language/dynamic_cast.html), [`const_cast`](cpp/language/const_cast.html) e [`reinterpret_cast`](cpp/language/reinterpret_cast.html); o [cast no estilo C](cpp/language/explicit_cast.html) tenta um depois do outro.',
    'A segunda são os literais: números, caracteres e strings escritos no código, cada um com um tipo que vale conhecer (`\'a\'` é `char`, mas `"a"` é um array de `const char`). Comece pelas conversões implícitas e pelas [usual arithmetic conversions](cpp/language/usual_arithmetic_conversions.html), leia os casts na ordem e deixe os literais para quando precisar; os [user-defined literals](cpp/language/user_literal.html) fecham o volume.',
  ],
  cards: {
    'cpp/language/implicit_conversion.html':
      'As conversões que o compilador faz sozinho: promoções, conversões numéricas, de ponteiro e de qualificação, e a ordem delas numa sequência.',
    'cpp/language/explicit_cast.html':
      'O cast no estilo C, `(T)x`, e o de função, `T(x)`, e quais casts nomeados cada um tenta.',
    'cpp/language/cast_operator.html':
      'User-defined conversion function: `operator T()` numa classe, com ou sem `explicit`.',
    'cpp/language/usual_arithmetic_conversions.html':
      'Como os dois operandos de um operador aritmético chegam a um tipo comum.',
    'cpp/language/static_cast.html':
      '`static_cast`: as conversões conferidas na compilação, entre números, enums e ponteiros na hierarquia de classes.',
    'cpp/language/dynamic_cast.html':
      '`dynamic_cast`: a conversão na hierarquia conferida em tempo de execução, que dá `nullptr` ou lança quando falha.',
    'cpp/language/const_cast.html':
      '`const_cast`: tira ou põe `const` e `volatile`, e quando escrever no resultado é undefined behavior.',
    'cpp/language/reinterpret_cast.html':
      '`reinterpret_cast`: lê os mesmos bits como outro tipo, e as poucas conversões que dão resultado definido.',
    'cpp/language/escape.html':
      'Escape sequences, como `\\n` e `\\x41`, nos literais de caractere e de string.',
    'cpp/language/bool_literal.html': '`true` e `false`, e como viram números.',
    'cpp/language/integer_literal.html':
      'Literais inteiros em decimal, octal, hexadecimal e binário, os sufixos e o tipo de cada um.',
    'cpp/language/floating_literal.html':
      'Literais de ponto flutuante, com expoente, sufixos e a forma hexadecimal.',
    'cpp/language/character_literal.html':
      "Literais de caractere: `'a'`, os prefixos `u8`, `u`, `U` e `L`, e o tipo de cada um.",
    'cpp/language/string_literal.html':
      'String literals: os prefixos de codificação, as raw string literals e a concatenação de literais vizinhos.',
    'cpp/language/nullptr.html':
      '`nullptr` (C++11): o literal de ponteiro nulo, do tipo `std::nullptr_t`, que substitui `NULL` e `0`.',
    'cpp/language/user_literal.html':
      'User-defined literals (C++11): sufixos próprios, como `10_km`, e os da biblioteca, como `"abc"s` e `5ms`.',
  },
  quiz: [
    {
      prompt: 'Quanto vale `menor`, num compilador com `int` de 32 bits?',
      code: `int a = -1;
unsigned int b = 1;
bool menor = a < b;`,
      options: ['`true`', '`false`', 'Não compila', 'Depende do compilador'],
      answer: 1,
      explanation:
        'Pelas usual arithmetic conversions, com `int` e `unsigned int` do mesmo rank, o `int` vira `unsigned int`: -1 passa a ser o maior valor sem sinal, e a comparação dá `false`. Os compiladores avisam (`-Wsign-compare`), e o C++20 trouxe `std::cmp_less` para comparar sem essa surpresa.',
      review: 'cpp/language/usual_arithmetic_conversions.html',
    },
    {
      prompt:
        'Qual cast confere, em tempo de execução, se um `Base*` aponta mesmo para um `Derivada`?',
      options: [
        '`static_cast<Derivada*>(p)`',
        '`dynamic_cast<Derivada*>(p)`',
        '`reinterpret_cast<Derivada*>(p)`',
        '`const_cast<Derivada*>(p)`',
      ],
      answer: 1,
      explanation:
        '`dynamic_cast` consulta o tipo dinâmico do objeto (a classe precisa ser polimórfica, com ao menos uma função virtual) e devolve `nullptr` se o objeto não for um `Derivada`. `static_cast` faz a mesma conversão sem conferir: se o objeto não for um `Derivada`, usar o resultado é undefined behavior.',
      review: 'cpp/language/dynamic_cast.html',
    },
    {
      prompt: 'O que acontece?',
      code: `const int x = 10;
int* p = const_cast<int*>(&x);
*p = 20;`,
      options: [
        '`x` passa a valer 20',
        'Undefined behavior: `x` foi definido `const`',
        'Erro de compilação no `const_cast`',
        'Só `*p` vale 20; `x` continua 10, garantido',
      ],
      answer: 1,
      explanation:
        '`const_cast` tira o `const` do tipo, mas não do objeto. Modificar um objeto que foi definido `const` é undefined behavior; o `const_cast` só é seguro quando o objeto original não era `const`.',
      review: 'cpp/language/const_cast.html',
    },
    {
      prompt: 'Qual é o tipo de `"abc"`?',
      options: ['`std::string`', '`const char[4]`', '`char*`', '`const char[3]`'],
      answer: 1,
      explanation:
        'Uma string literal é um array de `const char` com os caracteres e o terminador nulo: `"abc"` tem 4 elementos. Para ter um `std::string`, use o sufixo `s` (`"abc"s`, de `std::string_literals`).',
      review: 'cpp/language/string_literal.html',
    },
    {
      prompt: 'Com as duas declarações, qual função `f(nullptr)` chama? E `f(0)`?',
      code: `void f(int);
void f(char*);`,
      options: [
        '`f(char*)` nas duas',
        '`f(char*)` com `nullptr`, `f(int)` com `0`',
        '`f(int)` nas duas',
        'As duas chamadas são ambíguas',
      ],
      answer: 1,
      explanation:
        '`0` é um literal `int`, e casa exatamente com `f(int)`. `nullptr` tem o tipo `std::nullptr_t`, que só converte para ponteiros: casa com `f(char*)`. Por isso `nullptr` substitui `NULL` e `0` como ponteiro nulo.',
      review: 'cpp/language/nullptr.html',
    },
    {
      prompt: 'Quanto vale `0x10 + 010 + 0b10`?',
      options: ['30', '26', '20', '36'],
      answer: 1,
      explanation:
        '`0x10` é hexadecimal (16), `010` começa com zero e é octal (8), e `0b10` é binário (2, desde o C++14): 16 + 8 + 2 = 26. O zero à esquerda é uma armadilha clássica: `010` não é dez.',
      review: 'cpp/language/integer_literal.html',
    },
  ],
};
