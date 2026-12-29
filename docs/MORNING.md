# Good morning

Everything marked ready on the site is committed and pushed. The usage limit stopped the work twice, and it went on afterwards.

## Open the site

`npm run dev`, then http://localhost:5404

## What is ready

- Stages 1 to 5: the seven characters, the fun system, three endings and the gallery.
- 121 of the 129 lessons, with twenty-one complete topics. Floors 1 to 5 are full:
  - **Introduction & daily AI:** 4
  - **Git & AI-assisted coding:** 3
  - **Algorithms & data structures:** 11
  - **C# fundamentals:** 13
  - **Object-oriented programming:** 7
  - **C# advanced:** 4
  - **AI development tools:** 2
  - **LLM fundamentals:** 4
  - **SQL & database design:** 8
  - **Entity Framework Core:** 5
  - **AI apps with .NET:** 6. Nobody called a real AI service: the answers of the model are written by us, and the pages say so.
  - **HTML & CSS:** 9. The pages in the examples are made by your browser, not drawn.
  - **JavaScript:** 3. The scripts in the small pages really run: press their buttons, and look at the console under them.
  - **ASP.NET Core:** 8. The servers in the examples really started and answered.
  - **RAG, agents & evals:** 7. The vector search really ran; the menu’s vectors and the model’s answers are made by hand, and the pages say so.
  - **MVC & Razor:** 1.
  - **APIs & web security:** 5. The browser outputs come from Chrome 159, and the pages say so.
  - **Production readiness:** 5. PostgreSQL in Testcontainers and Kubernetes were not run, and prices and token counts are made up. The pages say so.
  - **DevOps & deployment:** 4. The Docker commands were run by hand; the GitHub workflows were never run on GitHub. The pages say so.
  - **AI capstone project:** the first 4 of 12. One example project, `Doorman`, goes through all of them, and each has a worksheet for your own idea.
  - **Hiring process:** 5. The wages and tax rules were compared with stat.gov.az and taxes.gov.az on 29 December 2026. They change, so look at them again every January. No reliable salary only for developers was found, and the page says so.
  - **Architecture, caching & real-time:** 3. Redis was not run, and the page says so.
- Course quizzes and kamran's interrogation, with questions from these lessons.

## What is not ready

- The last 8 lessons of the **AI capstone project** are in work. If their folders are not in git, the lessons are not checked yet.
- Unfinished lessons say "hazırlanır". `docs/PROGRESS.md` says how to go on.
- Step 7 in `CLAUDE.md` stays open until all the lessons are there.

## What the checker passed

Every lesson was read by a checker that did not write it, and corrected after that. It ran the examples and answered the questions.

The last corrections were made with its own words or the way it asked. A second reading later found no wrong facts in them. Not read again yet: a few single words and sentences in how-ai-works, trees, stacks-and-queues, debugging, joins, aggregating-data, migrations and queries-and-performance.

## Five things to look at first

1. The home page and floor 2, which is full.
2. The lesson "ağaclar (trees)", from the opening to the reward.
3. The lesson "polymorphism": the whole tea house answers one word.
4. An ending: `/gallery` or `/ending`, and course quiz 1: `/quiz/1`.
5. The lesson "debugging", with VS Code open. Nobody tried its `F9`, `F10`, `F11` and `Shift+F11` steps in a real debugger. The text follows the Microsoft and VS Code pages.

## Good to know

- Copying code from a card loses the spaces at the start of the lines. Your editor puts them back with "format document".
- Code on a phone is 12 px, so that a line fits.
- The PowerShell commands follow Microsoft's pages. Nobody ran them on Windows.
- The AI tools lesson was compared with the official pages in December 2026. It will get old first.
- The examples with packages (dependency injection, Entity Framework Core, AI apps) need the internet the first time.
- Update .NET before you go on: .NET 10 before 10.0.14 has a known security hole (https://github.com/advisories/GHSA-p3jp-9v83-76w9). The lessons are not affected.

## Decided for you

The questions and answers are in `docs/QUESTIONS.md`. The two newest: the word "meeting" in the title of the first lesson, and the new name of Cursor.

One thing needs your decision: an old version of `docs/PLAN.md` in the public git history still has personal details. The files of today are clean. Removing it from the history needs a force push, which was not allowed.

## Decimal numbers on your Mac

Your region is Azerbaijan, so C# prints `2,5` where the pages show `2.5`. Both are right. The lesson on variables and data types explains it. Our examples run with neutral settings.

## Azerbaijani to check

- **flowcharts:** "paraleloqram", "romb", "`end` ovalı"
- **conditions:** "iç-içə şərt", "sərhəd dəyərləri", "ən sərt şərt"
- **variables-and-operations:** "dəyişənlər arasında ip yoxdur"
- **functions-and-modular-design:** "modullu dizayn"
- **introduction-to-data-structures:** "xətti" and "xətti olmayan", "yığın"
- **arrays-and-operations:** "asılqan", "araya salmaq"
- **trees:** "balanslı ağac", "çoxluq (set)"
- **C# lessons:** "fiqurlu mötərizə", "hazır dəyər", "dövrə" for one round of a loop, "partlayışın yeridir", "məni yandırmasan, heç nə qaynamaz.", "niyə qışqırdırsan məni?"
- **introduction & Git:** "öyrətmə" for training, "hədd", "qatmaq" for merging
- **exception-handling:** "tor" for `catch`
- **objects:** "zibilyığan" for the garbage collector, "gizli field", "imza atmaq" for implementing an interface, "qaynamaq babadan qalıb, qanımdadır", "obyektə baxılır"
- **C# advanced:** "qəbz" for a `Task`, "saxta" for a fake object, "təki su olsun, haradan olur-olsun"
- **characters:** "usta balaqədəm", "xırt-xırt", "böyükcə"
