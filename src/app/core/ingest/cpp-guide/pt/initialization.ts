import type { VolumeGuide } from '../../guide';

export const INITIALIZATION: VolumeGuide = {
  key: 'inicializacao',
  title: 'Inicialização em C++',
  summary:
    'As formas de inicializar (com =, parênteses e chaves), default, value, copy, direct e list-initialization, aggregates, referências e copy elision. Em português, com o original em inglês a um toque.',
  objective:
    'Saber que tipo de inicialização cada forma escrita faz e quanto vale um objeto sem valor explícito.',
  intro: [
    'Em C++, dar o valor inicial a um objeto tem mais de uma forma, e cada uma segue regras diferentes: `T x;`, `T x = v;`, `T x(v);`, `T x{v};` e `T x = {v};` não são sinônimos. A [página geral](cpp/language/initialization.html) liga cada forma escrita ao tipo de inicialização que ela faz, e as outras páginas detalham cada tipo.',
    'Leia na ordem: [default-initialization](cpp/language/default_initialization.html) e [value-initialization](cpp/language/value_initialization.html) respondem quanto vale um objeto sem valor explícito; [copy-initialization](cpp/language/copy_initialization.html) e [direct-initialization](cpp/language/direct_initialization.html) explicam a diferença entre `=` e parênteses; a [list-initialization](cpp/language/list_initialization.html), com chaves, é a forma que o C++ moderno recomenda e tem regras próprias. A [copy elision](cpp/language/copy_elision.html) fecha o volume e explica por que devolver um objeto por valor costuma não custar uma cópia.',
  ],
  cards: {
    'cpp/language/initialization.html':
      'O panorama: as formas de escrever um initializer, o tipo de inicialização de cada uma e a inicialização das variáveis static.',
    'cpp/language/default_initialization.html':
      'Default-initialization: `T x;`, sem initializer, e por que um `int` local fica com valor indeterminado.',
    'cpp/language/value_initialization.html':
      'Value-initialization: `T()` e `T{}`, que zeram os tipos simples e chamam o default constructor das classes.',
    'cpp/language/copy_initialization.html':
      'Copy-initialization: `T x = valor;`, que não considera os construtores `explicit`.',
    'cpp/language/direct_initialization.html':
      'Direct-initialization: `T x(valor);`, que considera todos os construtores.',
    'cpp/language/aggregate_initialization.html':
      'Aggregate initialization: arrays e structs simples entre chaves, com os designated initializers do C++20.',
    'cpp/language/list_initialization.html':
      'List-initialization (C++11): a inicialização com chaves, que proíbe narrowing e prefere `std::initializer_list`.',
    'cpp/language/reference_initialization.html':
      'Como uma referência se liga a um objeto, e quando um temporário tem o lifetime estendido.',
    'cpp/language/zero_initialization.html':
      'Zero-initialization: o que zera as variáveis static antes de qualquer outra inicialização.',
    'cpp/language/constant_initialization.html':
      'Constant initialization: variáveis static com valor calculado na compilação, sem custo na partida.',
    'cpp/language/copy_elision.html':
      'Copy elision: quando o objeto é construído direto no destino, sem cópia nem move, e quando isso é obrigatório (C++17).',
  },
  quiz: [
    {
      prompt: 'Qual destas linhas não compila?',
      options: ['`int a = 3.7;`', '`int b(3.7);`', '`int c{3.7};`', '`double d{3};`'],
      answer: 2,
      explanation:
        'A list-initialization proíbe narrowing conversions: de `double` para `int` se perde a parte fracionária, então `int c{3.7}` é um erro. As formas com `=` e com parênteses aceitam e truncam para 3. `double d{3}` não perde nada e compila.',
      review: 'cpp/language/list_initialization.html',
    },
    {
      prompt: 'Quantos elementos tem `std::vector<int> v{10, 2};`? E `std::vector<int> w(10, 2);`?',
      options: ['2 e 10', '10 e 2', '10 nos dois', '2 nos dois'],
      answer: 0,
      explanation:
        'Com chaves, um construtor que recebe `std::initializer_list` tem preferência: `v` tem os elementos 10 e 2. Com parênteses, vale o construtor (quantidade, valor): `w` tem dez elementos iguais a 2.',
      review: 'cpp/language/list_initialization.html',
    },
    {
      prompt: 'Quanto vale `x` em `int x{};`, declarado dentro de uma função?',
      options: ['Indeterminado', '0', '1', 'Não compila: faltam valores entre as chaves'],
      answer: 1,
      explanation:
        'Chaves vazias fazem value-initialization, que num `int` é zero-initialization: `x` vale 0. Sem initializer (`int x;`), seria default-initialization, e um `int` local ficaria com valor indeterminado.',
      review: 'cpp/language/value_initialization.html',
    },
    {
      prompt: 'Qual das duas últimas declarações compila?',
      code: `struct Metros { explicit Metros(double v); };
Metros a(2.5);
Metros b = 2.5;`,
      options: ['As duas', 'Só `a`', 'Só `b`', 'Nenhuma'],
      answer: 1,
      explanation:
        'A copy-initialization (com `=`) só considera os construtores que não são `explicit`; a direct-initialization (com parênteses) considera todos. Por isso `explicit` evita conversões que o programador não pediu.',
      review: 'cpp/language/copy_initialization.html',
    },
    {
      prompt: 'O código compila em C++17?',
      code: `struct S {
    S();
    S(const S&) = delete;
    S(S&&) = delete;
};

S f() { return S(); }
S s = f();`,
      options: [
        'Não: `S` não pode ser copiado nem movido',
        'Sim: desde o C++17, um prvalue inicializa o destino diretamente, sem cópia nem move',
        'Só com otimização ligada',
        'Só se `f` for `inline`',
      ],
      answer: 1,
      explanation:
        'Desde o C++17, um prvalue do mesmo tipo inicializa o objeto de destino diretamente (a copy elision é obrigatória nesse caso), então nem o copy constructor nem o move constructor precisam existir. Com uma variável local nomeada (`S x; return x;`), a elision é opcional, e o move constructor teria de existir.',
      review: 'cpp/language/copy_elision.html',
    },
  ],
};
