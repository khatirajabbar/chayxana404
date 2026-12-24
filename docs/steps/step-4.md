# Step 4: the new look and one real lesson

## Part A

1. **Home page:** the crooked tea house with all seven floors, and every lesson from the plan. Click a floor and you see its topics and lessons. Lessons that are not written yet say "hazırlanır" / "coming soon".
2. **Characters:** draw lalə, noxud and samo as React SVG components in `src/cast`. Their descriptions are in the plan.
   - Simple rounded shapes, big heads, small bodies, thick dark brown outlines, flat colours with one shadow tone. Do not base any of them on an existing character.
   - Moods, a mouth that can talk, and a small idle movement that is off with reduced motion.
   - samo's steam shows his mood: thin when calm, thick when annoyed.
3. **One lesson, only the beginning:** the opening scene and the first important part of "Operators and Expressions".

Take screenshots, look at them critically and improve them. If a page still looks like a normal document with a character added, it is not finished.

**Then stop and show me.** I have to like it before you continue.

## Part B, after my yes

Finish the "Operators and Expressions" lesson, all eight parts of the page.

- Reuse the good explanations from the six old cards in `src/content/csharp/operators.ts`.
- Remove the cold open and the old episode pages.
- The mini-game and the ending are simple first versions here. Steps 5 and 6 build the rest.

Before building the mini-game and the quiz, add two wrong beliefs to `src/engine`, with tests:

- `&&` is true when only one side is true
- `&&` and `||` always run the right side

Also add a `logical` puzzle topic to the generator, so these two beliefs are used. Its puzzles have lines like `bool c = a > 3 && b++ < 5;`.

- Always print the `bool` and the variable that has `++` or `--` on the right side, so guessing `True` or `False` is not enough.
- In some puzzles the right side runs, in others it is skipped.
- Compare the generated puzzles with real C#, like in step 3.

The quiz has 8 questions and every answer gets a short explanation. Wrong options are answers that a real wrong belief produces.

- If the only difference is `true`/`True` or `false`/`False`, count the answer as correct and show a short note that C# prints a capital letter.
- When several beliefs match, show at most two, the ones closest to the puzzle's topic first, then offer the X-ray.
- Any answer that is typed by hand in the text, like `10 / 4`, `2 + 3 * 4` or `a = a++`, gets a test that compares it with `src/engine`.

**Done when:** I can study the whole lesson in both languages, from the opening scene to the reward. End with the Azerbaijani sentences for me to check.
