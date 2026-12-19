import type { ExampleRule } from './examples';

const ERROR = 'mostra um erro de compilação de propósito';
const SNIPPET = 'trecho de programa (faltam um #include ou declarações), que não compila sozinho';
const NO_LINK = 'declara funções sem definir: compila, mas não liga';
const MODULES = 'módulos: vários arquivos num bloco só, que o botão não compila juntos';

/**
 * Exemplos sem o botão Executar, por motivo: a página (em cpp/language/) e um trecho que só o
 * código daquele exemplo tem. Conferidos compilando os 253 exemplos com o GCC 16.2 em C++20,
 * C++23 e C++26 e, os que falharam, com o Clang 23.1: nenhum destes compila em nenhum dos dois.
 */
const WITHOUT_BUTTON: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  [ERROR]: [
    ['qualified_lookup.html', 'struct std {};'],
    ['qualified_lookup.html', 'A::n = 42; // OK'],
    ['adl.html', 'std::cout << endl; // Error'],
    ['operator_comparison.html', 'void f(char* p)'],
    ['implicit_conversion.html', 'T2 pcc = ppc; // Error'],
    ['user_literal.html', 'L"A" "B" "C"_x;'],
    ['elaborated_type_specifier.html', 'T t; // error: the local variable T is found'],
    ['elaborated_type_specifier.html', 'friend class T; // error'],
    ['static_assert.html', 'static_assert(03301 == 1729);'],
    ['member_functions.html', 'ca[1] = 2; // Error'],
    ['virtual.html', 'void f(int); // D::f hides B::f'],
    ['friend.html', 'friend int f(); // Error'],
    ['dependent_name.html', '// Bad idea: operator in global namespace'],
    ['dependent_name.html', 'typename std::vector<T>::const_iterator it = v.begin();'],
    ['sfinae.html', 'void g(X<T::N>*) {}'],
    ['except_spec.html', 'T f() throw(std::array<char, sizeof(T)>);'],
  ],
  [SNIPPET]: [
    ['user_literal.html', 'long double operator ""_w(long double);'],
    ['language_linkage.html', 'int fd = open("test.txt", 0);'],
    ['reference.html', 'return g(std::forward<T>(x));'],
    ['pointer.html', 'int f(int n)'],
    ['pointer.html', 'struct C { int m; };'],
    ['pointer.html', 'struct Base { int m; };'],
    ['pointer.html', 'struct Derived : Base { int m; };'],
    ['pointer.html', '// const pointer to non-const member'],
    ['pointer.html', 'void (C::* p)(int) = &C::f;'],
    ['pointer.html', 'void (Base::* bp)(int) = &Base::f;'],
    ['pointer.html', 'void (Derived::* dp)(int) = &Derived::f;'],
    ['list_initialization.html', 'struct X {}; // aggregate'],
    ['functions.html', 'isodd(arg)'],
    ['statements.html', 'std::cout << "n = " << n'],
    ['statements.html', '{ // start of outer block'],
    ['using_declaration.html', 'using Ts::operator()...;'],
    ['move_assignment.html', 'V& operator=(V&& other)'],
    ['template_argument_deduction.html', 'X() { throw std::runtime_error(""); }'],
    ['partial_specialization.html', 'template<int I, int J, class T> struct X {};'],
    ['throw.html', 'throw std::overflow_error("too big")'],
  ],
  [NO_LINK]: [
    ['qualified_lookup.html', 'struct C { typedef int I; };'],
    ['qualified_lookup.html', 'struct B { virtual void foo(); };'],
    ['member_functions.html', 'n = 1; // transformed to S::n = 1;'],
    ['virtual.html', 'virtual void do_f(); // private member'],
    ['virtual.html', '// A::f is virtual'],
    ['virtual.html', 'virtual B* vf4();'],
    ['function_template.html', 'int operator*(T&, R&); // #2'],
    ['member_template.html', 'void f(int); // non-template member'],
    ['template_argument_deduction.html', 'int g(const T&&);'],
    ['template_argument_deduction.html', 'struct Z { typedef typename T::x xx; };'],
    ['partial_specialization.html', 'void A<T, I>::f() {}'],
  ],
  [MODULES]: [
    ['modules.html', 'import helloworld; // import declaration'],
    ['modules.html', 'export char const* hello() { return "hello"; }'],
    ['modules.html', 'export import <string_view>;'],
    ['modules.html', '/////// A.cpp (primary module interface unit of'],
    ['modules.html', "std::cout << Hello() << ' ' << World()"],
    ['tu_local.html', 'auto evil = lolwut();'],
  ],
  'precisa de outros arquivos (a.h, b.h)': [['initialization.html', '#include "a.h"']],
  'Transactional Memory TS: o GCC só aceita com -fgnu-tm e a libitm, e o Clang não tem': [
    ['transactional_memory.html', 'synchronized { // begin synchronized block'],
  ],
};

/**
 * Exemplos da linguagem C++ que não rodam como estão no GCC 16 com `-std=c++23` (a norma do
 * botão, em core/reader/compiler-explorer.ts). Dos 253 programas com `main`, 197 compilam
 * assim; 55 ficam sem o botão, um roda com `-std=c++14` e um troca de compilador, porque a
 * página pede o Clang para ver a saída mostrada.
 */
export const CPP_EXAMPLES: readonly ExampleRule[] = [
  ...Object.entries(WITHOUT_BUTTON).flatMap(([why, list]) =>
    list.map(([page, code]): ExampleRule => ({
      page: `cpp/language/${page}`,
      code,
      why,
      runnable: false,
    })),
  ),
  {
    page: 'cpp/language/except_spec.html',
    code: 'void f() throw(X, Y)',
    why: 'dynamic exception specifications: saíram no C++17; o GCC 16 compila com -std=c++14',
    runWith: { options: '-std=c++14' },
  },
  {
    page: 'cpp/language/ub.html',
    code: 'int* q = (int*)std::realloc(p, sizeof(int));',
    why: 'a página manda escolher o Clang: o GCC 16 imprime 22, o Clang imprime a saída mostrada (12)',
    runWith: { compiler: 'clang' },
    note: {
      en: 'The Run button compiles this example with Clang, as the text above suggests. GCC prints `22`: with undefined behavior, each compiler does something different.',
      'pt-BR':
        'O botão Executar compila este exemplo com o Clang, como o texto acima sugere. O GCC imprime `22`: com undefined behavior, cada compilador faz uma coisa.',
    },
  },
];
