import type { VolumeGuide } from '../../guide';

export const BASICS: VolumeGuide = {
  key: 'basicos',
  title: 'C++ basic concepts',
  summary:
    'Types, objects, scope, lifetime, name lookup, the ODR, the main function, undefined behavior and modules.',
  objective:
    'Understand what type, object, scope and lifetime mean, and how the compiler finds the declaration of each name.',
  intro: [
    'This volume gathers the concepts that the rest of the reference uses all the time: [types](cpp/language/type.html) and [objects](cpp/language/object.html), where a name is valid (its [scope](cpp/language/scope.html)), how long an object exists (its [lifetime](cpp/language/lifetime.html)) and how the compiler finds the declaration of each name, [name lookup](cpp/language/lookup.html). Much of the C++ that looks like magic, such as `std::cout << x` finding the right operator, is explained here, by [ADL](cpp/language/adl.html).',
    'On a first read, start with the [`main` function](cpp/language/main_function.html) and the [fundamental types](cpp/language/types.html), go on to scope, lifetime and the [ODR](cpp/language/definition.html), and keep the memory model, the translation phases and the ASCII chart for reference. Learn the idea of [undefined behavior](cpp/language/ub.html) early: a program that has it may do anything, including appear to work. C++20 [modules](cpp/language/modules.html) close the volume; compilers still support them only in part.',
  ],
  cards: {
    'cpp/language/basic_concepts.html':
      'The vocabulary the reference uses: entities, names, declarations and what makes up a program.',
    'cpp/comment.html': '`/* */` and `//` comments, and why the first kind does not nest.',
    'cpp/language/ascii.html':
      'The full ASCII chart, in decimal, octal and hexadecimal. For reference.',
    'cpp/language/punctuators.html': 'Every punctuator in the language and where it appears.',
    'cpp/language/identifiers.html':
      'Which identifiers are valid, which are reserved, and how qualified names and operator names are formed.',
    'cpp/language/type.html':
      'How types are classified (fundamental and compound), incomplete types and the dynamic type of an expression.',
    'cpp/language/types.html':
      'The fundamental types (`void`, `bool`, characters, integers and floating point), with the size and range of each.',
    'cpp/language/object.html':
      'What an object is: size, alignment, subobjects, object representation and strict aliasing.',
    'cpp/language/scope.html':
      'Where a declaration is valid: block scope, namespace scope, class scope and the others.',
    'cpp/language/lifetime.html':
      'When an object starts and stops existing, temporaries included, and what using it outside its lifetime means.',
    'cpp/language/definition.html':
      'Declaration and definition, and the ODR: each entity has one definition, or identical definitions in each translation unit.',
    'cpp/language/lookup.html':
      'Name lookup: how the compiler finds the declaration of each name that appears in the code.',
    'cpp/language/qualified_lookup.html':
      'Qualified name lookup: the name after `::`, in a class, a namespace or an enumeration.',
    'cpp/language/unqualified_lookup.html':
      'Unqualified name lookup: the scopes the compiler searches, from the inside out, until it finds the name.',
    'cpp/language/adl.html':
      "ADL: the call that finds the function in the arguments' namespace, like `std::cout`'s `operator<<`.",
    'cpp/language/as_if.html':
      'The as-if rule, which lets the compiler optimize freely as long as the observable behavior does not change.',
    'cpp/language/ub.html':
      'Undefined, unspecified and implementation-defined behavior, what the optimizer does with them, and "no diagnostic required".',
    'cpp/language/memory_model.html':
      'The memory model: bytes, memory locations and what counts as a conflict between threads.',
    'cpp/language/multithread.html':
      'Execution with several threads: data races, the order between threads and the forward progress guarantee.',
    'cpp/language/charset.html':
      'The character sets of the source code and of the program, and how text is encoded.',
    'cpp/language/translation_phases.html':
      'The translation phases from source file to program, from mapping characters to linking.',
    'cpp/language/main_function.html':
      'Where the program starts: the valid forms of `main`, its arguments and its return value.',
    'cpp/language/modules.html':
      'Modules (C++20): `export`, `import` and module units, the alternative to headers.',
    'cpp/keyword.html': 'The keywords, each with a link to the page that explains it.',
  },
  quiz: [
    {
      prompt: 'Which of these forms of `main` does every hosted implementation accept?',
      options: [
        '`void main()`',
        '`int main(int argc, char* argv[])`',
        '`auto main() -> void`',
        '`static int main()`',
      ],
      answer: 1,
      explanation:
        'The standard guarantees `int main()` and `int main(int argc, char* argv[])` (or equivalent forms). `main` must return `int` and cannot be `static` or `inline`. Unlike other functions, it may end without `return`: that means `return 0`.',
      review: 'cpp/language/main_function.html',
    },
    {
      prompt: 'Does this code compile?',
      code: `namespace geo {
    struct Point { int x, y; };
    void show(Point) {}
}

int main() {
    geo::Point p{1, 2};
    show(p);
}`,
      options: [
        'No: `geo::` is missing before `show`',
        "Yes: ADL also looks for `show` in `geo`, the argument's namespace",
        'Only with `using namespace geo;`',
        'Only if `show` is `inline`',
      ],
      answer: 1,
      explanation:
        'In an unqualified call, argument-dependent lookup adds the namespaces of the argument types to the usual places. Since `p` is a `geo::Point`, `geo::show` is found. The same mechanism makes `std::cout << x` find the `operator<<` in `std`.',
      review: 'cpp/language/adl.html',
    },
    {
      prompt:
        'An ordinary (non-`inline`) function is defined in a header included by two `.cpp` files of the same program. What happens?',
      options: [
        'Nothing: the compiler merges the two definitions',
        'It violates the ODR: the linker usually reports a duplicate definition',
        'Each file keeps its own copy, no problem',
        'It is an error only if the two definitions differ',
      ],
      answer: 1,
      explanation:
        'The One Definition Rule allows a single definition of a non-`inline` function in the whole program. With the header in two translation units there are two, and the linker complains about a "multiple definition". Marking the function `inline`, or keeping only the declaration in the header and the definition in a `.cpp`, fixes it.',
      review: 'cpp/language/definition.html',
    },
    {
      prompt: 'What does `main` return?',
      code: `int x = 1;

int main() {
    int x = 2;
    {
        int x = 3;
    }
    return x + ::x;
}`,
      options: ['3', '4', '5', 'It does not compile: `x` is declared three times'],
      answer: 0,
      explanation:
        'The `x` that holds 3 only exists inside the inner block. At the `return`, the unqualified `x` is the local one, which holds 2, and `::x` is the one in the global namespace, which holds 1: 2 + 1 = 3.',
      review: 'cpp/language/scope.html',
    },
    {
      prompt: 'What does the standard say about adding 1 to an `int` that holds `INT_MAX`?',
      options: [
        'It gives `INT_MIN`, by wraparound',
        'It is undefined behavior: the compiler may assume it never happens',
        'It is implementation-defined: each compiler documents the result',
        'It throws `std::overflow_error`',
      ],
      answer: 1,
      explanation:
        'Signed integer overflow is undefined behavior, and the optimizer uses that: it may conclude, for instance, that `x + 1 > x` is always true. Unsigned integers, in contrast, wrap around modulo 2ⁿ.',
      review: 'cpp/language/ub.html',
    },
    {
      prompt: 'Which of these statements about `sizeof` does the standard guarantee?',
      options: [
        '`sizeof(int) == 4`',
        '`sizeof(char) == 1`',
        '`sizeof(long) == 8`',
        '`sizeof(bool) == sizeof(int)`',
      ],
      answer: 1,
      explanation:
        '`sizeof(char)`, `sizeof(signed char)` and `sizeof(unsigned char)` are 1 by definition. The size of the other types depends on the platform: the standard only guarantees minimums and the order `short` ≤ `int` ≤ `long` ≤ `long long`. On 64-bit Windows, for example, `long` has 4 bytes.',
      review: 'cpp/language/types.html',
    },
  ],
};
