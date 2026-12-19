import type { VolumeGuide } from '../../guide';

export const EXPRESSIONS: VolumeGuide = {
  key: 'expressoes',
  title: 'C++ expressions and operators',
  summary:
    'Value categories, order of evaluation, constant expressions, every operator, new and delete, and three-way comparison.',
  objective:
    'Know what each operator does, in what order the parts of an expression are evaluated, and what an lvalue, a prvalue and an xvalue are.',
  intro: [
    'This volume is about what gets computed: [expressions](cpp/language/expressions.html) and operators. Two pages apply to all the others: [value categories](cpp/language/value_category.html), which say whether an expression is an lvalue, a prvalue or an xvalue (and so whether you can move from it), and the [order of evaluation](cpp/language/eval_order.html), which says what is evaluated before what and where undefined behavior lives.',
    'Then come the operators, group by group: [arithmetic](cpp/language/operator_arithmetic.html), [logical](cpp/language/operator_logical.html), [comparison](cpp/language/operator_comparison.html) (with the C++20 `<=>`) and [member access](cpp/language/operator_member_access.html). The memory operators, [`new`](cpp/language/new.html) and [`delete`](cpp/language/delete.html), and [constant expressions](cpp/language/constant_expression.html) deserve a careful read. The [precedence table](cpp/language/operator_precedence.html) is for reference. Conversions and literals are in the next volume.',
  ],
  cards: {
    'cpp/language/expressions.html':
      'What an expression is, the kinds of operator and the primary expressions, with a map of the other pages.',
    'cpp/language/value_category.html':
      'Value categories: lvalue, prvalue and xvalue, which decide whether you can take the address of an expression or move from it.',
    'cpp/language/eval_order.html':
      'In what order the parts of an expression are evaluated: sequenced before, unsequenced and the rules C++17 fixed.',
    'cpp/language/constant_expression.html':
      'What can be computed at compile time, and where the language requires a constant expression.',
    'cpp/language/operator_assignment.html':
      'Simple and compound assignment (`+=`, `<<=`…), with the value and type of the result.',
    'cpp/language/operator_arithmetic.html':
      'The arithmetic and bitwise operators: overflow, integer division, remainder and shifts.',
    'cpp/language/operator_incdec.html':
      '`++` and `--`, prefix and postfix, and the difference in value between the two forms.',
    'cpp/language/operator_logical.html': '`&&`, `||` and `!`, with short-circuit evaluation.',
    'cpp/language/operator_comparison.html':
      'Equality, `<`, `>` and the three-way comparison `<=>` (C++20), with the type of the result.',
    'cpp/language/operator_member_access.html':
      '`[]`, `*`, `&`, `->`, `.`, `->*` and `.*`: subscript, indirection, address-of and member access.',
    'cpp/language/operator_other.html':
      'Function call, the comma operator and the conditional operator `?:`.',
    'cpp/language/sizeof.html':
      '`sizeof`: the size in bytes of a type or an expression, computed at compile time.',
    'cpp/language/alignof.html': '`alignof` (C++11): the alignment a type requires.',
    'cpp/language/new.html':
      'The `new` expression: allocation and construction, placement new and what happens when memory runs out.',
    'cpp/language/delete.html':
      'The `delete` expression: destruction and deallocation, and why `delete[]` must match `new[]`.',
    'cpp/language/typeid.html':
      '`typeid`: the type of an expression at run time, in a `std::type_info`.',
    'cpp/language/operator_alternative.html':
      'Alternative spellings of operators, such as `and`, `or` and `not`, for keyboards that lack some symbols.',
    'cpp/language/default_comparisons.html':
      'Comparisons with `= default` (C++20): the compiler writes `==` and `<=>` member by member.',
    'cpp/language/operator_precedence.html':
      'The precedence and associativity table of every operator. For reference.',
  },
  quiz: [
    {
      prompt: 'What happens?',
      code: `int n = 0;
bool b = (n != 0) && (10 / n > 1);`,
      options: [
        'Division by zero: undefined behavior',
        '`b` is `false`, and `10 / n` is not even evaluated',
        '`b` is `true`',
        'It does not compile: `&&` needs two `bool` values already computed',
      ],
      answer: 1,
      explanation:
        'The built-in `&&` evaluates the left operand first and only evaluates the right one if the left is true (short-circuit). Since `n != 0` is false, the division does not happen. An overloaded `operator&&` loses the short-circuit.',
      review: 'cpp/language/operator_logical.html',
    },
    {
      prompt: 'In `std::cout << f() << g();`, since C++17, in what order are `f` and `g` called?',
      options: [
        'In any order: it is unspecified',
        'First `f`, then `g`',
        'First `g`, then `f`',
        'At the same time, on different threads',
      ],
      answer: 1,
      explanation:
        'Since C++17, in the shift operators `<<` and `>>` the left operand is sequenced before the right one, so `f` is called before `g`. In `f() + g()`, though, the order is still unspecified.',
      review: 'cpp/language/eval_order.html',
    },
    {
      prompt: 'Given these declarations, which of these expressions is an lvalue?',
      code: `int x = 1;
int f();`,
      options: ['`x + 1`', '`f()`', '`x`', '`42`'],
      answer: 2,
      explanation:
        'The name of a variable is an lvalue: it designates an object that has an address (`&x` is valid). `x + 1`, `42` and a call to a function that returns `int` by value are prvalues.',
      review: 'cpp/language/value_category.html',
    },
    {
      prompt: 'How do you free the memory of `int* v = new int[10];`?',
      options: [
        '`delete v;`',
        '`delete[] v;`',
        '`free(v);`',
        'You do not need to: the memory comes back by itself at the end of the scope',
      ],
      answer: 1,
      explanation:
        'What was allocated with `new[]` is freed with `delete[]`; mixing the forms (`delete` with `new[]`, or `free` with `new`) is undefined behavior. In modern code, `std::vector` or `std::unique_ptr<int[]>` do this by themselves.',
      review: 'cpp/language/delete.html',
    },
    {
      prompt: 'With this declaration, what does `P{1, 2} != P{1, 3}` do?',
      code: `struct P {
    int x, y;
    bool operator==(const P&) const = default;
};`,
      options: [
        'It does not compile: `operator!=` is not declared',
        'It is `true`: the compiler rewrites `a != b` as `!(a == b)`',
        'It is `false`: it compares only the first member',
        'It compares the addresses of the two objects',
      ],
      answer: 1,
      explanation:
        'Since C++20, `a != b` can use `operator==` rewritten as `!(a == b)`, and a defaulted `==` compares the members in declaration order. Since `y` differs, the result is `true`.',
      review: 'cpp/language/default_comparisons.html',
    },
  ],
};
