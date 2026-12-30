# Glossário de tradução

Vale para a tradução das páginas (camada 1, [docs/11 §5](../docs/11-politica-de-conteudo.md#5-tradução-duas-camadas)) e para o guia escrito em português. A regra, pedida em dez/2026: **o português fica só em português, com os termos técnicos em inglês**, iguais aos do original, para quem troca de edição reconhecer o termo.

## Ficam em inglês

- **Nomes de conceito da norma e da referência:** scope (block scope, file scope), lifetime, storage duration (automatic, static, thread, allocated), linkage (external, internal, no linkage), storage-class specifier, translation unit, translation phase, undefined behavior, unspecified behavior, implementation-defined behavior, as-if rule, observable behavior, sequence point, sequenced before, side effect, data race, memory order, value category, lvalue, rvalue, function designator, integer promotion, usual arithmetic conversions, conversion rank, effective type, strict aliasing, type punning, object representation, trap representation, compatible type, composite type, incomplete type, qualified type, qualifier, specifier, declarator, initializer, designator, designated initializer, compound literal, bit-field, flexible array member, VLA, null pointer, null pointer constant, constant expression, statement (compound statement, expression statement, selection statement, iteration statement, jump statement), label, prototype, variadic, default argument promotions, function-like macro, object-like macro, generic selection, value computation, full expression, unsequenced, indeterminately sequenced, maximal munch, code unit, temporary lifetime, attribute, token, punctuator, escape sequence, string literal, trigraph, digraph, defect report, integer constant, character constant, floating constant, character set (source character set, execution character set), enumeration, enumerated type, enumeration constant, enumerator, fused multiply-add.
- **Adjetivos:** `implementation-defined` fica em inglês também como adjetivo ("o valor é implementation-defined"). O adjetivo comum, fora do nome do conceito, fica em português: "um tipo compatível com `int`", "o tipo de retorno pode ser incompleto".
- **Jargão de uso diário:** array, struct, union, enum, string, header, buffer, loop, thread, overflow, cast, padding, alignment, wraparound, bit, byte, bitwise ("o AND bitwise", "os operadores lógicos bitwise").
- **Tudo que é código:** palavras-chave, nomes de tipo e de função, macros, opções do compilador.
- **Citações da norma:** o título da cláusula ("6.7.9 Initialization") é o do documento, em inglês.

## Ficam em português

Palavras comuns da programação, que têm tradução de uso corrente: função, variável, tipo, valor, objeto, expressão, operador, operando, declaração, definição, inicialização, conversão, ponteiro, constante, comentário, identificador, palavra-chave, compilador, programa, bloco, parâmetro, argumento, chamada, retorno, pré-processador, diretiva, macro, arquivo, biblioteca, ponto flutuante, inteiro, caractere, deslocamento (shift: "o deslocamento bitwise à esquerda"), com sinal e sem sinal (signed e unsigned, fora do nome do tipo: "um inteiro sem sinal", mas "`unsigned int`").

## Marcas de versão

| Original            | Tradução          |
| :------------------ | :---------------- |
| (since C99)         | (desde C99)       |
| (until C23)         | (até C23)         |
| (deprecated in C23) | (obsoleto no C23) |
| (removed in C23)    | (removido no C23) |
| (optional)          | (opcional)        |
| (C23)               | (C23)             |

## Combinações

O termo em inglês entra inteiro, sem traduzir metade ("block scope", e não "scope de bloco"), com o artigo e a concordância do português: "o block scope", "a automatic storage duration", "um lvalue modificável", "o undefined behavior", "uma string literal", "os jump statements".

## C++

Valem as mesmas regras. A referência do C++ acrescenta estes termos.

- **Ficam em inglês (conceitos da norma e da referência):** template (class template, function template, variable template, alias template, member template), template parameter, template argument, template argument deduction, CTAD, deduction guide, primary template, explicit specialization, partial specialization, parameter pack, pack expansion, fold expression, SFINAE, concept, constraint, requires expression, requires clause, dependent name, namespace (inline namespace, namespace alias), using-declaration, using-directive, name lookup (qualified name lookup, unqualified name lookup), ADL (argument-dependent lookup), ODR (One Definition Rule), module (module unit, module interface unit), translation-unit-local, lambda (lambda expression), closure, capture, coroutine, overload resolution, overload set, viable function, implicit conversion sequence, user-defined conversion, value category (lvalue, prvalue, xvalue, glvalue, rvalue), lvalue reference, rvalue reference, forwarding reference, reference collapsing, temporary materialization, copy elision, structured binding, range-based for loop, placeholder type specifier, trailing return type, default-initialization, value-initialization, zero-initialization, copy-initialization, direct-initialization, list-initialization, aggregate, aggregate initialization, constant initialization, narrowing conversion, member initializer list, data member, member function, special member function, default constructor, copy constructor, move constructor, converting constructor, copy assignment operator, move assignment operator, injected-class-name, access specifier, final overrider, pure virtual function, empty base optimization, RTTI, three-way comparison, defaulted function, deleted function, trivially copyable, standard-layout, literal type, immediate function, constant evaluation, user-defined literal, raw string literal, exception specification, stack unwinding, handler, function-try-block, RAII, PImpl, CRTP, rule of three/five/zero, zero-overhead principle. Também: constructor template, conversion function template, primary member template, argument template e parameter template (na partial ordering), non-dependent name, current instantiation, unknown specialization, templated entity, type-dependent, value-dependent, disambiguator, atomic constraint, parameter mapping, pack indexing, capture list, capture default, dynamic exception specification, non-throwing, potentially-throwing, unevaluated operand, odr-use ("a variável sofre odr-use").
- **Ficam em português:** classe, membro, construtor, destrutor, herança, classe base, classe derivada, função virtual, classe abstrata, referência, sobrecarga ("a sobrecarga de operadores"), especialização (sozinha), exceção, "lançar" (throw) e "capturar" (catch) uma exceção, objeto de exceção, tratamento de exceções, "capturar" uma variável numa lambda (o substantivo fica em inglês: "a capture"), elegível, declarado e fornecido pelo usuário (user-declared, user-provided).

| Original              | Tradução            |
| :-------------------- | :------------------ |
| (since C++11)         | (desde C++11)       |
| (until C++17)         | (até C++17)         |
| (deprecated in C++20) | (obsoleto no C++20) |
| (removed in C++26)    | (removido no C++26) |
| (TM TS)               | (TM TS)             |
