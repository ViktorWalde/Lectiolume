import type { VolumeGuide } from '../../guide';

export const STATEMENTS: VolumeGuide = {
  key: 'comandos',
  title: 'C++ statements',
  summary:
    'if, if constexpr, switch, the for, range-based for, while and do-while loops, break, continue, goto and return.',
  objective:
    'Control the flow of a program with choices, loops and jumps, including range-based for and the initializer in if and switch.',
  intro: [
    'Statements are the instructions that control execution: [selection](cpp/language/if.html), [loops](cpp/language/for.html) and [jumps](cpp/language/break.html). The basis is the same as in C, and C++ added the [range-based for loop](cpp/language/range-for.html) (C++11), which walks a container without indices, and the initializer in `if` and `switch` (C++17), which limits the scope of a variable to the statement itself.',
    'Read the [general page](cpp/language/statements.html), then `if` and `switch`, and the loops in order. In `if`, do not skip `if constexpr`, which discards a branch at compile time and shows up a lot in templates. The [transactional memory](cpp/language/transactional_memory.html) page describes an experimental technical specification that only GCC implements (with `-fgnu-tm`): read it out of curiosity.',
  ],
  cards: {
    'cpp/language/statements.html':
      'The kinds of statement, blocks and labels, with a map of the other pages.',
    'cpp/language/if.html':
      '`if` and `else`, `if` with an initializer (C++17), `if constexpr` and `if consteval` (C++23).',
    'cpp/language/switch.html':
      '`switch`, `case` and `default`, fallthrough and `switch` with an initializer.',
    'cpp/language/for.html': 'The classic `for`: initializer, condition and iteration expression.',
    'cpp/language/range-for.html':
      'The range-based for loop (C++11): `for (auto& x : v)`, the code it is equivalent to and the care needed with temporaries.',
    'cpp/language/while.html': 'The `while` loop, which tests the condition before each pass.',
    'cpp/language/do.html': 'The `do-while` loop, which runs the body at least once.',
    'cpp/language/continue.html': '`continue`: skips to the next pass of the loop.',
    'cpp/language/break.html': '`break`: leaves the nearest loop or `switch`.',
    'cpp/language/goto.html': '`goto` and labels, and the jumps the language forbids.',
    'cpp/language/return.html':
      '`return`: the returned value, the copy that copy elision avoids and `return` in a `void` function.',
    'cpp/language/transactional_memory.html':
      'Transactional memory (TM TS): `synchronized` and atomic blocks, from an experimental technical specification.',
  },
  quiz: [
    {
      prompt: 'What does `v` hold after the loop?',
      code: `std::vector<int> v{1, 2, 3};
for (auto x : v) x *= 2;`,
      options: [
        '`{2, 4, 6}`',
        '`{1, 2, 3}`',
        '`{1, 2, 3, 2, 4, 6}`',
        'It does not compile: `x` is `const`',
      ],
      answer: 1,
      explanation:
        '`auto x` makes a copy of each element, and the loop doubles the copy. To change the elements, declare a reference: `for (auto& x : v)`.',
      review: 'cpp/language/range-for.html',
    },
    {
      prompt: 'What is the value of `n`?',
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
        'The `switch` jumps to `case 2` and keeps going, running the following `case` labels until a `break` or the end (fallthrough): 2 + 3 + 10 = 15. When falling through is intended, the `[[fallthrough]]` attribute makes it clear and silences the compiler warning.',
      review: 'cpp/language/switch.html',
    },
    {
      prompt: 'Where can `it` be used?',
      code: `if (auto it = m.find(k); it != m.end())
    use(it->second);
else
    report(k);`,
      options: [
        'Until the end of the function',
        'In the whole `if`: the condition, the true branch and the `else`',
        'Only in the condition',
        'Anywhere in the file',
      ],
      answer: 1,
      explanation:
        'A variable declared in the initializer of an `if` (C++17) has the scope of the `if` itself: it is valid in the condition, in the true branch and in the `else`, and stops existing afterwards. It keeps `it` from lingering in the rest of the function.',
      review: 'cpp/language/if.html',
    },
    {
      prompt: 'How many times does the body of `do { ++n; } while (false);` run?',
      options: ['0', '1', '2', 'Forever'],
      answer: 1,
      explanation:
        'A `do-while` tests the condition after the body, so the body runs at least once. That is why `do { ... } while (0)` is the classic trick for macros with several statements.',
      review: 'cpp/language/do.html',
    },
    {
      prompt: 'In a loop nested inside another, what does `break` do in the inner loop?',
      options: [
        'Leaves both loops',
        'Leaves only the inner loop',
        'Ends the function',
        'Restarts the inner loop',
      ],
      answer: 1,
      explanation:
        '`break` leaves only the nearest enclosing loop (or `switch`); the outer one continues right after the inner loop. To leave both at once, the common ways are a `return` (with the loops in a function) or a control variable.',
      review: 'cpp/language/break.html',
    },
  ],
};
