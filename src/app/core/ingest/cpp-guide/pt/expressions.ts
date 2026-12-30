import type { VolumeGuide } from '../../guide';

export const EXPRESSIONS: VolumeGuide = {
  key: 'expressoes',
  title: 'Expressões e operadores em C++',
  summary:
    'Value categories, ordem de avaliação, constant expressions, todos os operadores, new e delete, e a three-way comparison. Em português, com o original em inglês a um toque.',
  objective:
    'Saber o que cada operador faz, em que ordem as partes de uma expressão são avaliadas e o que é um lvalue, um prvalue e um xvalue.',
  intro: [
    'Este volume trata do que se calcula: as [expressões](cpp/language/expressions.html) e os operadores. Duas páginas valem para todas as outras: as [value categories](cpp/language/value_category.html), que dizem se uma expressão é um lvalue, um prvalue ou um xvalue (e, por isso, se dá para mover dela), e a [ordem de avaliação](cpp/language/eval_order.html), que diz o que é avaliado antes do quê e onde mora o undefined behavior.',
    'Depois vêm os operadores, grupo a grupo: [aritméticos](cpp/language/operator_arithmetic.html), [lógicos](cpp/language/operator_logical.html), de [comparação](cpp/language/operator_comparison.html) (com a `<=>` do C++20) e de [acesso a membro](cpp/language/operator_member_access.html). Os de memória, [`new`](cpp/language/new.html) e [`delete`](cpp/language/delete.html), e as [constant expressions](cpp/language/constant_expression.html) pedem leitura com calma. A [tabela de precedência](cpp/language/operator_precedence.html) é para consulta. As conversões e os literais ficam no volume seguinte.',
  ],
  cards: {
    'cpp/language/expressions.html':
      'O que é uma expressão, os tipos de operador e as expressões primárias, com o mapa das outras páginas.',
    'cpp/language/value_category.html':
      'Value categories: lvalue, prvalue e xvalue, o que decide se dá para tomar o endereço de uma expressão ou mover dela.',
    'cpp/language/eval_order.html':
      'Em que ordem as partes de uma expressão são avaliadas: sequenced before, unsequenced e as regras que o C++17 fixou.',
    'cpp/language/constant_expression.html':
      'O que pode ser calculado durante a compilação, e onde a linguagem exige uma constant expression.',
    'cpp/language/operator_assignment.html':
      'Atribuição simples e composta (`+=`, `<<=`…), com o valor e o tipo do resultado.',
    'cpp/language/operator_arithmetic.html':
      'Os operadores aritméticos e de bits: overflow, divisão inteira, resto e deslocamentos.',
    'cpp/language/operator_incdec.html':
      '`++` e `--`, prefixos e sufixos, e a diferença de valor entre as duas formas.',
    'cpp/language/operator_logical.html': '`&&`, `||` e `!`, com a avaliação em curto-circuito.',
    'cpp/language/operator_comparison.html':
      'Igualdade, `<`, `>` e a three-way comparison `<=>` (C++20), com o tipo do resultado.',
    'cpp/language/operator_member_access.html':
      '`[]`, `*`, `&`, `->`, `.`, `->*` e `.*`: subscrito, indireção, endereço e acesso a membro.',
    'cpp/language/operator_other.html':
      'Chamada de função, o operador vírgula e o operador condicional `?:`.',
    'cpp/language/sizeof.html':
      '`sizeof`: o tamanho em bytes de um tipo ou de uma expressão, calculado na compilação.',
    'cpp/language/alignof.html': '`alignof` (C++11): o alignment que um tipo exige.',
    'cpp/language/new.html':
      'A expressão `new`: aloca e constrói, com placement new e o que acontece quando falta memória.',
    'cpp/language/delete.html':
      'A expressão `delete`: destrói e libera, e por que `delete[]` tem de casar com `new[]`.',
    'cpp/language/typeid.html':
      '`typeid`: o tipo de uma expressão em tempo de execução, num `std::type_info`.',
    'cpp/language/operator_alternative.html':
      'Grafias alternativas de operadores, como `and`, `or` e `not`, para teclados sem alguns símbolos.',
    'cpp/language/default_comparisons.html':
      'Comparações com `= default` (C++20): o compilador escreve `==` e `<=>` membro a membro.',
    'cpp/language/operator_precedence.html':
      'A tabela de precedência e associatividade de todos os operadores. Para consulta.',
  },
  quiz: [
    {
      prompt: 'O que acontece?',
      code: `int n = 0;
bool b = (n != 0) && (10 / n > 1);`,
      options: [
        'Divisão por zero: undefined behavior',
        '`b` fica `false`, e `10 / n` nem é avaliado',
        '`b` fica `true`',
        'Não compila: `&&` exige dois `bool` já calculados',
      ],
      answer: 1,
      explanation:
        'O `&&` embutido avalia o operando da esquerda primeiro e só avalia o da direita se o da esquerda for verdadeiro (curto-circuito). Como `n != 0` é falso, a divisão não acontece. Um `operator&&` sobrecarregado perde o curto-circuito.',
      review: 'cpp/language/operator_logical.html',
    },
    {
      prompt:
        'Em `std::cout << f() << g();`, a partir do C++17, em que ordem `f` e `g` são chamadas?',
      options: [
        'Em qualquer ordem: é unspecified',
        'Primeiro `f`, depois `g`',
        'Primeiro `g`, depois `f`',
        'Ao mesmo tempo, em threads diferentes',
      ],
      answer: 1,
      explanation:
        'Desde o C++17, nos operadores de deslocamento `<<` e `>>`, o operando da esquerda é sequenced before o da direita, então `f` é chamada antes de `g`. Já em `f() + g()` a ordem continua unspecified.',
      review: 'cpp/language/eval_order.html',
    },
    {
      prompt: 'Com estas declarações, qual destas expressões é um lvalue?',
      code: `int x = 1;
int f();`,
      options: ['`x + 1`', '`f()`', '`x`', '`42`'],
      answer: 2,
      explanation:
        'O nome de uma variável é um lvalue: designa um objeto que tem endereço (`&x` vale). `x + 1`, `42` e a chamada de uma função que devolve `int` por valor são prvalues.',
      review: 'cpp/language/value_category.html',
    },
    {
      prompt: 'Como liberar a memória de `int* v = new int[10];`?',
      options: [
        '`delete v;`',
        '`delete[] v;`',
        '`free(v);`',
        'Não precisa: a memória volta sozinha no fim do scope',
      ],
      answer: 1,
      explanation:
        'O que foi alocado com `new[]` se libera com `delete[]`; misturar as formas (`delete` com `new[]`, ou `free` com `new`) é undefined behavior. No código de hoje, `std::vector` ou `std::unique_ptr<int[]>` fazem isso sozinhos.',
      review: 'cpp/language/delete.html',
    },
    {
      prompt: 'Com esta declaração, o que `P{1, 2} != P{1, 3}` faz?',
      code: `struct P {
    int x, y;
    bool operator==(const P&) const = default;
};`,
      options: [
        'Não compila: falta declarar `operator!=`',
        'Vale `true`: o compilador reescreve `a != b` como `!(a == b)`',
        'Vale `false`: compara só o primeiro membro',
        'Compara os endereços dos dois objetos',
      ],
      answer: 1,
      explanation:
        'Desde o C++20, `a != b` pode usar o `operator==` reescrito como `!(a == b)`, e o `==` com `= default` compara os membros na ordem da declaração. Como `y` difere, o resultado é `true`.',
      review: 'cpp/language/default_comparisons.html',
    },
  ],
};
