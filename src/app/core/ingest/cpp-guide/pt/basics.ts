import type { VolumeGuide } from '../../guide';

export const BASICS: VolumeGuide = {
  key: 'basicos',
  title: 'Conceitos básicos de C++',
  summary:
    'Tipos, objetos, scope, lifetime, name lookup, a ODR, a função main, undefined behavior e módulos. Em português, com o original em inglês a um toque.',
  objective:
    'Entender o que são tipo, objeto, scope e lifetime, e como o compilador acha a declaração de cada nome.',
  intro: [
    'Este volume reúne os conceitos que o resto da referência usa o tempo todo: os [tipos](cpp/language/type.html) e os [objetos](cpp/language/object.html), onde um nome vale (o [scope](cpp/language/scope.html)), por quanto tempo um objeto existe (o [lifetime](cpp/language/lifetime.html)) e como o compilador acha a declaração de cada nome, o [name lookup](cpp/language/lookup.html). Boa parte do C++ que parece mágica, como `std::cout << x` achar o operador certo, se explica aqui, pela [ADL](cpp/language/adl.html).',
    'Numa primeira leitura, comece pela [função `main`](cpp/language/main_function.html) e pelos [tipos fundamentais](cpp/language/types.html), siga por scope, lifetime e a [ODR](cpp/language/definition.html), e deixe o memory model, as translation phases e a tabela ASCII para consulta. Guarde desde já a ideia de [undefined behavior](cpp/language/ub.html): um programa que o comete pode fazer qualquer coisa, inclusive parecer que funciona. Os [módulos](cpp/language/modules.html) do C++20 fecham o volume; os compiladores ainda os suportam só em parte.',
  ],
  cards: {
    'cpp/language/basic_concepts.html':
      'O vocabulário que a referência usa: entidades, nomes, declarações e o que forma um programa.',
    'cpp/comment.html': 'Comentários `/* */` e `//`, e por que os do primeiro tipo não se aninham.',
    'cpp/language/ascii.html':
      'A tabela ASCII completa, em decimal, octal e hexadecimal. Para consulta.',
    'cpp/language/punctuators.html': 'Cada punctuator da linguagem e onde ele aparece.',
    'cpp/language/identifiers.html':
      'Que identificadores são válidos, quais ficam reservados e como se formam os nomes qualificados e os de operador.',
    'cpp/language/type.html':
      'A classificação dos tipos (fundamentais e compostos), os incomplete types e o tipo dinâmico de uma expressão.',
    'cpp/language/types.html':
      'Os tipos fundamentais (`void`, `bool`, caracteres, inteiros e ponto flutuante), com o tamanho e a faixa de valores de cada um.',
    'cpp/language/object.html':
      'O que é um objeto: tamanho, alignment, subobjetos, object representation e strict aliasing.',
    'cpp/language/scope.html':
      'Onde uma declaração vale: block scope, namespace scope, class scope e os outros.',
    'cpp/language/lifetime.html':
      'Quando um objeto começa e termina de existir, inclusive os temporários, e o que é usá-lo fora do lifetime.',
    'cpp/language/definition.html':
      'Declaração e definição, e a ODR: cada entidade tem uma definição só, ou definições iguais em cada translation unit.',
    'cpp/language/lookup.html':
      'Name lookup: como o compilador acha a declaração de cada nome que aparece no código.',
    'cpp/language/qualified_lookup.html':
      'Qualified name lookup: o nome depois de `::`, numa classe, num namespace ou numa enumeração.',
    'cpp/language/unqualified_lookup.html':
      'Unqualified name lookup: os scopes que o compilador percorre, de dentro para fora, até achar o nome.',
    'cpp/language/adl.html':
      'ADL: a chamada que acha a função no namespace dos argumentos, como o `operator<<` de `std::cout`.',
    'cpp/language/as_if.html':
      'A as-if rule, que deixa o compilador otimizar à vontade, desde que o comportamento observável não mude.',
    'cpp/language/ub.html':
      'Undefined behavior, unspecified behavior e implementation-defined behavior, o que o otimizador faz com eles, e o "no diagnostic required".',
    'cpp/language/memory_model.html':
      'O memory model: bytes, posições de memória e o que conta como conflito entre threads.',
    'cpp/language/multithread.html':
      'Execução com várias threads: data races, a ordem entre as threads e a garantia de progresso.',
    'cpp/language/charset.html':
      'Os conjuntos de caracteres do código-fonte e do programa, e como o texto é codificado.',
    'cpp/language/translation_phases.html':
      'As translation phases que levam o arquivo-fonte até o programa, do mapeamento de caracteres à ligação.',
    'cpp/language/main_function.html':
      'Onde o programa começa: as formas válidas de `main`, os argumentos e o valor de retorno.',
    'cpp/language/modules.html':
      'Módulos (C++20): `export`, `import` e as module units, a alternativa aos headers.',
    'cpp/keyword.html': 'As palavras-chave, cada uma com o link da página que a explica.',
  },
  quiz: [
    {
      prompt: 'Qual destas formas de `main` todo compilador para ambiente hospedado aceita?',
      options: [
        '`void main()`',
        '`int main(int argc, char* argv[])`',
        '`auto main() -> void`',
        '`static int main()`',
      ],
      answer: 1,
      explanation:
        'A norma garante `int main()` e `int main(int argc, char* argv[])` (ou formas equivalentes). `main` tem de devolver `int` e não pode ser `static` nem `inline`. Ao contrário das outras funções, pode terminar sem `return`: vale `return 0`.',
      review: 'cpp/language/main_function.html',
    },
    {
      prompt: 'O código compila?',
      code: `namespace geo {
    struct Ponto { int x, y; };
    void mostra(Ponto) {}
}

int main() {
    geo::Ponto p{1, 2};
    mostra(p);
}`,
      options: [
        'Não: falta `geo::` antes de `mostra`',
        'Sim: a ADL procura `mostra` também em `geo`, o namespace do argumento',
        'Só com `using namespace geo;`',
        'Só se `mostra` for `inline`',
      ],
      answer: 1,
      explanation:
        'Numa chamada não qualificada, a argument-dependent lookup soma aos lugares de sempre os namespaces dos tipos dos argumentos. Como `p` é um `geo::Ponto`, `geo::mostra` é achada. É o mesmo mecanismo que faz `std::cout << x` achar o `operator<<` de `std`.',
      review: 'cpp/language/adl.html',
    },
    {
      prompt:
        'Uma função comum (não `inline`) é definida num header incluído por dois arquivos `.cpp` do mesmo programa. O que acontece?',
      options: [
        'Nada: o compilador junta as duas definições',
        'Viola a ODR: o linker costuma acusar definição duplicada',
        'Cada arquivo fica com a sua cópia, sem problema',
        'Só dá erro se as duas definições forem diferentes',
      ],
      answer: 1,
      explanation:
        'A One Definition Rule permite uma só definição de uma função não `inline` no programa inteiro. Com o header em duas translation units, há duas, e o linker reclama de "multiple definition". Marcar a função como `inline`, ou deixar no header só a declaração e a definição num `.cpp`, resolve.',
      review: 'cpp/language/definition.html',
    },
    {
      prompt: 'Qual valor `main` devolve?',
      code: `int x = 1;

int main() {
    int x = 2;
    {
        int x = 3;
    }
    return x + ::x;
}`,
      options: ['3', '4', '5', 'Não compila: `x` foi declarado três vezes'],
      answer: 0,
      explanation:
        'O `x` que vale 3 só existe dentro do bloco interno. No `return`, o `x` sem qualificação é o local, que vale 2, e `::x` é o do namespace global, que vale 1: 2 + 1 = 3.',
      review: 'cpp/language/scope.html',
    },
    {
      prompt: 'O que a norma diz de somar 1 a um `int` que vale `INT_MAX`?',
      options: [
        'Dá `INT_MIN`, pelo wraparound',
        'É undefined behavior: o compilador pode supor que nunca acontece',
        'É implementation-defined: cada compilador documenta o resultado',
        'Lança a exceção `std::overflow_error`',
      ],
      answer: 1,
      explanation:
        'Overflow de inteiro com sinal é undefined behavior, e o otimizador usa isso: pode concluir, por exemplo, que `x + 1 > x` é sempre verdadeiro. Os inteiros sem sinal, ao contrário, dão a volta (wraparound) módulo 2ⁿ.',
      review: 'cpp/language/ub.html',
    },
    {
      prompt: 'Qual destas afirmações sobre `sizeof` a norma garante?',
      options: [
        '`sizeof(int) == 4`',
        '`sizeof(char) == 1`',
        '`sizeof(long) == 8`',
        '`sizeof(bool) == sizeof(int)`',
      ],
      answer: 1,
      explanation:
        '`sizeof(char)`, `sizeof(signed char)` e `sizeof(unsigned char)` valem 1 por definição. O tamanho dos outros tipos depende da plataforma: a norma garante só mínimos e a ordem `short` ≤ `int` ≤ `long` ≤ `long long`. No Windows de 64 bits, por exemplo, `long` tem 4 bytes.',
      review: 'cpp/language/types.html',
    },
  ],
};
