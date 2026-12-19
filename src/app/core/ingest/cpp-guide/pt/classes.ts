import type { VolumeGuide } from '../../guide';

export const CLASSES: VolumeGuide = {
  key: 'classes',
  title: 'Classes em C++',
  summary:
    'Membros, herança, funções virtuais, controle de acesso, construtores, destrutores e as operações de cópia e de move. Em português, com o original em inglês a um toque.',
  objective:
    'Declarar classes com membros e herança, usar funções virtuais e saber quando e como os objetos são construídos, copiados, movidos e destruídos.',
  intro: [
    'Classes são o centro do C++: juntam dados e funções num tipo, controlam quem acessa o quê e definem como os objetos nascem, são copiados, movidos e destruídos. Este volume segue essa ordem: a [declaração](cpp/language/class.html), os [data members](cpp/language/data_members.html) e as [member functions](cpp/language/member_functions.html), a [herança](cpp/language/derived_class.html) com as [funções virtuais](cpp/language/virtual.html), o [controle de acesso](cpp/language/access.html) e, por fim, as special member functions.',
    'As special member functions pedem atenção: o [default constructor](cpp/language/default_constructor.html), o [destrutor](cpp/language/destructor.html), o [copy constructor](cpp/language/copy_constructor.html), o [copy assignment operator](cpp/language/as_operator.html) e as duas operações de move. O compilador escreve algumas delas sozinho, e entender quando ele faz isso é o que a [rule of three/five/zero](cpp/language/rule_of_three.html), no último volume, organiza. Leia a [member initializer list](cpp/language/initializer_list.html) antes dos construtores.',
  ],
  cards: {
    'cpp/language/classes.html':
      'O panorama das classes: membros, special member functions e as páginas deste volume.',
    'cpp/language/class.html':
      'Declarar uma classe: `class` e `struct`, membros, declarações antecipadas e classes locais.',
    'cpp/language/union.html':
      'Unions: membros que dividem o mesmo espaço, o membro ativo e as unions com membros não triviais.',
    'cpp/language/injected-class-name.html':
      'Injected-class-name: o nome da classe visto de dentro dela mesma.',
    'cpp/language/data_members.html':
      'Data members: declaração, default member initializers e a ordem dos membros na memória.',
    'cpp/language/bit_field.html': 'Bit-fields: membros com um número exato de bits.',
    'cpp/language/member_functions.html':
      'Member functions: as `const`, os ref-qualifiers e o explicit object parameter do C++23 (`this auto&`).',
    'cpp/language/this.html':
      'O ponteiro `this`: o objeto da chamada, dentro de uma member function.',
    'cpp/language/static.html':
      'Membros `static`: dados e funções da classe, compartilhados por todos os objetos.',
    'cpp/language/nested_types.html':
      'Classes aninhadas: uma classe declarada dentro de outra, e o acesso entre elas.',
    'cpp/language/derived_class.html':
      'Herança: classe base e classe derivada, herança `public`, `protected` e `private`, e as classes base virtuais.',
    'cpp/language/using_declaration.html':
      'Using-declaration: trazer nomes de um namespace ou de uma classe base para o scope atual.',
    'cpp/language/ebo.html':
      'Empty base optimization: uma classe base vazia que não ocupa espaço no objeto derivado.',
    'cpp/language/virtual.html':
      'Funções virtuais: a chamada que segue o tipo dinâmico do objeto, o final overrider e o destrutor virtual.',
    'cpp/language/abstract_class.html': 'Classes abstratas e pure virtual functions (`= 0`).',
    'cpp/language/override.html':
      '`override` (C++11): o compilador confere que a função sobrescreve mesmo uma função virtual da base.',
    'cpp/language/final.html':
      '`final` (C++11): impede que uma função seja sobrescrita, ou que uma classe seja herdada.',
    'cpp/language/access.html':
      'Access specifiers: `public`, `protected` e `private`, para os membros e para a herança.',
    'cpp/language/friend.html':
      '`friend`: dar a uma função ou classe de fora o acesso aos membros privados.',
    'cpp/language/initializer_list.html':
      'Construtores e a member initializer list: a ordem real em que as bases e os membros são inicializados.',
    'cpp/language/default_constructor.html':
      'Default constructor: o construtor sem argumentos, e quando o compilador declara um sozinho.',
    'cpp/language/destructor.html':
      'Destrutores: quando são chamados, a ordem de destruição e o destrutor virtual.',
    'cpp/language/copy_constructor.html':
      'Copy constructor: como um objeto é construído a partir de outro do mesmo tipo.',
    'cpp/language/as_operator.html':
      'Copy assignment operator: atribuir um objeto a outro que já existe.',
    'cpp/language/move_constructor.html':
      'Move constructor (C++11): construir tomando os recursos de um objeto que não vai mais ser usado.',
    'cpp/language/move_assignment.html':
      'Move assignment operator (C++11): a atribuição que move em vez de copiar.',
    'cpp/language/converting_constructor.html':
      'Converting constructor: o construtor sem `explicit`, que também serve de conversão implícita.',
    'cpp/language/explicit.html':
      '`explicit`: impede que um construtor ou uma função de conversão seja usado implicitamente.',
  },
  quiz: [
    {
      prompt: 'Qual a diferença entre `struct` e `class` em C++?',
      options: [
        '`struct` não pode ter funções',
        'Só o acesso padrão: `public` em `struct`, `private` em `class`, para os membros e para as classes base',
        '`struct` não pode ser herdada',
        '`class` não pode ter membros públicos',
      ],
      answer: 1,
      explanation:
        'As duas palavras declaram uma classe. A única diferença é o acesso padrão dos membros e das classes base: `public` com `struct`, `private` com `class`.',
      review: 'cpp/language/class.html',
    },
    {
      prompt: 'Quanto vale `n`?',
      code: `struct Base {
    virtual const char* nome() const { return "Base"; }
};
struct Derivada : Base {
    const char* nome() const override { return "Derivada"; }
};

Derivada d;
Base& b = d;
const char* n = b.nome();`,
      options: ['`"Base"`', '`"Derivada"`', 'Não compila: `b` é uma `Base&`', 'Undefined behavior'],
      answer: 1,
      explanation:
        'Como `nome` é virtual, a chamada por referência (ou por ponteiro) segue o tipo dinâmico do objeto, que é `Derivada`. Sem `virtual`, valeria o tipo estático da referência, e `n` seria `"Base"`.',
      review: 'cpp/language/virtual.html',
    },
    {
      prompt: 'O que acontece ao construir um `S`?',
      code: `struct S {
    int a;
    int b;
    S() : b(1), a(b + 1) {}
};`,
      options: [
        '`a` vale 2 e `b` vale 1',
        '`a` é inicializado antes de `b` e lê `b` ainda sem valor',
        'Erro de compilação: a lista tem de seguir a ordem da declaração',
        '`a` e `b` valem 1',
      ],
      answer: 1,
      explanation:
        'Os membros são inicializados na ordem em que foram declarados na classe, não na ordem da member initializer list. `a` vem primeiro e lê `b` antes de ele ter valor. Os compiladores avisam (`-Wreorder`): escreva a lista na ordem da declaração.',
      review: 'cpp/language/initializer_list.html',
    },
    {
      prompt: 'Por que uma classe base usada de forma polimórfica deve ter um destrutor virtual?',
      options: [
        'Para ocupar menos memória',
        'Porque, sem ele, `delete` num `Base*` que aponta para um objeto derivado é undefined behavior',
        'Porque senão a classe não pode ser herdada',
        'Para que o construtor também seja virtual',
      ],
      answer: 1,
      explanation:
        'Se o destrutor da base não é virtual, `delete p` (com `p` do tipo `Base*` apontando para uma `Derivada`) é undefined behavior: na prática, só a parte da base é destruída. Com o destrutor virtual, o da derivada roda primeiro e depois o da base.',
      review: 'cpp/language/destructor.html',
    },
    {
      prompt: 'O que se pode dizer de `a` depois da segunda linha?',
      code: `std::string a = "texto";
std::string b = std::move(a);`,
      options: [
        '`a` foi destruída',
        '`a` continua válida, num estado não especificado, e pode receber outro valor',
        '`a` e `b` dividem o mesmo texto',
        'Usar `a` é sempre undefined behavior',
      ],
      answer: 1,
      explanation:
        '`std::move` só converte `a` num xvalue, o que faz a inicialização escolher o move constructor. Os tipos da biblioteca deixam o objeto de origem num estado válido, mas não especificado: dá para atribuir um novo valor a ele ou destruí-lo, mas não contar com o conteúdo.',
      review: 'cpp/language/move_constructor.html',
    },
    {
      prompt: 'O que acontece com a última linha?',
      code: `struct Forma {
    virtual double area() const = 0;
};

Forma f;`,
      options: [
        'Cria uma `Forma` de área 0',
        'Erro de compilação: não se cria um objeto de uma classe abstrata',
        'Erro só na hora de ligar',
        'Cria uma `Forma`, mas chamar `area` é undefined behavior',
      ],
      answer: 1,
      explanation:
        'Uma classe com ao menos uma pure virtual function (`= 0`) é abstrata: só serve de classe base, e declarar um objeto dela é um erro de compilação. Uma derivada que sobrescreve todas as pure virtual functions já pode ter objetos.',
      review: 'cpp/language/abstract_class.html',
    },
  ],
};
