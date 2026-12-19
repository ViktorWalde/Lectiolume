import type { VolumeGuide } from '../../guide';

export const FUNCTIONS: VolumeGuide = {
  key: 'funcoes',
  title: 'Funções em C++',
  summary:
    'Declaração de funções, default arguments, funções variadic, lambdas, overload resolution, sobrecarga de operadores e coroutines. Em português, com o original em inglês a um toque.',
  objective:
    'Declarar funções e lambdas, sobrecarregar funções e operadores, e entender como o compilador escolhe a sobrecarga de uma chamada.',
  intro: [
    'Este volume trata das funções do C++: a [declaração](cpp/language/function.html), que acrescenta ao C os default arguments, a trailing return type e as funções `= delete`; as [lambdas](cpp/language/lambda.html), funções anônimas que capturam variáveis do scope em volta; e a sobrecarga, de funções e de [operadores](cpp/language/operators.html).',
    'A página mais importante, e a mais longa, é a de [overload resolution](cpp/language/overload_resolution.html): ela explica como o compilador escolhe entre funções de mesmo nome, e não precisa ser lida de uma vez. Leia a declaração e as lambdas primeiro, depois a sobrecarga de operadores. As [coroutines](cpp/language/coroutines.html) do C++20 fecham o volume: o mecanismo é de baixo nível e quase sempre aparece por trás de uma biblioteca.',
  ],
  cards: {
    'cpp/language/functions.html':
      'O panorama das funções: declaração, chamada e as páginas deste volume.',
    'cpp/language/function.html':
      'Declarar e definir funções: parâmetros, tipo de retorno, trailing return type, `= default` e `= delete`.',
    'cpp/language/default_arguments.html':
      'Default arguments: valores que a chamada pode omitir, e onde declará-los.',
    'cpp/language/variadic_arguments.html':
      'Funções variadic à moda do C, com `...` e `va_list`, e as promoções que os argumentos sofrem.',
    'cpp/language/lambda.html':
      'Lambda expressions (C++11): funções anônimas, a lista de captura e as lambdas genéricas.',
    'cpp/language/overload_resolution.html':
      'Overload resolution: como o compilador escolhe uma entre várias funções de mesmo nome.',
    'cpp/language/operators.html':
      'Sobrecarga de operadores: quais podem ser sobrecarregados, as formas canônicas e as restrições.',
    'cpp/language/overloaded_address.html':
      'O endereço de uma função sobrecarregada: o tipo de destino escolhe a sobrecarga.',
    'cpp/language/coroutines.html':
      'Coroutines (C++20): funções que suspendem e retomam, com `co_await`, `co_yield` e `co_return`.',
  },
  quiz: [
    {
      prompt: 'Quanto vale `r`?',
      code: `int n = 1;
auto f = [n]() { return n * 10; };
n = 5;
int r = f();`,
      options: ['10', '50', '0', 'Não compila: a lambda não pode ler `n`'],
      answer: 0,
      explanation:
        '`[n]` captura por cópia no momento em que a lambda é criada, quando `n` vale 1. Mudar `n` depois não muda a cópia. Com `[&n]`, a captura seria por referência, e `r` valeria 50.',
      review: 'cpp/language/lambda.html',
    },
    {
      prompt: 'O que acontece na chamada?',
      code: `void f(long);
void f(double);

f(10);`,
      options: [
        'Chama `f(long)`',
        'Chama `f(double)`',
        'Erro: a chamada é ambígua',
        'Chama as duas',
      ],
      answer: 2,
      explanation:
        '`10` é um `int`. Tanto para `long` quanto para `double` a conversão é do mesmo rank (conversion), e nenhuma é melhor que a outra: a chamada é ambígua. Se houvesse `f(int)`, ela seria escolhida, com correspondência exata.',
      review: 'cpp/language/overload_resolution.html',
    },
    {
      prompt:
        'Onde ficam os default arguments de uma função declarada num header e definida num `.cpp`?',
      options: [
        'Nos dois lugares, repetidos',
        'Na declaração do header, que é o que quem chama enxerga',
        'Só na definição',
        'Em lugar nenhum: só construtores aceitam',
      ],
      answer: 1,
      explanation:
        'O default argument tem de estar visível na chamada, então vai na declaração do header. Repeti-lo na definição é um erro: um default argument não pode ser redefinido no mesmo scope.',
      review: 'cpp/language/default_arguments.html',
    },
    {
      prompt: 'Qual destes operadores não pode ser sobrecarregado?',
      options: ['`+`', '`[]`', '`::`', '`()`'],
      answer: 2,
      explanation:
        '`::`, `.`, `.*` e `?:` não podem ser sobrecarregados. `+`, `[]` e `()` podem, e a sobrecarga de `()` é o que faz um objeto se comportar como uma função (um function object).',
      review: 'cpp/language/operators.html',
    },
    {
      prompt: 'O que acontece na chamada?',
      code: `void tamanho(int);
void tamanho(double) = delete;

tamanho(2.5);`,
      options: [
        'Converte 2.5 para `int` e chama a primeira',
        'Erro de compilação: a overload resolution escolhe a função deletada',
        'Chama a segunda, que não faz nada',
        'Erro só na hora de ligar',
      ],
      answer: 1,
      explanation:
        'Uma função `= delete` participa da overload resolution normalmente; se for a escolhida, a chamada é um erro de compilação. É assim que se proíbe uma conversão indesejada: aqui, passar um `double`.',
      review: 'cpp/language/function.html',
    },
  ],
};
