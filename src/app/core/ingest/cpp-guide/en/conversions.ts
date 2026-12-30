import type { VolumeGuide } from '../../guide';

export const CONVERSIONS: VolumeGuide = {
  key: 'conversoes',
  title: 'C++ conversions and literals',
  summary:
    'Implicit conversions, the four named casts, the C-style cast, user-defined conversions and the literals for numbers, characters and strings.',
  objective:
    'Know which conversions happen on their own, which cast to use in each case and what type each literal has.',
  intro: [
    'This volume continues the previous one with two parts that the reference index puts under Expressions and that get a volume of their own here. The first is conversions: the [implicit](cpp/language/implicit_conversion.html) ones, which the compiler does by itself (and which weigh on the choice of overload in a call), and the explicit ones, the casts. C++ separates casts by intent: [`static_cast`](cpp/language/static_cast.html), [`dynamic_cast`](cpp/language/dynamic_cast.html), [`const_cast`](cpp/language/const_cast.html) and [`reinterpret_cast`](cpp/language/reinterpret_cast.html); the [C-style cast](cpp/language/explicit_cast.html) tries one after another.',
    'The second is literals: numbers, characters and strings written in the code, each with a type worth knowing (`\'a\'` is a `char`, but `"a"` is an array of `const char`). Start with implicit conversions and the [usual arithmetic conversions](cpp/language/usual_arithmetic_conversions.html), read the casts in order and keep the literals for when you need them; [user-defined literals](cpp/language/user_literal.html) close the volume.',
  ],
  cards: {
    'cpp/language/implicit_conversion.html':
      'The conversions the compiler does by itself: promotions, numeric, pointer and qualification conversions, and their order in a sequence.',
    'cpp/language/explicit_cast.html':
      'The C-style cast, `(T)x`, and the functional cast, `T(x)`, and which named casts each one tries.',
    'cpp/language/cast_operator.html':
      'User-defined conversion function: `operator T()` in a class, with or without `explicit`.',
    'cpp/language/usual_arithmetic_conversions.html':
      'How the two operands of an arithmetic operator reach a common type.',
    'cpp/language/static_cast.html':
      '`static_cast`: the conversions checked at compile time, between numbers, enums and pointers in a class hierarchy.',
    'cpp/language/dynamic_cast.html':
      '`dynamic_cast`: the conversion in a hierarchy checked at run time, which gives `nullptr` or throws when it fails.',
    'cpp/language/const_cast.html':
      '`const_cast`: removes or adds `const` and `volatile`, and when writing through the result is undefined behavior.',
    'cpp/language/reinterpret_cast.html':
      '`reinterpret_cast`: reads the same bits as another type, and the few conversions with a defined result.',
    'cpp/language/escape.html':
      'Escape sequences, such as `\\n` and `\\x41`, in character and string literals.',
    'cpp/language/bool_literal.html': '`true` and `false`, and how they become numbers.',
    'cpp/language/integer_literal.html':
      'Integer literals in decimal, octal, hexadecimal and binary, their suffixes and the type of each.',
    'cpp/language/floating_literal.html':
      'Floating-point literals, with exponent, suffixes and the hexadecimal form.',
    'cpp/language/character_literal.html':
      "Character literals: `'a'`, the `u8`, `u`, `U` and `L` prefixes, and the type of each.",
    'cpp/language/string_literal.html':
      'String literals: encoding prefixes, raw string literals and the concatenation of adjacent literals.',
    'cpp/language/nullptr.html':
      '`nullptr` (C++11): the null pointer literal, of type `std::nullptr_t`, which replaces `NULL` and `0`.',
    'cpp/language/user_literal.html':
      'User-defined literals (C++11): your own suffixes, such as `10_km`, and the library\'s, such as `"abc"s` and `5ms`.',
  },
  quiz: [
    {
      prompt: 'What is the value of `less`, on a compiler with 32-bit `int`?',
      code: `int a = -1;
unsigned int b = 1;
bool less = a < b;`,
      options: ['`true`', '`false`', 'It does not compile', 'It depends on the compiler'],
      answer: 1,
      explanation:
        'By the usual arithmetic conversions, with `int` and `unsigned int` of the same rank, the `int` becomes `unsigned int`: -1 turns into the largest unsigned value, and the comparison gives `false`. Compilers warn (`-Wsign-compare`), and C++20 added `std::cmp_less` to compare without this surprise.',
      review: 'cpp/language/usual_arithmetic_conversions.html',
    },
    {
      prompt: 'Which cast checks, at run time, whether a `Base*` really points to a `Derived`?',
      options: [
        '`static_cast<Derived*>(p)`',
        '`dynamic_cast<Derived*>(p)`',
        '`reinterpret_cast<Derived*>(p)`',
        '`const_cast<Derived*>(p)`',
      ],
      answer: 1,
      explanation:
        "`dynamic_cast` looks at the object's dynamic type (the class must be polymorphic, with at least one virtual function) and returns `nullptr` if the object is not a `Derived`. `static_cast` does the same conversion without checking: if the object is not a `Derived`, using the result is undefined behavior.",
      review: 'cpp/language/dynamic_cast.html',
    },
    {
      prompt: 'What happens?',
      code: `const int x = 10;
int* p = const_cast<int*>(&x);
*p = 20;`,
      options: [
        '`x` now holds 20',
        'Undefined behavior: `x` was defined `const`',
        'A compile error at the `const_cast`',
        'Only `*p` holds 20; `x` stays 10, guaranteed',
      ],
      answer: 1,
      explanation:
        '`const_cast` removes `const` from the type, not from the object. Modifying an object that was defined `const` is undefined behavior; `const_cast` is only safe when the original object was not `const`.',
      review: 'cpp/language/const_cast.html',
    },
    {
      prompt: 'What is the type of `"abc"`?',
      options: ['`std::string`', '`const char[4]`', '`char*`', '`const char[3]`'],
      answer: 1,
      explanation:
        'A string literal is an array of `const char` with the characters and the null terminator: `"abc"` has 4 elements. To get a `std::string`, use the `s` suffix (`"abc"s`, from `std::string_literals`).',
      review: 'cpp/language/string_literal.html',
    },
    {
      prompt: 'With both declarations, which function does `f(nullptr)` call? And `f(0)`?',
      code: `void f(int);
void f(char*);`,
      options: [
        '`f(char*)` in both',
        '`f(char*)` with `nullptr`, `f(int)` with `0`',
        '`f(int)` in both',
        'Both calls are ambiguous',
      ],
      answer: 1,
      explanation:
        '`0` is an `int` literal, an exact match for `f(int)`. `nullptr` has type `std::nullptr_t`, which only converts to pointers: it matches `f(char*)`. That is why `nullptr` replaces `NULL` and `0` as the null pointer.',
      review: 'cpp/language/nullptr.html',
    },
    {
      prompt: 'What is the value of `0x10 + 010 + 0b10`?',
      options: ['30', '26', '20', '36'],
      answer: 1,
      explanation:
        '`0x10` is hexadecimal (16), `010` starts with a zero and is octal (8), and `0b10` is binary (2, since C++14): 16 + 8 + 2 = 26. The leading zero is a classic trap: `010` is not ten.',
      review: 'cpp/language/integer_literal.html',
    },
  ],
};
