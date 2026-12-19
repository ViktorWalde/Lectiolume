import type { VolumeGuide } from '../../guide';

export const STATEMENTS: VolumeGuide = {
  key: 'comandos',
  title: 'Statements em C++',
  summary:
    'if, if constexpr, switch, os loops for, range-based for, while e do-while, break, continue, goto e return. Em português, com o original em inglês a um toque.',
  objective:
    'Controlar o fluxo do programa com escolhas, loops e saltos, inclusive o range-based for e o initializer em if e switch.',
  intro: [
    'Statements são as instruções que controlam a execução: a [escolha](cpp/language/if.html), os [loops](cpp/language/for.html) e os [saltos](cpp/language/break.html). A base é a mesma do C, e o C++ acrescentou o [range-based for loop](cpp/language/range-for.html) (C++11), que percorre um container sem índices, e o initializer em `if` e `switch` (C++17), que limita o scope de uma variável ao próprio statement.',
    'Leia a [página geral](cpp/language/statements.html), depois `if` e `switch`, e os loops na ordem. Em `if`, não pule o `if constexpr`, que descarta um ramo durante a compilação e aparece muito em templates. A página de [transactional memory](cpp/language/transactional_memory.html) descreve uma especificação técnica experimental, que só o GCC implementa (com `-fgnu-tm`): leia por curiosidade.',
  ],
  cards: {
    'cpp/language/statements.html':
      'Os tipos de statement, os blocos e os labels, com o mapa das outras páginas.',
    'cpp/language/if.html':
      '`if` e `else`, o `if` com initializer (C++17), o `if constexpr` e o `if consteval` (C++23).',
    'cpp/language/switch.html':
      '`switch`, `case` e `default`, o fallthrough e o `switch` com initializer.',
    'cpp/language/for.html': 'O `for` clássico: initializer, condição e expressão de iteração.',
    'cpp/language/range-for.html':
      'O range-based for loop (C++11): `for (auto& x : v)`, o código que ele equivale e o cuidado com temporários.',
    'cpp/language/while.html': 'O `while`, que testa a condição antes de cada volta.',
    'cpp/language/do.html': 'O `do-while`, que roda o corpo ao menos uma vez.',
    'cpp/language/continue.html': '`continue`: pula para a próxima volta do loop.',
    'cpp/language/break.html': '`break`: sai do loop ou do `switch` mais próximo.',
    'cpp/language/goto.html': '`goto` e labels, e os saltos que a linguagem proíbe.',
    'cpp/language/return.html':
      '`return`: o valor devolvido, a cópia que a copy elision evita e o `return` em função `void`.',
    'cpp/language/transactional_memory.html':
      'Transactional memory (TM TS): blocos `synchronized` e atômicos, de uma especificação técnica experimental.',
  },
  quiz: [
    {
      prompt: 'Quanto vale `v` depois do loop?',
      code: `std::vector<int> v{1, 2, 3};
for (auto x : v) x *= 2;`,
      options: ['`{2, 4, 6}`', '`{1, 2, 3}`', '`{1, 2, 3, 2, 4, 6}`', 'Não compila: `x` é `const`'],
      answer: 1,
      explanation:
        '`auto x` faz uma cópia de cada elemento, e o loop dobra a cópia. Para mudar os elementos, declare uma referência: `for (auto& x : v)`.',
      review: 'cpp/language/range-for.html',
    },
    {
      prompt: 'Quanto vale `n`?',
      code: `int n = 0;
switch (2) {
    case 1: n += 1;
    case 2: n += 2;
    case 3: n += 3;
    default: n += 10;
}`,
      options: ['2', '5', '15', '16'],
      answer: 2,
      explanation:
        'O `switch` salta para `case 2` e segue em frente, executando os `case` seguintes até um `break` ou o fim (o fallthrough): 2 + 3 + 10 = 15. Quando a queda é de propósito, o atributo `[[fallthrough]]` deixa isso claro e cala o aviso do compilador.',
      review: 'cpp/language/switch.html',
    },
    {
      prompt: 'Onde `it` pode ser usado?',
      code: `if (auto it = m.find(k); it != m.end())
    usa(it->second);
else
    avisa(k);`,
      options: [
        'Até o fim da função',
        'No `if` inteiro: na condição, no ramo verdadeiro e no `else`',
        'Só na condição',
        'Em qualquer lugar do arquivo',
      ],
      answer: 1,
      explanation:
        'A variável declarada no initializer do `if` (C++17) tem o scope do próprio `if`: vale na condição, no ramo verdadeiro e no `else`, e deixa de existir depois. É a forma de não deixar `it` solto pela função.',
      review: 'cpp/language/if.html',
    },
    {
      prompt: 'Quantas vezes o corpo de `do { ++n; } while (false);` roda?',
      options: ['0', '1', '2', 'Para sempre'],
      answer: 1,
      explanation:
        'O `do-while` testa a condição depois do corpo, então o corpo roda ao menos uma vez. Por isso `do { ... } while (0)` é o truque clássico para macros com vários statements.',
      review: 'cpp/language/do.html',
    },
    {
      prompt: 'Num loop dentro de outro, o que `break` faz no loop de dentro?',
      options: [
        'Sai dos dois loops',
        'Sai só do loop de dentro',
        'Encerra a função',
        'Recomeça o loop de dentro',
      ],
      answer: 1,
      explanation:
        '`break` sai só do loop (ou `switch`) mais próximo que o contém; o de fora continua do ponto seguinte ao loop de dentro. Para sair dos dois de uma vez, as saídas comuns são um `return` (com os loops numa função) ou uma variável de controle.',
      review: 'cpp/language/break.html',
    },
  ],
};
