# How to write a lesson

For whoever writes the lessons, person or agent. Read `CLAUDE.md`, `docs/PLAN.md` and `src/content/types.ts` first. The model is `src/content/csharp-fundamentals/operators-and-expressions/lesson.tsx`.

## Where things go

- One lesson is one folder: `src/content/<topic id>/<lesson id>/`, with `lesson.tsx` that exports `lesson: Lesson`, and `pictures.tsx` for its drawings. The topic ids are in `src/content/course.ts`.
- The lesson id is the English title in short, with dashes. No two lessons in the course have the same id.
- Only write inside the folder of the lesson. The shared code, the course list, the docs and git belong to the lead. If something shared is missing, say so in the report.

## What makes it good

- The reader has never programmed before this course and was not in class. Explain every new word the first time, in one short sentence.
- 3 to 6 parts. Each one explains ONE idea in 2 to 5 short sentences: what it is, why anyone needs it, what surprises people. Nothing that only fills the page.
- Every part has 2 to 4 choices. A choice changes something real in the code, so the reader sees cause and effect. The last one is often the surprising one: the edge case, or the error.
- The character acts out the same thing the code does. `says` is the joke, `meaning` says it again in real programming words. Never let the tea replace the explanation.
- Variable names in the examples come from the tea house (`glasses`, `sugar`, `orders`), in English.
- 2 or 3 common mistakes that beginners really make, with the real error message or the real wrong output.
- "Remember this" is enough to read before class: 4 to 7 lines.
- 8 quiz questions with ids. They only ask what the page has explained, but with new code, not with the same example. Mix `output` and `choice`. Every wrong option is what somebody with a real misunderstanding would say. The first option is the correct one. Options have about the same length, so the longest one does not give it away.
- 3 or 4 more questions for kamran: "what is", "why", "what is the difference", like an oral exam.
- Lessons feel different from each other. Change who is in the scene, what goes wrong, who acts out the parts, and the kind of mini-game: `order`, `bug`, `pairs`, `serve`, or `prints` for int code.
- If another lesson owns an idea, say it in one sentence and name that lesson. Don't explain it twice.

## The opening scene

- 5 to 12 seconds, 4 to 6 shots, one line per shot, at most about 45 letters. It is funny, and it shows the problem that this lesson solves. One shot can be silent.
- `Props` stand on the counter. The counter goes from y = 455 to 495, things stand on about y = 490, and a phone only shows x from -190 to 190. The character on the left is around x = -125, the one behind the counter around 0, the one on the right around 125. Props never cover a face.

## The characters will look different

lalə, kamran, xəzri, nərgiz and dolma get new drawings later, and dolma will be a person. So:

- Nothing you write may depend on how a character looks: no moustache, raincoat, headphones, scarf, hair, blanket, seal or fish. This holds for text, jokes, class names in code and props.
- Use who they are instead: dolma is sleepy and says one word, kamran suspects everybody, xəzri is the wind and takes things away.
- `pictures.tsx` never draws a character or a part of one. Characters come only from `src/cast`, through `Actor` or `Character`.

## Pictures

- A `Picture` is drawn in a box from 0 0 to 340 240, and things stand on y = 236. Use `src/scenery/props.tsx` (`Jar`, `Note`, `Crate`, `Plate`, `Arrow`, `Sign`) and `TeaGlass`. Draw your own small things when the idea needs them. Text in a picture is code or numbers, because it is not translated.

## Code

- C# that `src/engine` can run (int, bool, operators, `Console.WriteLine`): `prints: 'engine'`.
- Everything else: `prints` is the text that really came out. Run it first, then copy it. Compile errors look like `error CS0029: Cannot implicitly...`, exceptions like `Unhandled exception. System.DivideByZeroException: Attempted to divide by zero.`
- `LESSON=<id> npm run check:examples` runs every typed output again: C# as a single file with `dotnet run`, SQL with `psql` in Docker (`setup` holds the tables), JavaScript with Node.
- An example has at most about 12 lines, and lines of at most 44 letters, so it fits on a phone. It has no `using` lines that C# adds by itself.
- Code that is only a piece has no `prints`. Code that runs but prints nothing has `prints: ''`.
- Numbers print with a point here. On a computer with Azerbaijani settings C# prints `3,5`. Mention it once, where `double` is explained.

## What the checker found in the first lesson

- A word asked in the quiz ("operand") that no part had explained.
- A character scene with a wrong model of the code: "write first, then add" is not what `a++` does. Check the scene against a strange case too.
- Two variables drawn for one variable, or a picture with other numbers than the code.
- Variable names that make a second option right: `table` does not say if it is free, `tableFree` does.
- A rule that is only nearly true, like a list that leaves something out.
- Azerbaijani: code needs an ending or a verb that works without one. "`11 / 4` 2 verir", not "`11 / 4` nəticəsi 2 olur".

## What the checker found in the next sixteen

- The quiz asks about something that only a choice explains. A reader can skip a choice, so the text of the part has to say it too.
- New syntax without a sentence about it: `out int age`, several parameters, a skipped optional one.
- An opening scene that contradicts the lesson.
- "Only" and "always" that are not literally true: `break` also leaves a `switch`.
- "Place 7" and "the 7th" are different when counting starts at 0.
- Something the student has to install or import, and nobody says so.
- Text in a picture smaller than 17 units. On a phone nobody can read it.
- Azerbaijani: bookish forms ("var ikən"), "nə ... nə də" with the wrong verb, and quotes around hə and yox where they simply answer.

## What the checker found in the object lessons

- Never explain an option by its place ("the second answer is…"): the options are shuffled. Name the thing itself.
- Always `{ }` around `if` and `else`, and `new List<string> { … }` for a list with values, like the first lessons teach it.
- Every new word for the reader is explained once, also small ones like "member".
- If the answer depends on what comes after the code (the garbage collector does), show that line too.
- Lines of code up to about 45 characters. Leave out methods that are never called.

## Long C# files

A program with packages or many classes: `code` holds only the lines this example is about, `before` and `after` the rest of the file. The page folds the rest under "the whole file", and the whole file runs. Anything new to the reader belongs in `code`.

## HTML and CSS

`showsPage: true` shows the real page that the browser makes from `before + code + after`, below the code. For CSS, `before` is `<style>` and `after` closes it and holds the HTML. No script runs in this page. It is as wide as the card, so a phone shows a narrow page. No pictures or files from the internet in it: a drawing goes into `files`, as `{ 'tea.svg': '<svg …>' }`. Links to a place on the page (`#jam`) work, other links do nothing. `widths: [320, 700]` adds buttons that make the page that wide, for media queries and layouts; what doesn't fit into the card is shown smaller, so use large text there. A `<title>` appears as a tab. `outputTitle` replaces the word "printed" above an output that something else wrote, like a server.

## JavaScript

Plain JavaScript is `language: 'javascript'` with typed `prints`, and `check:examples` runs `before + code + after` with Node. For a real page use `runsPage: true`: the scripts run, buttons work, and everything from `console.log`, `console.warn`, `console.error` and uncaught errors appears in a console below the page, so nothing is typed. `before` holds the HTML and `<script>`, `after` closes it. `fetch('menu.json')` gets the text from `files`, a missing name gives a real 404 and an address with `://` fails, because there is no server: the lesson says so. The page is closed, so `alert`, `confirm`, `prompt`, `localStorage` and cookies don't work in it.

## What the checker found in the first web lessons

- A quiz, game or kamran question about something that only one choice button explains. Most readers don't press every button, so it has to be in the paragraphs.
- "below" for a page or an output that stands beside the text on a laptop. Say "on the small page".
- "the docs say" for more than they say, or one company's advice as a rule for everybody.
- Too absolute: "nobody can read it", "only elements make a new line". Say what is really true.
- A picture that breaks the rule its lesson teaches, like pale text in the lesson about contrast.

## Facts

- Versions, commands, prices and AI tools change. Check them in the official documentation today, and put the page in `links`. Never write from memory.
- Not sure? Leave it out and say so in the report.

## Language

- Both languages say the same. Azerbaijani is the original: it sounds like a friend explaining across a table, says "sən", and is never a word for word translation.
- Everything in lowercase, except code and names like SQL, JSON and DevOps. Start no sentence with a capital letter. Code and technical terms stay in English, with a dash before the ending: `array-lər`, `method-u`. Code stands between backticks.
- The ending follows how the word sounds: `false`-dur, 6-dır, 3-dür, `int`-dir.
- Jokes are about the situation, never about the reader. Never "asandır", "sadəcə", "it's easy" about something a beginner may find hard.
