# Good morning

The night ended early because the usage limit was reached. Everything marked ready is committed and pushed.

## Open the site

`npm run dev`, then http://localhost:5404

## What is ready

- Stages 1 to 5: the seven characters, the fun system, three endings and the gallery.
- 20 of the 129 lessons:
  - **Algorithms & data structures:** all 11.
  - **C# fundamentals:** 9 of 13. Strings, exception handling, collections and lists, and enums are missing.
- Course quiz 1 and kamran's interrogation, with questions from these lessons.

## What is not ready

- **Four C# lessons** are written but not checked: `strings`, `exception-handling`, `collections-and-lists`, `enums`. The writer was stopped before its report, so there may be loose ends. At the end it saw the `enums` page come out only 800 pixels high and had not found out why.
- **`email-and-pc-setup`** was only started.
- These five folders are only on this computer. They are not in git, and the site shows the lessons as "hazırlanır". On the dev server they open at `/preview/<topic id>/<lesson id>`.
- All other topics. `docs/PROGRESS.md` says how to go on.

## What the checker passed

A separate checker read all 20 lessons. Its verdict at its last look:

- **Passed (8):** flowcharts, variables-and-operations, conditions, introduction-to-csharp, csharp-syntax, variables-and-data-types, types-objects-and-instances, arrays-in-csharp. Four of them got a few small optional changes after that.
- **Fixed after its last look (12), and it has not read the fixes:** operators-and-expressions, introduction-to-algorithms, loops, functions-and-modular-design, introduction-to-data-structures, arrays-and-operations, linked-lists, stacks-and-queues, trees, control-flow-statements, methods-and-parameters, debugging. For the last eleven these were text fixes, made the way it asked.

It found no wrong output and no wrong marked answer in the nineteen lessons after the first one.

## Five things to look at first

1. The home page and floor 2.
2. The lesson "ağaclar (trees)", from the opening to the reward.
3. An ending: `/gallery` or `/ending`.
4. Course quiz 1: `/quiz/1`.
5. The lesson "debugging", with VS Code open. Nobody tried its `F9`, `F10`, `F11` and `Shift+F11` steps in a real debugger. The text follows the Microsoft and VS Code pages.

## Decided for you

The seven questions and answers are in `docs/QUESTIONS.md`.

One thing needs your decision: an old version of `docs/PLAN.md` in the public git history still has personal details. The files of today are clean. Removing it from the history needs a force push, which was not allowed tonight.

## Azerbaijani to check

- **flowcharts:** "paraleloqram", "romb", "`end` ovalı"
- **conditions:** "iç-içə şərt", "sərhəd dəyərləri", "ən sərt şərt"
- **variables-and-operations:** "dəyişənlər arasında ip yoxdur"
- **functions-and-modular-design:** "modullu dizayn"
- **introduction-to-data-structures:** "xətti" and "xətti olmayan", "yığın"
- **arrays-and-operations:** "asılqan", "araya salmaq"
- **trees:** "balanslı ağac", "çoxluq (set)"
- **C# lessons:** "fiqurlu mötərizə", "hazır dəyər", "dövrə" for one round of a loop, "partlayışın yeridir", "məni yandırmasan, heç nə qaynamaz.", "niyə qışqırdırsan məni?"
