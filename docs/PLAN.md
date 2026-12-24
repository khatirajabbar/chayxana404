# chayxana404: the plan

## Who it is for

- Me. I am studying C# and .NET in a weekend course.
- My brother, a first-year university student. We don't know his programming language yet, so content must not assume everything is C#.

## The idea

Sites like W3Schools are fine but not fun to spend time on. Some anime episodes end with short, silly, unrelated scenes, and you stay just to see them. This site does the same for studying.

- You read short lessons and really learn the important parts.
- Characters keep you company while you answer questions.
- A random ending is waiting when you finish.

## One episode, about 15 minutes

1. **Cold open.** A short piece of code: what does it print? Guess before any explanation.
2. **Lesson.** 4 to 6 short cards to read. One idea and one piece of code each.
3. **Practice.** 5 puzzles. A wrong answer gets an explanation of that exact mistake.
4. **Say it out loud.** Questions like a teacher asks in class.
5. **Quiz.** 10 questions, normal or class mode.
6. **Ending.** A 12 to 20 second scene, then back to the episode list.

## Study tools

- **X-ray:** step through code and watch every variable change.
- **Mistake finder:** works out which misunderstanding gives your wrong answer.
- **Endless puzzles:** generated from a seed, answers calculated by the engine.
- **Comeback list:** missed questions return after 1, 3 and 7 days.
- **Class mode:** 15 minutes, no hints, no characters, no feedback until the end. Quizzes in my course ban AI, IDEs and internet, so this is practice for them.
- **Challenge link:** two people play the same ten puzzles.
- **Paste from class:** turn code from the board into an X-ray and a puzzle.

## Look

- Study screens: white, a lot of empty space, small lowercase text, one accent colour, monospace code. The character in the corner is the only colourful thing.
- Endings: full screen, bright flat colours.
- Works on a phone (375px) and a laptop (1280px), with the keyboard, and with reduced motion.

## The cast

Everyone lives in 404, a tiny tea house on the windy Abşeron coast near Baku that nobody can find.

First version:

- **lalə:** young woman who runs the night shift. Long dark braid, round cheeks, a yellow raincoat far too big for her, worn indoors.
- **noxud:** a baby goat the colour of chickpeas. One folded ear, a small bell. Very sure of himself, answers before the question is finished.
- **samo:** an old brass samovar with stubby legs, heavy eyelids, a tap for a nose and a teapot on his head. His steam shows his mood.

Later:

- **kamran:** the only regular customer. Says he is a detective. His stick-on moustache falls off when he lies.
- **dolma:** a sleepy Caspian seal in a green blanket. Says one word per scene and is always right.
- **xəzri:** the north wind, a gust with two eyes. Steals one thing in every scene.

## Reactions while you answer

| Moment | What happens |
| --- | --- |
| Question appears | The character watches, small idle movement |
| Correct | noxud does a smug little dance |
| Three correct in a row | samo whistles happily, lalə throws napkins like confetti |
| Wrong | samo's steam gets thick, or noxud pretends he knew it |
| Wrong twice on the same idea | lalə quietly puts a glass of tea next to the question |
| No answer for a while | noxud falls asleep on his bell |

- One character at a time, in the bottom corner, about 96px on a phone and 140px on a laptop.
- A reaction lasts under 2 seconds and never blocks the next click.
- Jokes are about the situation, never about the user being bad at it.
- A switch in settings turns reactions off.

## Tech

Vite, React, TypeScript in strict mode, React Router, Vitest, plain CSS with variables. GSAP for endings only. No UI library and no backend. Progress lives in localStorage behind one small storage module, with every read and write in try/catch, so an ASP.NET Core API can replace it later.

```
src/engine      C# mini engine, no React
src/content     episodes as typed data, one folder per language, starting with csharp
src/screens     pages
src/components  shared pieces
src/cast        characters and reactions
src/endings     ending scenes
src/storage     progress
```

## Growing with the course

New episodes follow my lessons: algorithms, C# fundamentals, OOP, advanced C#, SQL and EF Core, web, ASP.NET Core, DevOps. Later the site can use what I learn: PostgreSQL for progress, accounts, live duels with SignalR. None of that belongs in the first version.

## Not now

- Running any C# code in the browser
- AI-written explanations or a chatbot
- Accounts and a server
