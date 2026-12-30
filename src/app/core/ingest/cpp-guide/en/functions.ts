import type { VolumeGuide } from '../../guide';

export const FUNCTIONS: VolumeGuide = {
  key: 'funcoes',
  title: 'C++ functions',
  summary:
    'Function declarations, default arguments, variadic functions, lambdas, overload resolution, operator overloading and coroutines.',
  objective:
    'Declare functions and lambdas, overload functions and operators, and understand how the compiler picks the overload for a call.',
  intro: [
    'This volume covers C++ functions: the [declaration](cpp/language/function.html), which adds default arguments, trailing return types and `= delete` functions to what C has; [lambdas](cpp/language/lambda.html), anonymous functions that capture variables from the surrounding scope; and overloading, of functions and of [operators](cpp/language/operators.html).',
    'The most important page, and the longest, is [overload resolution](cpp/language/overload_resolution.html): it explains how the compiler chooses among functions with the same name, and it does not need to be read in one go. Read the declaration and lambdas first, then operator overloading. C++20 [coroutines](cpp/language/coroutines.html) close the volume: the mechanism is low-level and almost always shows up behind a library.',
  ],
  cards: {
    'cpp/language/functions.html':
      'The overview of functions: declaration, call and the pages in this volume.',
    'cpp/language/function.html':
      'Declaring and defining functions: parameters, return type, trailing return type, `= default` and `= delete`.',
    'cpp/language/default_arguments.html':
      'Default arguments: values a call may leave out, and where to declare them.',
    'cpp/language/variadic_arguments.html':
      'C-style variadic functions, with `...` and `va_list`, and the promotions the arguments undergo.',
    'cpp/language/lambda.html':
      'Lambda expressions (C++11): anonymous functions, the capture list and generic lambdas.',
    'cpp/language/overload_resolution.html':
      'Overload resolution: how the compiler picks one among several functions with the same name.',
    'cpp/language/operators.html':
      'Operator overloading: which operators can be overloaded, the canonical forms and the restrictions.',
    'cpp/language/overloaded_address.html':
      'The address of an overloaded function: the target type picks the overload.',
    'cpp/language/coroutines.html':
      'Coroutines (C++20): functions that suspend and resume, with `co_await`, `co_yield` and `co_return`.',
  },
  quiz: [
    {
      prompt: 'What is the value of `r`?',
      code: `int n = 1;
auto f = [n]() { return n * 10; };
n = 5;
int r = f();`,
      options: ['10', '50', '0', 'It does not compile: the lambda cannot read `n`'],
      answer: 0,
      explanation:
        '`[n]` captures by copy at the moment the lambda is created, when `n` is 1. Changing `n` afterwards does not change the copy. With `[&n]`, the capture would be by reference, and `r` would be 50.',
      review: 'cpp/language/lambda.html',
    },
    {
      prompt: 'What happens at the call?',
      code: `void f(long);
void f(double);

f(10);`,
      options: [
        'It calls `f(long)`',
        'It calls `f(double)`',
        'Error: the call is ambiguous',
        'It calls both',
      ],
      answer: 2,
      explanation:
        '`10` is an `int`. Both to `long` and to `double` the conversion has the same rank (conversion), and neither is better than the other: the call is ambiguous. If there were an `f(int)`, it would be chosen, as an exact match.',
      review: 'cpp/language/overload_resolution.html',
    },
    {
      prompt:
        'Where do the default arguments of a function declared in a header and defined in a `.cpp` go?',
      options: [
        'In both places, repeated',
        'In the declaration in the header, which is what callers see',
        'Only in the definition',
        'Nowhere: only constructors accept them',
      ],
      answer: 1,
      explanation:
        'The default argument must be visible at the call, so it goes in the declaration in the header. Repeating it in the definition is an error: a default argument cannot be redefined in the same scope.',
      review: 'cpp/language/default_arguments.html',
    },
    {
      prompt: 'Which of these operators cannot be overloaded?',
      options: ['`+`', '`[]`', '`::`', '`()`'],
      answer: 2,
      explanation:
        '`::`, `.`, `.*` and `?:` cannot be overloaded. `+`, `[]` and `()` can, and overloading `()` is what makes an object behave like a function (a function object).',
      review: 'cpp/language/operators.html',
    },
    {
      prompt: 'What happens at the call?',
      code: `void size(int);
void size(double) = delete;

size(2.5);`,
      options: [
        'It converts 2.5 to `int` and calls the first one',
        'A compile error: overload resolution picks the deleted function',
        'It calls the second one, which does nothing',
        'An error only at link time',
      ],
      answer: 1,
      explanation:
        'A `= delete` function takes part in overload resolution as usual; if it is the one chosen, the call is a compile error. That is how an unwanted conversion is forbidden: here, passing a `double`.',
      review: 'cpp/language/function.html',
    },
  ],
};
