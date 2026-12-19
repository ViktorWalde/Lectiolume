import type { VolumeGuide } from '../../guide';

export const EXCEPTIONS: VolumeGuide = {
  key: 'excecoes',
  title: 'Exceções em C++',
  summary:
    'throw, try e catch, o stack unwinding, as garantias de segurança, o specifier e o operador noexcept e as exception specifications antigas. Em português, com o original em inglês a um toque.',
  objective:
    'Lançar e capturar exceções, saber o que acontece com os objetos no caminho e quando declarar uma função noexcept.',
  intro: [
    'Exceções são o mecanismo do C++ para relatar um erro longe de onde ele pode ser tratado: uma função [lança](cpp/language/throw.html) um objeto com `throw`, a execução volta pelas chamadas destruindo os objetos locais (o stack unwinding) e para no primeiro [handler](cpp/language/catch.html) que aceita aquele tipo. A [página geral](cpp/language/exceptions.html) explica também as garantias que uma função pode dar quando uma exceção passa por ela.',
    'São sete páginas curtas, para ler na ordem. As três últimas tratam de declarar se uma função lança: o specifier [`noexcept`](cpp/language/noexcept_spec.html), que pesa no desempenho (um move constructor `noexcept` deixa o `std::vector` mover em vez de copiar), o operador [`noexcept`](cpp/language/noexcept.html) e as [dynamic exception specifications](cpp/language/except_spec.html), retiradas no C++17, que só aparecem em código antigo.',
  ],
  cards: {
    'cpp/language/exceptions.html':
      'O que são exceções, quando usá-las e as garantias de segurança: nothrow, strong e basic.',
    'cpp/language/try.html':
      'O bloco `try` e o function-try-block, que captura exceções até da member initializer list.',
    'cpp/language/throw.html':
      '`throw`: lançar uma exceção, o objeto de exceção, o rethrow e o stack unwinding.',
    'cpp/language/catch.html':
      '`catch`: os handlers, a ordem em que são testados e o `catch (...)`.',
    'cpp/language/noexcept_spec.html':
      'O specifier `noexcept` (C++11): a promessa de que uma função não lança, e o `std::terminate` quando lança.',
    'cpp/language/except_spec.html':
      'Dynamic exception specifications, `throw(X, Y)`: o mecanismo antigo, retirado no C++17.',
    'cpp/language/noexcept.html':
      'O operador `noexcept` (C++11): pergunta, durante a compilação, se uma expressão pode lançar.',
  },
  quiz: [
    {
      prompt: 'Qual handler trata a exceção?',
      code: `try {
    throw std::out_of_range("fora");
} catch (const std::exception& e) {
    // A
} catch (const std::out_of_range& e) {
    // B
}`,
      options: [
        'B, que é o tipo exato',
        'A, o primeiro que aceita o tipo',
        'Os dois, em sequência',
        'Nenhum: a exceção escapa',
      ],
      answer: 1,
      explanation:
        'Os handlers são testados na ordem em que aparecem, e o primeiro que aceita o tipo vence. `std::out_of_range` deriva de `std::exception`, então A captura, e B nunca é alcançado (os compiladores avisam). Ponha os tipos mais específicos primeiro.',
      review: 'cpp/language/catch.html',
    },
    {
      prompt:
        'Por que capturar exceções por referência, como em `catch (const std::exception& e)`?',
      options: [
        'Porque por valor não compila',
        'Para não copiar o objeto e não fatiá-lo (slicing) quando ele é de uma classe derivada',
        'Para poder relançar a exceção',
        'Para a exceção durar mais que o programa',
      ],
      answer: 1,
      explanation:
        'Capturar por valor copia o objeto de exceção e, se ele for de uma classe derivada, guarda só a parte da base, e as funções virtuais, como `what()`, passam a ser as da base. Por referência, o handler vê o objeto original, com o tipo dinâmico dele.',
      review: 'cpp/language/catch.html',
    },
    {
      prompt: 'O que acontece quando uma exceção sai de uma função declarada `noexcept`?',
      options: [
        'A exceção continua subindo normalmente',
        '`std::terminate` é chamado, e o programa termina',
        'A exceção é ignorada',
        'Erro de compilação',
      ],
      answer: 1,
      explanation:
        '`noexcept` é uma promessa, não uma verificação na compilação: se uma exceção escapar, `std::terminate` é chamado (e o stack unwinding pode nem acontecer). Por isso `noexcept` só vai em funções que de fato não lançam.',
      review: 'cpp/language/noexcept_spec.html',
    },
    {
      prompt:
        'Durante o stack unwinding, o que acontece com os objetos locais das funções que a exceção atravessa?',
      options: [
        'Ficam na memória até o fim do programa',
        'São destruídos, na ordem inversa da construção',
        'São destruídos na mesma ordem em que foram construídos',
        'Só os criados com `new` são destruídos',
      ],
      answer: 1,
      explanation:
        'Cada objeto automático já construído é destruído, na ordem inversa, até a execução chegar ao handler. É isso que faz o RAII funcionar: um arquivo ou uma trava guardados num objeto local são liberados mesmo quando uma exceção passa.',
      review: 'cpp/language/throw.html',
    },
    {
      prompt: 'O que `noexcept(f())` faz?',
      options: [
        'Chama `f` e captura qualquer exceção',
        'Dá `true` se a chamada `f()` não pode lançar, sem chamar `f`',
        'Declara `f` como `noexcept`',
        'Lança uma exceção se `f` puder lançar',
      ],
      answer: 1,
      explanation:
        'O operador `noexcept` é calculado na compilação, como `sizeof`: a expressão não é executada. O resultado é `true` quando nenhuma parte dela pode lançar, por exemplo quando `f` foi declarada `noexcept`.',
      review: 'cpp/language/noexcept.html',
    },
  ],
};
