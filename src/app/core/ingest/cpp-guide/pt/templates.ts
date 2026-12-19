import type { VolumeGuide } from '../../guide';

export const TEMPLATES: VolumeGuide = {
  key: 'templates',
  title: 'Templates em C++',
  summary:
    'Class templates e function templates, template argument deduction, CTAD, especializações, parameter packs, fold expressions, SFINAE e concepts. Em português, com o original em inglês a um toque.',
  objective:
    'Escrever código genérico com templates, entender como os template arguments são deduzidos e restringi-los com concepts.',
  intro: [
    'Templates são o mecanismo de programação genérica do C++: escreve-se uma vez uma classe ou uma função em termos de um tipo ainda desconhecido, e o compilador gera uma versão para cada tipo usado. É assim que a biblioteca padrão tem um `std::vector` que serve para qualquer tipo de elemento. A [página geral](cpp/language/templates.html) apresenta os termos; os [parâmetros e argumentos](cpp/language/template_parameters.html), os [class templates](cpp/language/class_template.html) e os [function templates](cpp/language/function_template.html) são o núcleo.',
    'Depois vêm três grupos. A dedução: a [template argument deduction](cpp/language/template_argument_deduction.html), que descobre os argumentos a partir da chamada, e a [CTAD](cpp/language/class_template_argument_deduction.html), que faz o mesmo para as classes. As especializações, [explícitas](cpp/language/template_specialization.html) e [parciais](cpp/language/partial_specialization.html). E os templates variadic, com [parameter packs](cpp/language/parameter_pack.html) e [fold expressions](cpp/language/fold.html). O volume termina com os [concepts](cpp/language/constraints.html) do C++20, que trocam boa parte dos truques de [SFINAE](cpp/language/sfinae.html) por exigências legíveis.',
  ],
  cards: {
    'cpp/language/templates.html':
      'O que é um template, a instanciação e as especializações, com o mapa das outras páginas e uma nota sobre template metaprogramming.',
    'cpp/language/template_parameters.html':
      'Template parameters e template arguments: tipos, valores e templates como parâmetros.',
    'cpp/language/class_template.html':
      'Class templates: declaração e instanciação, explícita e implícita.',
    'cpp/language/function_template.html':
      'Function templates: declaração, instanciação e a ordenação parcial entre sobrecargas.',
    'cpp/language/variable_template.html':
      'Variable templates (C++14): uma família de variáveis, como `pi<float>` e `pi<double>`.',
    'cpp/language/member_template.html':
      'Member templates: funções e classes template dentro de uma classe.',
    'cpp/language/template_argument_deduction.html':
      'Template argument deduction: como o compilador descobre os template arguments a partir dos argumentos da chamada.',
    'cpp/language/class_template_argument_deduction.html':
      'CTAD (C++17): `std::pair p{1, 2.0};` sem escrever os template arguments, e os deduction guides.',
    'cpp/language/template_specialization.html':
      'Explicit specialization: uma implementação própria para um conjunto exato de template arguments.',
    'cpp/language/partial_specialization.html':
      'Partial specialization: uma versão de um class template para uma família de argumentos, como todos os ponteiros.',
    'cpp/language/parameter_pack.html':
      'Parameter packs (C++11): templates com qualquer número de argumentos, e a pack expansion com `...`.',
    'cpp/language/sizeof....html': '`sizeof...` (C++11): quantos elementos um pack tem.',
    'cpp/language/fold.html':
      'Fold expressions (C++17): aplicar um operador a todos os elementos de um pack, como em `(args + ...)`.',
    'cpp/language/pack_indexing.html':
      'Pack indexing (C++26): o elemento de um pack pelo índice, `Ts...[0]`.',
    'cpp/language/dependent_name.html':
      'Dependent names: nomes que dependem de um template parameter, e por que às vezes pedem `typename` ou `template`.',
    'cpp/language/sfinae.html':
      'SFINAE: uma substituição que falha tira a sobrecarga da disputa, sem erro de compilação.',
    'cpp/language/constraints.html':
      'Constraints e concepts (C++20): exigências sobre os template arguments, com mensagens de erro legíveis.',
    'cpp/language/requires.html':
      'Requires expressions (C++20): exigências escritas como expressões que precisam compilar.',
  },
  quiz: [
    {
      prompt: 'O que acontece na última linha?',
      code: `template<class T>
T maior(T a, T b) { return a > b ? a : b; }

auto m = maior(1, 2.5);`,
      options: [
        '`T` é `double` e `m` vale 2.5',
        'Erro: `T` é deduzido como `int` por um argumento e como `double` pelo outro',
        '`T` é `int` e `m` vale 2',
        '`m` vale 1',
      ],
      answer: 1,
      explanation:
        'Cada argumento deduz `T` separadamente, e as deduções têm de concordar. `int` e `double` não concordam, e a template argument deduction não faz conversões para resolver isso. Dá para escrever `maior<double>(1, 2.5)`, e aí o 1 é convertido.',
      review: 'cpp/language/template_argument_deduction.html',
    },
    {
      prompt:
        'Por que se escreve `typename` em `typename T::value_type x;`, dentro de um template?',
      options: [
        'Para declarar que `T` é uma classe',
        'Porque, antes da instanciação, o compilador supõe que um nome dependente como `T::value_type` não é um tipo',
        'Porque `value_type` é privado',
        'Não é necessário: é só estilo',
      ],
      answer: 1,
      explanation:
        '`T::value_type` depende de `T`, que ainda não é conhecido. Por regra, um dependent name não é tratado como tipo, e `typename` diz ao compilador que é. O C++20 dispensou o `typename` em alguns contextos onde só um tipo faz sentido.',
      review: 'cpp/language/dependent_name.html',
    },
    {
      prompt: 'Quanto vale `s`?',
      code: `template<class... Ts>
auto soma(Ts... xs) { return (xs + ...); }

auto s = soma(1, 2, 3);`,
      options: ['3', '6', '123', 'Não compila: falta o valor inicial'],
      answer: 1,
      explanation:
        '`(xs + ...)` é uma unary right fold: expande para `1 + (2 + 3)`, que dá 6. Sem nenhum argumento, esse fold de `+` não compilaria; um valor inicial, como em `(xs + ... + 0)`, resolve.',
      review: 'cpp/language/fold.html',
    },
    {
      prompt: 'O que `std::vector v{1, 2, 3};` declara, a partir do C++17?',
      options: [
        'Nada: é um erro, falta `<int>`',
        'Um `std::vector<int>` com três elementos',
        'Um `std::vector<std::initializer_list<int>>`',
        'Um array de três `int`',
      ],
      answer: 1,
      explanation:
        'Com a class template argument deduction, os template arguments são deduzidos do initializer: os elementos são `int`, então `v` é um `std::vector<int>`.',
      review: 'cpp/language/class_template_argument_deduction.html',
    },
    {
      prompt: 'O que acontece na última linha?',
      code: `template<class T>
    requires std::integral<T>
T dobro(T x) { return x * 2; }

auto d = dobro(2.5);`,
      options: [
        '`d` vale 5.0',
        'Erro de compilação: `double` não satisfaz `std::integral`',
        '`d` vale 4, depois de truncar 2.5',
        'Erro só em tempo de execução',
      ],
      answer: 1,
      explanation:
        'A requires clause exige que `T` satisfaça o concept `std::integral`. Com `T` deduzido como `double`, a constraint não é satisfeita, a função sai da disputa e a chamada fica sem candidata: o erro diz qual exigência falhou.',
      review: 'cpp/language/constraints.html',
    },
  ],
};
