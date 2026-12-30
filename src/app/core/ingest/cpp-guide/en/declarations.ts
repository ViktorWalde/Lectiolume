import type { VolumeGuide } from '../../guide';

export const DECLARATIONS: VolumeGuide = {
  key: 'declaracoes',
  title: 'C++ declarations',
  summary:
    'Pointers and references, arrays, enums, namespaces, const, storage duration and linkage, constexpr, auto, decltype, aliases and attributes.',
  objective:
    'Read and write declarations: pointers, references, qualifiers, namespaces, enums and the specifiers of modern C++.',
  intro: [
    'To declare is to introduce a name to the compiler and say what it is. This is the largest volume in the series because almost everything in the language goes through a declaration: [pointers](cpp/language/pointer.html) and [references](cpp/language/reference.html), [arrays](cpp/language/array.html), [enumerations](cpp/language/enum.html), [namespaces](cpp/language/namespace.html), the [`const` and `volatile`](cpp/language/cv.html) qualifiers, the [storage duration](cpp/language/storage_duration.html) and the linkage of each name.',
    'Start with the [general page](cpp/language/declarations.html) and follow the order up to enumerations: that is the core. Then come the specifiers of modern C++: [`constexpr`](cpp/language/constexpr.html), [`auto`](cpp/language/auto.html), [`decltype`](cpp/language/decltype.html) and [type aliases](cpp/language/type_alias.html) with `using`. [Attributes](cpp/language/attributes.html) close the volume, each on a short page: read the general one and look up the others when they show up in code.',
  ],
  cards: {
    'cpp/language/declarations.html':
      'What a declaration is, specifiers and declarators, with a map of the other pages.',
    'cpp/language/conflicting_declarations.html':
      'When two declarations of the same name clash, and when they can coexist.',
    'cpp/language/storage_duration.html':
      'Storage-class specifiers and storage duration (automatic, static, thread and dynamic), and the linkage of names.',
    'cpp/language/tu_local.html':
      'Translation-unit-local entities (C++20): what a module cannot expose to other translation units.',
    'cpp/language/language_linkage.html':
      '`extern "C"`: functions with the C convention, to call C from C++ and the other way round.',
    'cpp/language/namespace.html':
      'Namespaces: declaring and reopening, inline namespaces, unnamed ones and the using-directive.',
    'cpp/language/namespace_alias.html':
      'Namespace alias: a short name for a long namespace, such as `namespace fs = std::filesystem;`.',
    'cpp/language/reference.html':
      'References: lvalue references, rvalue references, forwarding references and reference collapsing.',
    'cpp/language/pointer.html':
      'Pointers: to objects, to functions and to members, the null pointer and `const` at each level.',
    'cpp/language/array.html':
      'Arrays: declaration, size, the conversion to a pointer and arrays of arrays.',
    'cpp/language/structured_binding.html':
      'Structured bindings (C++17): `auto [a, b] = pair;` with arrays, tuples and structs.',
    'cpp/language/enum.html':
      'Enumerations: the unscoped ones, inherited from C, and `enum class` (C++11), with the underlying type.',
    'cpp/language/inline.html':
      '`inline`: functions and variables that may be defined in several files, and how that relates to the ODR.',
    'cpp/language/asm.html':
      'The `asm` declaration, which embeds assembly; its effect depends on the compiler.',
    'cpp/language/cv.html':
      '`const` and `volatile`: the cv-qualifiers, where they go in a declaration and what they guarantee.',
    'cpp/language/constexpr.html':
      '`constexpr` (C++11): variables and functions that can be computed at compile time.',
    'cpp/language/consteval.html':
      '`consteval` (C++20): immediate functions, which can only be called at compile time.',
    'cpp/language/constinit.html':
      '`constinit` (C++20): guarantees that a static variable is initialized at compile time.',
    'cpp/language/decltype.html':
      '`decltype` (C++11): the declared type of an entity, or the type and value category of an expression.',
    'cpp/language/auto.html':
      'Placeholder type specifiers: `auto` and `decltype(auto)`, with the type deduced from the initializer.',
    'cpp/language/typedef.html': '`typedef`: a new name for a type, the C way.',
    'cpp/language/type_alias.html':
      '`using` as a type alias and alias template (C++11), the modern form of `typedef`.',
    'cpp/language/elaborated_type_specifier.html':
      'Elaborated type specifier: `class X`, `struct X` or `enum E` to name a type hidden by another name.',
    'cpp/language/attributes.html':
      'The syntax of attributes, `[[...]]`, and the list of standard attributes.',
    'cpp/language/attributes/noreturn.html':
      '`[[noreturn]]`: the function never returns to its caller (like `std::exit`).',
    'cpp/language/attributes/carries_dependency.html':
      '`[[carries_dependency]]`: memory-order dependencies across functions; hardly any compiler makes use of it.',
    'cpp/language/attributes/deprecated.html':
      '`[[deprecated]]`: marks what should no longer be used, with a warning at compile time.',
    'cpp/language/attributes/fallthrough.html':
      '`[[fallthrough]]`: falling from one `case` into the next is intended.',
    'cpp/language/attributes/nodiscard.html':
      '`[[nodiscard]]`: warns when the returned value is ignored.',
    'cpp/language/attributes/maybe_unused.html':
      '`[[maybe_unused]]`: silences the warning about an unused entity.',
    'cpp/language/attributes/likely.html':
      '`[[likely]]` and `[[unlikely]]` (C++20): hints about which path is more probable.',
    'cpp/language/attributes/no_unique_address.html':
      '`[[no_unique_address]]` (C++20): an empty member that takes no space.',
    'cpp/language/attributes/assume.html':
      '`[[assume]]` (C++23): a condition the optimizer may assume to be true.',
    'cpp/language/attributes/indeterminate.html':
      '`[[indeterminate]]` (C++26): a variable left without an initial value on purpose.',
    'cpp/language/attributes/optimize_for_synchronized.html':
      '`[[optimize_for_synchronized]]` (TM TS): a hint for functions called inside `synchronized` blocks.',
    'cpp/language/alignas.html':
      '`alignas` (C++11): requires a stricter alignment for a variable or a type.',
    'cpp/language/static_assert.html':
      '`static_assert` (C++11): a condition checked at compile time, with an error message.',
  },
  quiz: [
    {
      prompt: 'What happens on the last line?',
      code: `int a = 1, b = 2;
int& r = a;
r = b;`,
      options: [
        '`r` now refers to `b`',
        '`a` gets 2; `r` still refers to `a`',
        '`b` gets 1',
        'It does not compile: a reference cannot be assigned',
      ],
      answer: 1,
      explanation:
        'A reference is another name for the object it was initialized with and cannot be rebound. `r = b` assigns the value of `b` to `a`, through `r`.',
      review: 'cpp/language/reference.html',
    },
    {
      prompt: 'In `const int* p;` and `int* const q = &x;`, what can change?',
      options: [
        'Nothing, in either',
        '`p` can point elsewhere but not change the pointed-to value; `q` cannot point elsewhere but changes the value',
        'The opposite: `p` is fixed, and `q` cannot change the value',
        'Both are the same thing',
      ],
      answer: 1,
      explanation:
        'The `const` applies to what is on its left (or on its right, if it comes first). In `const int* p`, the pointed-to `int` is `const`: `p` changes, `*p` does not. In `int* const q`, the pointer itself is `const`: `q` does not change, `*q` does.',
      review: 'cpp/language/pointer.html',
    },
    {
      prompt: 'Does this code compile?',
      code: `enum class Color { red, green };
int n = Color::green;`,
      options: [
        'Yes, and `n` is 1',
        'No: an `enum class` does not convert to `int` by itself',
        'Yes, and `n` is 0',
        'No: the underlying type is missing',
      ],
      answer: 1,
      explanation:
        'The enumerators of a scoped enumeration (`enum class`) do not convert implicitly to an integer; you need `static_cast<int>(Color::green)`, which gives 1. Unscoped enums, inherited from C, do convert.',
      review: 'cpp/language/enum.html',
    },
    {
      prompt: 'What is the difference between a `constexpr` function and a `consteval` one?',
      options: [
        'None: they are synonyms',
        'A `constexpr` function can run at compile time or at run time; a `consteval` one only at compile time',
        'A `consteval` function runs at run time; a `constexpr` one does not',
        'A `constexpr` function only accepts integer parameters',
      ],
      answer: 1,
      explanation:
        'A `constexpr` function is computed at compile time when the context requires a constant expression and the arguments allow it; otherwise it runs as an ordinary function. A `consteval` function (C++20) is an immediate function: every call must produce a constant expression.',
      review: 'cpp/language/consteval.html',
    },
    {
      prompt: 'Does this code compile?',
      code: `const int c = 10;
auto a = c;
a = 20;`,
      options: [
        'No: `a` is a `const int`',
        'Yes: `auto` drops the top-level `const`, and `a` is an `int`',
        'No: `auto` requires a literal',
        'Yes, but `c` also becomes 20',
      ],
      answer: 1,
      explanation:
        '`auto` deduction follows template argument deduction: for a plain variable (without `&`), references and the top-level `const` are dropped, and `a` is an `int` copy. With `auto&`, the `const` would stay: `const int&`.',
      review: 'cpp/language/auto.html',
    },
    {
      prompt: 'What are `n` and `s`?',
      code: `std::pair<int, std::string> p{1, "one"};
auto [n, s] = p;`,
      options: [
        'Names for the members of a copy of `p`: changing `n` does not change `p.first`',
        'References to `p.first` and `p.second`: changing `n` changes `p`',
        'An array of two elements',
        'It does not compile: `std::pair` is not a struct',
      ],
      answer: 0,
      explanation:
        'With `auto` (without `&`), the structured binding creates a hidden object copied from `p`, and `n` and `s` are names for its members. With `auto& [n, s] = p;`, the names refer to the members of `p` itself.',
      review: 'cpp/language/structured_binding.html',
    },
  ],
};
