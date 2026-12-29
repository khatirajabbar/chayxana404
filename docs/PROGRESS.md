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
| AI apps with .NET | calling-an-ai-api, structured-output-and-tools, conversation-state-and-memory, streaming-responses, multimodal-input, building-an-mcp-server | | the topic is complete |
| HTML & CSS | how-the-web-works, backend-and-web-servers, html-basics, semantic-html, forms-and-validation, ux-and-accessibility, css-basics, layouts-and-responsive-design, css-frameworks | | the topic is complete |
| JavaScript | javascript-basics, dom-and-bom, fetch-api-and-ajax | | the topic is complete |
| ASP.NET Core | introduction-to-aspnet-core, setting-up-a-project, service-container, middleware, configuration-and-options, routing-and-model-binding, error-handling, entity-framework-core-in-aspnet-core | | the topic is complete |
| RAG, agents & evals | vector-embeddings-and-semantic-search, vector-databases, building-a-rag-pipeline, ai-agents-and-tool-use, evaluating-ai-features, llm-as-judge-and-regression-tests, prompt-caching-and-cost | | the topic is complete |
| MVC & Razor | mvc-and-razor-views | | the topic is complete |
| APIs & web security | restful-apis-with-controllers, authentication-and-authorization-with-identity, calling-your-api-from-the-browser, owasp-top-10, secrets-and-dependency-security | | the topic is complete |
| Production readiness | unit-testing-tdd-and-mocking, integration-testing-and-test-coverage, resilience, logging-and-health-checks, monitoring-ai-cost-tokens-and-latency | | the topic is complete |
| DevOps & deployment | what-is-devops, hosting-models-and-environments, containerization, ci-cd | | the topic is complete |
| AI capstone project | choosing-the-project, requirements-and-tech-stack, planning-the-architecture, designing-the-data-model | | lessons 5 to 12 |
| Hiring process in tech | tech-companies-and-salaries, developer-portfolio-and-linkedin, technical-cv, interview-stages, live-coding-and-take-home | | the topic is complete. Look at the wages and tax rules again every January |
| architecture, caching & real-time | architecture-solid-and-design-patterns, caching, real-time-communication | | the topic is complete |

After these topics: floor 4 in the order of the list, DevOps, AI capstone, hiring.

## Next

A lesson gets its id in `course.ts` only after a checker that did not write it said yes to the last version.

1. With the checker: capstone lessons 5 to 8 (crud-and-business-logic, user-interface, ai-feature, validation-and-error-handling). Being written: capstone lessons 9 to 12, the last ones. All capstone lessons use one example project, `Doorman`: guests see the menu, ask an AI about it and book a table.
2. Go on with the topics above in that order.

## Lines to change with the new drawings

lalə, kamran, xəzri, nərgiz and dolma will get new drawings, and dolma will be a person, not a seal. All drawings are in `src/cast`, one file for each character, and the rest of the site uses them only through `Character.tsx` and `Actor.tsx`. To swap one, replace its file. If its shape changes, change its line in `sizes.ts` too, and its animations in `cast.css`.

These finished lines depend on the old looks. Don't change them before the drawings are there. All are in `lesson.tsx` in `src/content`.

| Lesson | Line | About | Text |
|---|---|---|---|
| `ai-development-tools/ai-coding-tools` | 147 | kamran’s moustache | “adını dəyişib! bığ da taxıb!” / “it changed its name! and wears a moustache!” |
| `entity-framework-core/migrations` | 302 | kamran’s moustache | “bu, Price-dır! saxta bığ taxıb!” / “that’s Price! wearing a fake moustache!” |
| `sql-and-database-design/databases-and-types` | 168 | dolma’s blanket | “dolmanın database-i yorğanının cibindədir” / “dolma keeps a database in the pocket of the blanket” |
| `sql-and-database-design/creating-databases-and-tables` | 216 | nərgiz’s headphones | “bir, iki. qulaqlığı çıxarmadan.” / “one, two. without taking off my headphones.” |
| `object-oriented-programming/inheritance` | 530 | nərgiz’s headphones | “qulaqlığımdan heç kim miras almasın” / “nobody may inherit from my headphones”, and the answers with `class Headphones` |
| `object-oriented-programming/inheritance` | 529 | kamran’s coat | “paltomun cibi var” / “my coat has a pocket”, and the answers with `class Coat` |
| `algorithms-and-data-structures/arrays-and-operations` | 22 | kamran’s coat | “paltom birinci asılqandadır” / “my coat is on the first hook” |
| `algorithms-and-data-structures/arrays-and-operations` | 30 | xəzri’s sweater | “bu, xəzrinin köynəyidir!” / “it is xəzri’s sweater!”; check the picture of the hooks too |
| `csharp-fundamentals/arrays-in-csharp` | 82 | lalə’s coat | “lalənin paltosu!” / “lalə’s coat!”; fine if lalə still has one |
| `csharp-fundamentals/arrays-in-csharp` | 93 | dolma’s coat | “dolmanınkını asdım!” / “hung up dolma’s!”; fine if dolma has one |
| `object-oriented-programming/polymorphism` | 84, 119, 122, 124, 125, 133, 135, 136, 154, 155, 175, 176, 178, 179, 187, 189, 190, 197, 198, 200, 201, 209, 242, 245 | dolma is a seal | the class `Seal`, its answer `arf` and the seal in the text. Also `pictures.tsx`, lines 78, 81, 103, 109, 113, 114, 118, 138. The code changes, so run its examples again |

Not on the list: xəzri as the wind (“üfürür”, “uçurdum”, class `Wind`), because that is the role. If xəzri will not be a wind any more, many more lines change.

The looks in the cast part of `docs/PLAN.md` and the picture `docs/cast.png` have to be renewed as well.

## Failed or left out

Nothing yet.
