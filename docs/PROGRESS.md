# Progress

A new session must be able to continue from this file alone. The order of work is the list of stages below.

## Stages

- [x] 1 save part A
- [x] 2 new characters: seven, in nine moods each, after three critics for lalə. `docs/cast.png` shows them together.
- [x] 3 finish "Operators and Expressions". The checker found 24 things and they are all fixed.
- [x] 4 the fun system
- [x] 5 endings: the player, the gallery and three endings
- [ ] 6 the lessons

## How a lesson is made

The rules for writers are in `docs/WRITING.md`.

- One folder: `src/content/<topic id>/<lesson id>/lesson.tsx`, which exports `lesson`. The shapes are in `src/content/types.ts`, and "Operators and Expressions" is the model.
- `src/content/course.ts` is the list. A lesson shows up on the site when it has an `id` there. Give it one only after the checker passed it.
- On the dev server, `/preview/<topic id>/<lesson id>` opens a lesson that is not in the list yet.
- `src/content/lessons.test.ts` checks the rules for every lesson.
- `npm run check:examples` runs every typed output again with `dotnet`, PostgreSQL (Docker) or Node.

## Where the lessons are

Steps for every lesson: written, checked by somebody else, fixed, checked again, id in `course.ts`, commit.

| topic | live | written, being checked | still to write |
| --- | --- | --- | --- |
| C# fundamentals | introduction-to-csharp, csharp-syntax, variables-and-data-types, types-objects-and-instances, operators-and-expressions, control-flow-statements, methods-and-parameters, debugging, arrays-in-csharp | strings, exception-handling, collections-and-lists, enums (written, NOT checked, only on the computer, not in git) | |
| algorithms & data structures | introduction-to-algorithms, flowcharts, variables-and-operations, conditions, loops, functions-and-modular-design, introduction-to-data-structures, arrays-and-operations, linked-lists, stacks-and-queues, trees | | the topic is complete |
| introduction & daily AI | | | email-and-pc-setup (started, not in git), methodology-and-curriculum, how-ai-works, platforms-and-languages |

After these topics: Git & AI-assisted coding, OOP, C# advanced, AI development tools, LLM fundamentals, SQL, EF Core, AI apps with .NET, floor 4 in the order of the list, DevOps, AI capstone, hiring.

## Next

The usage limit stopped the night here, and no agent is running.

1. Let a checker that did not write them read the four C# lessons. Fix what it finds, give them their ids in `course.ts`, run all checks, commit.
2. Write the introduction & daily AI topic, starting with the folder that is there.
3. Go on with the topics above in that order.

## Failed or left out

Nothing yet.
