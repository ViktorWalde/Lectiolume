import type { VolumeGuide } from '../../guide';

export const DECLARATIONS: VolumeGuide = {
  key: 'declaracoes',
  title: 'Declarações em C++',
  summary:
    'Ponteiros e referências, arrays, enums, namespaces, const, storage duration e linkage, constexpr, auto, decltype, aliases e os atributos. Em português, com o original em inglês a um toque.',
  objective:
    'Ler e escrever declarações: ponteiros, referências, qualifiers, namespaces, enums e os specifiers do C++ moderno.',
  intro: [
    'Declarar é apresentar um nome ao compilador e dizer o que ele é. Este é o maior volume da série porque quase tudo na linguagem passa por uma declaração: [ponteiros](cpp/language/pointer.html) e [referências](cpp/language/reference.html), [arrays](cpp/language/array.html), [enumerações](cpp/language/enum.html), [namespaces](cpp/language/namespace.html), os qualifiers [`const` e `volatile`](cpp/language/cv.html), a [storage duration](cpp/language/storage_duration.html) e o linkage de cada nome.',
    'Comece pela [página geral](cpp/language/declarations.html) e siga a ordem até as enumerações: é o núcleo. Depois vêm os specifiers do C++ moderno: [`constexpr`](cpp/language/constexpr.html), [`auto`](cpp/language/auto.html), [`decltype`](cpp/language/decltype.html) e os [type aliases](cpp/language/type_alias.html) com `using`. Os [atributos](cpp/language/attributes.html) fecham o volume, cada um numa página curta: leia a geral e consulte os outros quando aparecerem no código.',
  ],
  cards: {
    'cpp/language/declarations.html':
      'O que é uma declaração, os specifiers e os declarators, com o mapa das outras páginas.',
    'cpp/language/conflicting_declarations.html':
      'Quando duas declarações do mesmo nome se chocam, e quando podem conviver.',
    'cpp/language/storage_duration.html':
      'Storage-class specifiers e storage duration (automatic, static, thread e dynamic), e o linkage dos nomes.',
    'cpp/language/tu_local.html':
      'Translation-unit-local entities (C++20): o que um módulo não pode expor a outras translation units.',
    'cpp/language/language_linkage.html':
      '`extern "C"`: funções com a convenção do C, para chamar C a partir do C++ e o contrário.',
    'cpp/language/namespace.html':
      'Namespaces: declarar e reabrir, os inline namespaces, os anônimos e a using-directive.',
    'cpp/language/namespace_alias.html':
      'Namespace alias: um nome curto para um namespace longo, como `namespace fs = std::filesystem;`.',
    'cpp/language/reference.html':
      'Referências: lvalue references, rvalue references, forwarding references e o reference collapsing.',
    'cpp/language/pointer.html':
      'Ponteiros: para objeto, para função e para membro, o ponteiro nulo e o `const` em cada nível.',
    'cpp/language/array.html':
      'Arrays: declaração, tamanho, a conversão para ponteiro e os arrays de arrays.',
    'cpp/language/structured_binding.html':
      'Structured bindings (C++17): `auto [a, b] = par;` com arrays, tuplas e structs.',
    'cpp/language/enum.html':
      'Enumerações: as sem scope, herdadas do C, e as `enum class` (C++11), com o tipo subjacente.',
    'cpp/language/inline.html':
      '`inline`: funções e variáveis que podem ser definidas em vários arquivos, e o que isso tem a ver com a ODR.',
    'cpp/language/asm.html':
      'A declaração `asm`, que embute assembly; o efeito depende do compilador.',
    'cpp/language/cv.html':
      '`const` e `volatile`: os cv-qualifiers, onde ficam na declaração e o que garantem.',
    'cpp/language/constexpr.html':
      '`constexpr` (C++11): variáveis e funções que podem ser calculadas na compilação.',
    'cpp/language/consteval.html':
      '`consteval` (C++20): immediate functions, que só podem ser chamadas na compilação.',
    'cpp/language/constinit.html':
      '`constinit` (C++20): garante que uma variável static é inicializada na compilação.',
    'cpp/language/decltype.html':
      '`decltype` (C++11): o tipo declarado de uma entidade, ou o tipo e a value category de uma expressão.',
    'cpp/language/auto.html':
      'Placeholder type specifiers: `auto` e `decltype(auto)`, com o tipo deduzido do initializer.',
    'cpp/language/typedef.html': '`typedef`: um novo nome para um tipo, à moda do C.',
    'cpp/language/type_alias.html':
      '`using` como type alias e alias template (C++11), a forma moderna do `typedef`.',
    'cpp/language/elaborated_type_specifier.html':
      'Elaborated type specifier: `class X`, `struct X` ou `enum E` para nomear um tipo escondido por outro nome.',
    'cpp/language/attributes.html':
      'A sintaxe dos atributos, `[[...]]`, e a lista dos atributos padrão.',
    'cpp/language/attributes/noreturn.html':
      '`[[noreturn]]`: a função nunca volta para quem chamou (como `std::exit`).',
    'cpp/language/attributes/carries_dependency.html':
      '`[[carries_dependency]]`: dependências de ordem de memória entre funções; quase nenhum compilador o aproveita.',
    'cpp/language/attributes/deprecated.html':
      '`[[deprecated]]`: marca o que não se deve mais usar, com aviso na compilação.',
    'cpp/language/attributes/fallthrough.html':
      '`[[fallthrough]]`: a queda de um `case` para o seguinte é de propósito.',
    'cpp/language/attributes/nodiscard.html':
      '`[[nodiscard]]`: avisa quando o valor devolvido é ignorado.',
    'cpp/language/attributes/maybe_unused.html':
      '`[[maybe_unused]]`: cala o aviso de entidade não usada.',
    'cpp/language/attributes/likely.html':
      '`[[likely]]` e `[[unlikely]]` (C++20): dicas de qual caminho é o mais provável.',
    'cpp/language/attributes/no_unique_address.html':
      '`[[no_unique_address]]` (C++20): um membro vazio que não ocupa espaço.',
    'cpp/language/attributes/assume.html':
      '`[[assume]]` (C++23): uma condição que o otimizador pode supor verdadeira.',
    'cpp/language/attributes/indeterminate.html':
      '`[[indeterminate]]` (C++26): uma variável que fica sem valor inicial de propósito.',
    'cpp/language/attributes/optimize_for_synchronized.html':
      '`[[optimize_for_synchronized]]` (TM TS): dica para funções chamadas dentro de blocos `synchronized`.',
    'cpp/language/alignas.html':
      '`alignas` (C++11): exige um alignment maior para uma variável ou um tipo.',
    'cpp/language/static_assert.html':
      '`static_assert` (C++11): uma condição conferida na compilação, com mensagem de erro.',
  },
  quiz: [
    {
      prompt: 'O que acontece na última linha?',
      code: `int a = 1, b = 2;
int& r = a;
r = b;`,
      options: [
        '`r` passa a se referir a `b`',
        '`a` recebe 2; `r` continua se referindo a `a`',
        '`b` recebe 1',
        'Não compila: uma referência não aceita atribuição',
      ],
      answer: 1,
      explanation:
        'Uma referência é outro nome para o objeto com que foi inicializada e não pode ser trocada de objeto. `r = b` atribui o valor de `b` a `a`, através de `r`.',
      review: 'cpp/language/reference.html',
    },
    {
      prompt: 'Em `const int* p;` e `int* const q = &x;`, o que pode mudar?',
      options: [
        'Nada, nos dois',
        '`p` pode apontar para outro lugar, mas não alterar o valor apontado; `q` não pode apontar para outro lugar, mas altera o valor',
        'O contrário: `p` é fixo, e `q` é que não altera o valor',
        'Os dois são a mesma coisa',
      ],
      answer: 1,
      explanation:
        'O `const` vale para o que está à esquerda dele (ou à direita, se ele vier primeiro). Em `const int* p`, o `int` apontado é `const`: `p` muda, `*p` não. Em `int* const q`, o ponteiro é que é `const`: `q` não muda, `*q` sim.',
      review: 'cpp/language/pointer.html',
    },
    {
      prompt: 'O código compila?',
      code: `enum class Cor { vermelho, verde };
int n = Cor::verde;`,
      options: [
        'Sim, e `n` vale 1',
        'Não: uma `enum class` não converte sozinha para `int`',
        'Sim, e `n` vale 0',
        'Não: falta o tipo subjacente',
      ],
      answer: 1,
      explanation:
        'Os enumeradores de uma scoped enumeration (`enum class`) não convertem implicitamente para inteiro; é preciso `static_cast<int>(Cor::verde)`, que dá 1. As enums sem scope, herdadas do C, convertem.',
      review: 'cpp/language/enum.html',
    },
    {
      prompt: 'Qual a diferença entre uma função `constexpr` e uma `consteval`?',
      options: [
        'Nenhuma: são sinônimos',
        'A `constexpr` pode rodar na compilação ou em tempo de execução; a `consteval`, só na compilação',
        'A `consteval` roda em tempo de execução; a `constexpr`, não',
        'A `constexpr` só aceita parâmetros inteiros',
      ],
      answer: 1,
      explanation:
        'Uma função `constexpr` é calculada na compilação quando o contexto exige uma constant expression e os argumentos permitem; senão, roda como uma função comum. Uma `consteval` (C++20) é uma immediate function: toda chamada tem de produzir uma constant expression.',
      review: 'cpp/language/consteval.html',
    },
    {
      prompt: 'O código compila?',
      code: `const int c = 10;
auto a = c;
a = 20;`,
      options: [
        'Não: `a` é `const int`',
        'Sim: `auto` descarta o `const` de cima, e `a` é um `int`',
        'Não: `auto` exige um literal',
        'Sim, mas `c` também passa a valer 20',
      ],
      answer: 1,
      explanation:
        'A dedução de `auto` segue a da template argument deduction: numa variável comum (sem `&`), as referências e o `const` de cima são descartados, e `a` é uma cópia `int`. Com `auto&`, o `const` ficaria: `const int&`.',
      review: 'cpp/language/auto.html',
    },
    {
      prompt: 'O que são `n` e `s`?',
      code: `std::pair<int, std::string> p{1, "um"};
auto [n, s] = p;`,
      options: [
        'Nomes para os membros de uma cópia de `p`: mudar `n` não muda `p.first`',
        'Referências para `p.first` e `p.second`: mudar `n` muda `p`',
        'Um array de dois elementos',
        'Não compila: `std::pair` não é uma struct',
      ],
      answer: 0,
      explanation:
        'Com `auto` (sem `&`), o structured binding cria um objeto escondido, copiado de `p`, e `n` e `s` são nomes para os membros dele. Com `auto& [n, s] = p;`, os nomes se referem aos membros do próprio `p`.',
      review: 'cpp/language/structured_binding.html',
    },
  ],
};
