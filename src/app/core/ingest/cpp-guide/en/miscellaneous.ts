import type { VolumeGuide } from '../../guide';

export const MISCELLANEOUS: VolumeGuide = {
  key: 'diversos',
  title: 'C++ miscellaneous topics and idioms',
  summary:
    'The history of C++, the rules for extending namespace std, acronyms and the idioms: RAII, rule of three/five/zero, CRTP and PImpl.',
  objective:
    'Know the history of the C++ versions and the idioms that organize code: RAII, rule of zero, CRTP and PImpl.',
  intro: [
    'The last volume gathers pages that do not fit a single topic. The first part is context: the [history of C++](cpp/language/history.html), version by version, the rules for [extending namespace `std`](cpp/language/extending_std.html) and a list of [acronyms](cpp/language/acronyms.html).',
    'The second part is idioms, patterns of use the C++ community has established. The most important is [RAII](cpp/language/raii.html), which ties each resource to the lifetime of an object and is the basis of `std::unique_ptr`, `std::lock_guard` and the containers. The [rule of three/five/zero](cpp/language/rule_of_three.html) says when a class needs to write its own special member functions. [CRTP](cpp/language/crtp.html) and [PImpl](cpp/language/pimpl.html) are techniques for specific cases.',
  ],
  cards: {
    'cpp/language/history.html':
      'The history of C++, from 1979\'s "C with Classes" to C++26, version by version.',
    'cpp/language/extending_std.html':
      'What a program may and may not add to namespace `std`, such as specializing `std::hash`.',
    'cpp/language/acronyms.html':
      'The acronyms that appear in the reference and in discussions about C++. For reference.',
    'cpp/language/crtp.html':
      'CRTP: a class that inherits from a template instantiated with itself, for compile-time polymorphism.',
    'cpp/language/pimpl.html':
      "PImpl: hiding a class's implementation behind a pointer, to keep the header stable.",
    'cpp/language/raii.html':
      'RAII: a resource (memory, file, lock) tied to the lifetime of an object and released in its destructor.',
    'cpp/language/rule_of_three.html':
      'The rule of three/five/zero: when to write the special member functions, and when to write none.',
    'cpp/language/Zero-overhead_principle.html':
      'The zero-overhead principle: you do not pay for what you do not use.',
  },
  quiz: [
    {
      prompt: 'What is the central idea of RAII?',
      options: [
        'Allocating everything with `new` at the start of the program',
        "Acquiring the resource in an object's constructor and releasing it in the destructor",
        'Using `try` and `catch` in every function',
        'Avoiding classes with destructors',
      ],
      answer: 1,
      explanation:
        'In RAII (Resource Acquisition Is Initialization), the resource belongs to an object: it is obtained when the object is constructed and released when it is destroyed. Since the destructor runs at the end of the scope, with or without an exception, the resource does not leak.',
      review: 'cpp/language/raii.html',
    },
    {
      prompt:
        'Does a class whose members are a `std::string` and a `std::vector<int>` need a hand-written destructor, copy constructor or copy assignment operator?',
      options: [
        'Yes, all three (rule of three)',
        'No: the ones the compiler generates copy and destroy the members correctly (rule of zero)',
        'Only the destructor',
        'Only the copy constructor',
      ],
      answer: 1,
      explanation:
        'The members already manage their own resources, so the special member functions the compiler generates do the right thing: that is the rule of zero. The rule of three applies to a class that manages a resource directly, such as a raw pointer.',
      review: 'cpp/language/rule_of_three.html',
    },
    {
      prompt: 'What does this pattern achieve?',
      code: `template<class Derived>
struct Base {
    void hello() { static_cast<Derived*>(this)->hello_impl(); }
};

struct X : Base<X> {
    void hello_impl() {}
};`,
      options: [
        'Multiple inheritance without ambiguity',
        'Calling a function of the derived class from the base without a virtual function, with the call resolved at compile time',
        'Preventing `X` from being copied',
        'Creating an abstract class',
      ],
      answer: 1,
      explanation:
        'In CRTP, the base knows the derived type through the template argument and does a `static_cast` to it. The call is resolved at compile time, without the virtual function table: it is static polymorphism.',
      review: 'cpp/language/crtp.html',
    },
    {
      prompt: 'What is the main advantage of PImpl?',
      options: [
        'The code runs faster',
        'Changing the private members does not force everything that includes the header to recompile',
        'It makes the destructor unnecessary',
        'It allows multiple inheritance',
      ],
      answer: 1,
      explanation:
        'With the private members in an implementation class, reached through a pointer, the header only declares that pointer. Changing the implementation does not change the header, and whoever includes it does not need to recompile; the price is one more allocation and one more indirection.',
      review: 'cpp/language/pimpl.html',
    },
    {
      prompt: 'What may a program add to namespace `std`?',
      options: [
        'Any function or class',
        'Nothing, ever',
        "Some specializations of library templates for the program's own types, such as `std::hash<MyType>`",
        'Only macros',
      ],
      answer: 2,
      explanation:
        'Declaring new things in `std` is undefined behavior. The main exception is specializations of some library class templates, such as `std::hash`, for program-defined types.',
      review: 'cpp/language/extending_std.html',
    },
  ],
};
