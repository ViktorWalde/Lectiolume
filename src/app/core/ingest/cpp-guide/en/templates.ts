import type { VolumeGuide } from '../../guide';

export const TEMPLATES: VolumeGuide = {
  key: 'templates',
  title: 'C++ templates',
  summary:
    'Class and function templates, template argument deduction, CTAD, specializations, parameter packs, fold expressions, SFINAE and concepts.',
  objective:
    'Write generic code with templates, understand how template arguments are deduced and constrain them with concepts.',
  intro: [
    'Templates are the generic programming mechanism of C++: you write a class or a function once in terms of a type not yet known, and the compiler generates a version for each type used. That is how the standard library has a `std::vector` that works for any element type. The [general page](cpp/language/templates.html) introduces the terms; [parameters and arguments](cpp/language/template_parameters.html), [class templates](cpp/language/class_template.html) and [function templates](cpp/language/function_template.html) are the core.',
    'Then come three groups. Deduction: [template argument deduction](cpp/language/template_argument_deduction.html), which works out the arguments from the call, and [CTAD](cpp/language/class_template_argument_deduction.html), which does the same for classes. Specializations, [explicit](cpp/language/template_specialization.html) and [partial](cpp/language/partial_specialization.html). And variadic templates, with [parameter packs](cpp/language/parameter_pack.html) and [fold expressions](cpp/language/fold.html). The volume ends with C++20 [concepts](cpp/language/constraints.html), which replace much of the [SFINAE](cpp/language/sfinae.html) trickery with readable requirements.',
  ],
  cards: {
    'cpp/language/templates.html':
      'What a template is, instantiation and specializations, with a map of the other pages and a note on template metaprogramming.',
    'cpp/language/template_parameters.html':
      'Template parameters and template arguments: types, values and templates as parameters.',
    'cpp/language/class_template.html':
      'Class templates: declaration and instantiation, explicit and implicit.',
    'cpp/language/function_template.html':
      'Function templates: declaration, instantiation and partial ordering between overloads.',
    'cpp/language/variable_template.html':
      'Variable templates (C++14): a family of variables, such as `pi<float>` and `pi<double>`.',
    'cpp/language/member_template.html':
      'Member templates: template functions and classes inside a class.',
    'cpp/language/template_argument_deduction.html':
      "Template argument deduction: how the compiler works out the template arguments from the call's arguments.",
    'cpp/language/class_template_argument_deduction.html':
      'CTAD (C++17): `std::pair p{1, 2.0};` without writing the template arguments, and deduction guides.',
    'cpp/language/template_specialization.html':
      'Explicit specialization: a dedicated implementation for an exact set of template arguments.',
    'cpp/language/partial_specialization.html':
      'Partial specialization: a version of a class template for a family of arguments, such as all pointers.',
    'cpp/language/parameter_pack.html':
      'Parameter packs (C++11): templates with any number of arguments, and pack expansion with `...`.',
    'cpp/language/sizeof....html': '`sizeof...` (C++11): how many elements a pack has.',
    'cpp/language/fold.html':
      'Fold expressions (C++17): applying an operator to every element of a pack, as in `(args + ...)`.',
    'cpp/language/pack_indexing.html':
      'Pack indexing (C++26): the element of a pack by index, `Ts...[0]`.',
    'cpp/language/dependent_name.html':
      'Dependent names: names that depend on a template parameter, and why they sometimes need `typename` or `template`.',
    'cpp/language/sfinae.html':
      'SFINAE: a substitution that fails removes the overload from the contest, without a compile error.',
    'cpp/language/constraints.html':
      'Constraints and concepts (C++20): requirements on template arguments, with readable error messages.',
    'cpp/language/requires.html':
      'Requires expressions (C++20): requirements written as expressions that must compile.',
  },
  quiz: [
    {
      prompt: 'What happens on the last line?',
      code: `template<class T>
T larger(T a, T b) { return a > b ? a : b; }

auto m = larger(1, 2.5);`,
      options: [
        '`T` is `double` and `m` is 2.5',
        'Error: `T` is deduced as `int` from one argument and as `double` from the other',
        '`T` is `int` and `m` is 2',
        '`m` is 1',
      ],
      answer: 1,
      explanation:
        'Each argument deduces `T` separately, and the deductions must agree. `int` and `double` do not, and template argument deduction makes no conversions to settle it. You can write `larger<double>(1, 2.5)`, and then the 1 is converted.',
      review: 'cpp/language/template_argument_deduction.html',
    },
    {
      prompt: 'Why do you write `typename` in `typename T::value_type x;` inside a template?',
      options: [
        'To declare that `T` is a class',
        'Because, before instantiation, the compiler assumes a dependent name such as `T::value_type` is not a type',
        'Because `value_type` is private',
        'It is not needed: it is just style',
      ],
      answer: 1,
      explanation:
        '`T::value_type` depends on `T`, which is not yet known. By rule, a dependent name is not treated as a type, and `typename` tells the compiler that it is. C++20 dropped the need for `typename` in some contexts where only a type makes sense.',
      review: 'cpp/language/dependent_name.html',
    },
    {
      prompt: 'What is the value of `s`?',
      code: `template<class... Ts>
auto sum(Ts... xs) { return (xs + ...); }

auto s = sum(1, 2, 3);`,
      options: ['3', '6', '123', 'It does not compile: the initial value is missing'],
      answer: 1,
      explanation:
        '`(xs + ...)` is a unary right fold: it expands to `1 + (2 + 3)`, which gives 6. With no arguments at all, this fold over `+` would not compile; an initial value, as in `(xs + ... + 0)`, fixes that.',
      review: 'cpp/language/fold.html',
    },
    {
      prompt: 'What does `std::vector v{1, 2, 3};` declare, since C++17?',
      options: [
        'Nothing: it is an error, `<int>` is missing',
        'A `std::vector<int>` with three elements',
        'A `std::vector<std::initializer_list<int>>`',
        'An array of three `int`',
      ],
      answer: 1,
      explanation:
        'With class template argument deduction, the template arguments are deduced from the initializer: the elements are `int`, so `v` is a `std::vector<int>`.',
      review: 'cpp/language/class_template_argument_deduction.html',
    },
    {
      prompt: 'What happens on the last line?',
      code: `template<class T>
    requires std::integral<T>
T twice(T x) { return x * 2; }

auto d = twice(2.5);`,
      options: [
        '`d` is 5.0',
        'A compile error: `double` does not satisfy `std::integral`',
        '`d` is 4, after truncating 2.5',
        'An error only at run time',
      ],
      answer: 1,
      explanation:
        'The requires clause demands that `T` satisfy the `std::integral` concept. With `T` deduced as `double`, the constraint is not satisfied, the function drops out of the contest and the call has no candidate left: the error says which requirement failed.',
      review: 'cpp/language/constraints.html',
    },
  ],
};
