import type { VolumeGuide } from '../../guide';

export const INITIALIZATION: VolumeGuide = {
  key: 'inicializacao',
  title: 'C++ initialization',
  summary:
    'The ways to initialize (with =, parentheses and braces), default, value, copy, direct and list-initialization, aggregates, references and copy elision.',
  objective:
    'Know which kind of initialization each written form performs and what an object without an explicit value holds.',
  intro: [
    'In C++, giving an object its initial value takes more than one form, and each follows different rules: `T x;`, `T x = v;`, `T x(v);`, `T x{v};` and `T x = {v};` are not synonyms. The [general page](cpp/language/initialization.html) links each written form to the kind of initialization it performs, and the other pages detail each kind.',
    'Read in order: [default-initialization](cpp/language/default_initialization.html) and [value-initialization](cpp/language/value_initialization.html) answer what an object without an explicit value holds; [copy-initialization](cpp/language/copy_initialization.html) and [direct-initialization](cpp/language/direct_initialization.html) explain the difference between `=` and parentheses; [list-initialization](cpp/language/list_initialization.html), with braces, is the form modern C++ recommends and has rules of its own. [Copy elision](cpp/language/copy_elision.html) closes the volume and explains why returning an object by value usually does not cost a copy.',
  ],
  cards: {
    'cpp/language/initialization.html':
      'The overview: the ways to write an initializer, the kind of initialization of each and the initialization of static variables.',
    'cpp/language/default_initialization.html':
      'Default-initialization: `T x;`, without an initializer, and why a local `int` has an indeterminate value.',
    'cpp/language/value_initialization.html':
      'Value-initialization: `T()` and `T{}`, which zero simple types and call the default constructor of classes.',
    'cpp/language/copy_initialization.html':
      'Copy-initialization: `T x = value;`, which does not consider `explicit` constructors.',
    'cpp/language/direct_initialization.html':
      'Direct-initialization: `T x(value);`, which considers every constructor.',
    'cpp/language/aggregate_initialization.html':
      'Aggregate initialization: arrays and simple structs in braces, with C++20 designated initializers.',
    'cpp/language/list_initialization.html':
      'List-initialization (C++11): initialization with braces, which forbids narrowing and prefers `std::initializer_list`.',
    'cpp/language/reference_initialization.html':
      'How a reference binds to an object, and when a temporary gets its lifetime extended.',
    'cpp/language/zero_initialization.html':
      'Zero-initialization: what zeroes static variables before any other initialization.',
    'cpp/language/constant_initialization.html':
      'Constant initialization: static variables with a value computed at compile time, at no cost at startup.',
    'cpp/language/copy_elision.html':
      'Copy elision: when the object is built directly in its destination, with no copy or move, and when that is mandatory (C++17).',
  },
  quiz: [
    {
      prompt: 'Which of these lines does not compile?',
      options: ['`int a = 3.7;`', '`int b(3.7);`', '`int c{3.7};`', '`double d{3};`'],
      answer: 2,
      explanation:
        'List-initialization forbids narrowing conversions: from `double` to `int` the fractional part is lost, so `int c{3.7}` is an error. The forms with `=` and with parentheses accept it and truncate to 3. `double d{3}` loses nothing and compiles.',
      review: 'cpp/language/list_initialization.html',
    },
    {
      prompt:
        'How many elements does `std::vector<int> v{10, 2};` have? And `std::vector<int> w(10, 2);`?',
      options: ['2 and 10', '10 and 2', '10 in both', '2 in both'],
      answer: 0,
      explanation:
        'With braces, a constructor taking `std::initializer_list` is preferred: `v` has the elements 10 and 2. With parentheses, the (count, value) constructor applies: `w` has ten elements equal to 2.',
      review: 'cpp/language/list_initialization.html',
    },
    {
      prompt: 'What is the value of `x` in `int x{};`, declared inside a function?',
      options: ['Indeterminate', '0', '1', 'It does not compile: the braces need values'],
      answer: 1,
      explanation:
        'Empty braces perform value-initialization, which for an `int` is zero-initialization: `x` is 0. Without an initializer (`int x;`), it would be default-initialization, and a local `int` would have an indeterminate value.',
      review: 'cpp/language/value_initialization.html',
    },
    {
      prompt: 'Which of the last two declarations compiles?',
      code: `struct Meters { explicit Meters(double v); };
Meters a(2.5);
Meters b = 2.5;`,
      options: ['Both', 'Only `a`', 'Only `b`', 'Neither'],
      answer: 1,
      explanation:
        'Copy-initialization (with `=`) only considers constructors that are not `explicit`; direct-initialization (with parentheses) considers all of them. That is how `explicit` prevents conversions the programmer did not ask for.',
      review: 'cpp/language/copy_initialization.html',
    },
    {
      prompt: 'Does this code compile in C++17?',
      code: `struct S {
    S();
    S(const S&) = delete;
    S(S&&) = delete;
};

S f() { return S(); }
S s = f();`,
      options: [
        'No: `S` can be neither copied nor moved',
        'Yes: since C++17, a prvalue initializes the destination directly, with no copy or move',
        'Only with optimization on',
        'Only if `f` is `inline`',
      ],
      answer: 1,
      explanation:
        'Since C++17, a prvalue of the same type initializes the destination object directly (copy elision is mandatory in that case), so neither the copy constructor nor the move constructor needs to exist. With a named local variable (`S x; return x;`), elision is optional, and the move constructor would have to exist.',
      review: 'cpp/language/copy_elision.html',
    },
  ],
};
