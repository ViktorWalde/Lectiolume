import type { VolumeGuide } from '../../guide';

export const EXCEPTIONS: VolumeGuide = {
  key: 'excecoes',
  title: 'C++ exceptions',
  summary:
    'throw, try and catch, stack unwinding, the safety guarantees, the noexcept specifier and operator, and the old exception specifications.',
  objective:
    'Throw and catch exceptions, know what happens to the objects along the way and when to declare a function noexcept.',
  intro: [
    'Exceptions are the C++ mechanism for reporting an error far from where it can be handled: a function [throws](cpp/language/throw.html) an object with `throw`, execution goes back through the calls destroying the local objects (stack unwinding) and stops at the first [handler](cpp/language/catch.html) that accepts that type. The [general page](cpp/language/exceptions.html) also explains the guarantees a function can give when an exception passes through it.',
    'These are seven short pages, to read in order. The last three are about declaring whether a function throws: the [`noexcept` specifier](cpp/language/noexcept_spec.html), which matters for performance (a `noexcept` move constructor lets `std::vector` move instead of copy), the [`noexcept` operator](cpp/language/noexcept.html), and [dynamic exception specifications](cpp/language/except_spec.html), removed in C++17, which only show up in old code.',
  ],
  cards: {
    'cpp/language/exceptions.html':
      'What exceptions are, when to use them and the safety guarantees: nothrow, strong and basic.',
    'cpp/language/try.html':
      'The `try` block and the function-try-block, which catches exceptions even from the member initializer list.',
    'cpp/language/throw.html':
      '`throw`: throwing an exception, the exception object, rethrowing and stack unwinding.',
    'cpp/language/catch.html':
      '`catch`: handlers, the order in which they are tried and `catch (...)`.',
    'cpp/language/noexcept_spec.html':
      'The `noexcept` specifier (C++11): the promise that a function does not throw, and `std::terminate` when it does.',
    'cpp/language/except_spec.html':
      'Dynamic exception specifications, `throw(X, Y)`: the old mechanism, removed in C++17.',
    'cpp/language/noexcept.html':
      'The `noexcept` operator (C++11): asks, at compile time, whether an expression can throw.',
  },
  quiz: [
    {
      prompt: 'Which handler deals with the exception?',
      code: `try {
    throw std::out_of_range("out");
} catch (const std::exception& e) {
    // A
} catch (const std::out_of_range& e) {
    // B
}`,
      options: [
        'B, which is the exact type',
        'A, the first one that accepts the type',
        'Both, one after the other',
        'Neither: the exception escapes',
      ],
      answer: 1,
      explanation:
        'Handlers are tried in the order they appear, and the first one that accepts the type wins. `std::out_of_range` derives from `std::exception`, so A catches it and B is never reached (compilers warn). Put the most specific types first.',
      review: 'cpp/language/catch.html',
    },
    {
      prompt: 'Why catch exceptions by reference, as in `catch (const std::exception& e)`?',
      options: [
        'Because by value does not compile',
        'To avoid copying the object and slicing it when it is of a derived class',
        'To be able to rethrow the exception',
        'So that the exception outlives the program',
      ],
      answer: 1,
      explanation:
        "Catching by value copies the exception object and, if it is of a derived class, keeps only the base part, so virtual functions such as `what()` become the base's. By reference, the handler sees the original object, with its dynamic type.",
      review: 'cpp/language/catch.html',
    },
    {
      prompt: 'What happens when an exception leaves a function declared `noexcept`?',
      options: [
        'The exception keeps propagating as usual',
        '`std::terminate` is called, and the program ends',
        'The exception is ignored',
        'A compile error',
      ],
      answer: 1,
      explanation:
        '`noexcept` is a promise, not a compile-time check: if an exception escapes, `std::terminate` is called (and stack unwinding may not even happen). That is why `noexcept` only goes on functions that really do not throw.',
      review: 'cpp/language/noexcept_spec.html',
    },
    {
      prompt:
        'During stack unwinding, what happens to the local objects of the functions the exception passes through?',
      options: [
        'They stay in memory until the program ends',
        'They are destroyed, in reverse order of construction',
        'They are destroyed in the same order they were constructed',
        'Only those created with `new` are destroyed',
      ],
      answer: 1,
      explanation:
        'Every automatic object already constructed is destroyed, in reverse order, until execution reaches the handler. That is what makes RAII work: a file or a lock held by a local object is released even when an exception passes.',
      review: 'cpp/language/throw.html',
    },
    {
      prompt: 'What does `noexcept(f())` do?',
      options: [
        'Calls `f` and catches any exception',
        'Gives `true` if the call `f()` cannot throw, without calling `f`',
        'Declares `f` as `noexcept`',
        'Throws an exception if `f` might throw',
      ],
      answer: 1,
      explanation:
        'The `noexcept` operator is computed at compile time, like `sizeof`: the expression is not executed. The result is `true` when no part of it can throw, for example when `f` was declared `noexcept`.',
      review: 'cpp/language/noexcept.html',
    },
  ],
};
