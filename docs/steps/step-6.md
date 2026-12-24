# Step 6: practice, speaking, quiz, reactions

I have approved the characters.

## Reactions

Build the corner character from "Reactions while you answer" in the plan. Use it in practice, speaking and the normal quiz. Keep space reserved for it so it never covers the code, answer boxes or buttons, also when the phone keyboard is open. Add the on/off switch in settings.

## Practice

Before building practice, add two wrong beliefs to `src/engine`, with tests:

- `&&` is true when only one side is true
- `&&` and `||` always run the right side

Also add a `logical` puzzle topic to the generator, so these two beliefs are used. Its puzzles have lines like `bool c = a > 3 && b++ < 5;`.

- Always print the `bool` and the variable that has `++` or `--` on the right side, so guessing `True` or `False` is not enough.
- In some puzzles the right side runs, in others it is skipped.
- Compare the generated puzzles with real C#, like in step 3.

Five generated puzzles that get harder. One box per printed line. Correct: move on. Wrong: show the likely mistake, open the X-ray at that step, then give a new puzzle on the same idea.

- If the only difference is `true`/`True` or `false`/`False`, count the answer as correct and show a short note that C# prints a capital letter.
- When several beliefs match, show at most two, the ones closest to the puzzle's topic first, then open the X-ray.

## Say it out loud

One question at a time. I answer aloud, press "show answer", then pick: knew it, almost, or didn't know. No microphone. Write these for operators, in az and en:

1. what is an operator and what is an operand
2. difference between `a++` and `++a`
3. is there a difference when `a++;` or `++a;` stands alone on a line (no)
4. difference between `=` and `==`
5. what is `10 / 4` and why (2, both sides are `int`)
6. what does `%` do
7. what does `x += 3` mean
8. when do `&&` and `||` skip the right side
9. what is `2 + 3 * 4` and why (14)
10. `int a = 5; a = a++;` what is `a` now (5)

Questions 5, 9 and 10 have code answers that are typed by hand. Add a test that runs `10 / 4`, `2 + 3 * 4` and `a = a++` in `src/engine` and checks that the spoken answers say the same.

## Quiz

Ten questions: six generated "what does it print", four multiple choice. Wrong options are answers that a real wrong belief produces. Normal mode gives feedback after each question.

**Class mode** is a switch before the quiz. 15 minutes, no hints, no characters, no feedback until the end. The timer continues after a refresh. At the end, show every question with the mistake explanation.

## Comeback list

Missed questions, and spoken ones marked "didn't know", return after 1 day, then 3, then 7. A miss starts again at 1. Show "n questions are waiting" on the episode list.

After the quiz, go to a placeholder page that says "ending".

**Done when:** the whole flow works in both languages, and the comeback dates and timer are tested with a fake clock. End with the Azerbaijani sentences for me to check.
