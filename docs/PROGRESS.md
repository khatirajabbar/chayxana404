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
| C# fundamentals | introduction-to-csharp, csharp-syntax, variables-and-data-types, types-objects-and-instances, operators-and-expressions, control-flow-statements, methods-and-parameters, debugging, arrays-in-csharp, strings, exception-handling, collections-and-lists, enums | | the topic is complete |
| algorithms & data structures | introduction-to-algorithms, flowcharts, variables-and-operations, conditions, loops, functions-and-modular-design, introduction-to-data-structures, arrays-and-operations, linked-lists, stacks-and-queues, trees | | the topic is complete |
| introduction & daily AI | email-and-pc-setup, methodology-and-curriculum, how-ai-works, platforms-and-languages | | the topic is complete |
| Git & AI-assisted coding | introduction-to-git, branching-and-merging, ai-pair-programming | | the topic is complete |
| OOP | introduction-to-oop, classes-and-objects, constructors-and-object-lifetime, encapsulation, inheritance, polymorphism, abstraction | | the topic is complete |
| C# advanced | generics, linq, asynchronous-programming, dependency-injection | | the topic is complete |
| AI development tools | ai-coding-tools, ai-agents-mcp-and-local-models | | the topic is complete |
| LLM fundamentals | how-llms-work, prompt-engineering, limitations-and-responsible-ai, prompt-injection-and-llm-security | | the topic is complete |
| SQL & database design | databases-and-types, creating-databases-and-tables, altering-tables, constraints, querying-data, changing-data, joins, aggregating-data | | |
| Entity Framework Core | introduction-to-orm, crud-operations, relationships, migrations, queries-and-performance | | |
| AI apps with .NET | calling-an-ai-api, structured-output-and-tools, conversation-state-and-memory | | streaming-responses, multimodal-input, building-an-mcp-server (being written) |
| HTML & CSS | | how-the-web-works, backend-and-web-servers, html-basics | semantic-html, forms-and-validation, ux-and-accessibility (being written), css-basics, layouts-and-responsive-design, css-frameworks |

After these topics: floor 4 in the order of the list, DevOps, AI capstone, hiring.

## Next

A lesson gets its id in `course.ts` only after a checker that did not write it said yes to the last version.

1. AI apps with .NET: the last three being written. HTML & CSS: the first three with the checker, the next three being written.
2. Go on with the topics above in that order.

## Failed or left out

Nothing yet.
