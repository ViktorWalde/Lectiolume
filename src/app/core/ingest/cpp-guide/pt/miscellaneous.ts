import type { VolumeGuide } from '../../guide';

export const MISCELLANEOUS: VolumeGuide = {
  key: 'diversos',
  title: 'Tópicos diversos e idioms de C++',
  summary:
    'A história do C++, as regras para estender o namespace std, as siglas e os idioms: RAII, rule of three/five/zero, CRTP e PImpl. Em português, com o original em inglês a um toque.',
  objective:
    'Conhecer a história das versões do C++ e os idioms que organizam o código: RAII, rule of zero, CRTP e PImpl.',
  intro: [
    'O último volume junta páginas que não cabem num assunto só. A primeira parte é de contexto: a [história do C++](cpp/language/history.html), versão a versão, as regras para [estender o namespace `std`](cpp/language/extending_std.html) e uma lista de [siglas](cpp/language/acronyms.html).',
    'A segunda parte são os idioms, padrões de uso que a comunidade de C++ consagrou. O mais importante é o [RAII](cpp/language/raii.html), que amarra cada recurso ao lifetime de um objeto e é a base de `std::unique_ptr`, `std::lock_guard` e dos containers. A [rule of three/five/zero](cpp/language/rule_of_three.html) diz quando uma classe precisa escrever as próprias special member functions. [CRTP](cpp/language/crtp.html) e [PImpl](cpp/language/pimpl.html) são técnicas para casos específicos.',
  ],
  cards: {
    'cpp/language/history.html':
      'A história do C++, do "C with Classes" de 1979 ao C++26, versão a versão.',
    'cpp/language/extending_std.html':
      'O que um programa pode e não pode acrescentar ao namespace `std`, como especializar `std::hash`.',
    'cpp/language/acronyms.html':
      'As siglas que aparecem na referência e nas discussões sobre C++. Para consulta.',
    'cpp/language/crtp.html':
      'CRTP: a classe que herda de um template instanciado com ela mesma, para ter polimorfismo na compilação.',
    'cpp/language/pimpl.html':
      'PImpl: esconder a implementação de uma classe atrás de um ponteiro, para estabilizar o header.',
    'cpp/language/raii.html':
      'RAII: um recurso (memória, arquivo, trava) amarrado ao lifetime de um objeto e liberado no destrutor.',
    'cpp/language/rule_of_three.html':
      'A rule of three/five/zero: quando escrever as special member functions, e quando não escrever nenhuma.',
    'cpp/language/Zero-overhead_principle.html':
      'O zero-overhead principle: não se paga pelo que não se usa.',
  },
  quiz: [
    {
      prompt: 'Qual é a ideia central do RAII?',
      options: [
        'Alocar tudo com `new` no começo do programa',
        'Adquirir o recurso no construtor de um objeto e liberá-lo no destrutor',
        'Usar `try` e `catch` em toda função',
        'Evitar classes com destrutor',
      ],
      answer: 1,
      explanation:
        'No RAII (Resource Acquisition Is Initialization), o recurso pertence a um objeto: é obtido quando o objeto é construído e liberado quando ele é destruído. Como o destrutor roda no fim do scope, com ou sem exceção, o recurso não vaza.',
      review: 'cpp/language/raii.html',
    },
    {
      prompt:
        'Uma classe cujos membros são um `std::string` e um `std::vector<int>` precisa de destrutor, copy constructor ou copy assignment operator escritos à mão?',
      options: [
        'Sim, os três (rule of three)',
        'Não: os que o compilador gera copiam e destroem os membros corretamente (rule of zero)',
        'Só o destrutor',
        'Só o copy constructor',
      ],
      answer: 1,
      explanation:
        'Os membros já cuidam dos próprios recursos, então as special member functions que o compilador gera fazem a coisa certa: é a rule of zero. A rule of three vale para a classe que cuida de um recurso diretamente, como um ponteiro bruto.',
      review: 'cpp/language/rule_of_three.html',
    },
    {
      prompt: 'O que este padrão consegue?',
      code: `template<class Derivada>
struct Base {
    void ola() { static_cast<Derivada*>(this)->ola_impl(); }
};

struct X : Base<X> {
    void ola_impl() {}
};`,
      options: [
        'Herança múltipla sem ambiguidade',
        'Chamar uma função da derivada a partir da base sem função virtual, com a chamada resolvida na compilação',
        'Impedir que `X` seja copiada',
        'Criar uma classe abstrata',
      ],
      answer: 1,
      explanation:
        'No CRTP, a base conhece o tipo da derivada pelo template argument e faz um `static_cast` para ele. A chamada é resolvida na compilação, sem a tabela de funções virtuais: é polimorfismo estático.',
      review: 'cpp/language/crtp.html',
    },
    {
      prompt: 'Qual a principal vantagem do PImpl?',
      options: [
        'O código roda mais rápido',
        'Mudar os membros privados não obriga a recompilar quem inclui o header',
        'Dispensa o destrutor',
        'Permite herança múltipla',
      ],
      answer: 1,
      explanation:
        'Com os membros privados numa classe de implementação, acessada por um ponteiro, o header só declara esse ponteiro. Mudar a implementação não muda o header, e quem o inclui não precisa recompilar; o preço é uma alocação e uma indireção a mais.',
      review: 'cpp/language/pimpl.html',
    },
    {
      prompt: 'O que um programa pode acrescentar ao namespace `std`?',
      options: [
        'Qualquer função ou classe',
        'Nada, nunca',
        'Algumas especializações de templates da biblioteca para os próprios tipos, como `std::hash<MeuTipo>`',
        'Só macros',
      ],
      answer: 2,
      explanation:
        'Declarar coisas novas em `std` é undefined behavior. A exceção principal são as especializações de alguns class templates da biblioteca, como `std::hash`, para tipos definidos pelo programa.',
      review: 'cpp/language/extending_std.html',
    },
  ],
};
