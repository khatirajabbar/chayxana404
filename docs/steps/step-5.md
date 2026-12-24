# Step 5: the fun system

## Mini-games

Put the lines in order, catch the bug, match the pairs, what does it print, serve the customer before the tea gets cold. Each one takes its content from the lesson, so a new lesson only needs data.

"What does it print" uses the puzzle generator. One box per printed line. Correct: move on. Wrong: show the likely mistake, offer the X-ray at that step, then give a new puzzle on the same idea.

## Kamran's interrogation

Draw kamran first and show me. At the end of every topic he asks 12 questions from all its lessons. Pass and you get a "case closed" stamp.

Good questions for operators, from the old plan:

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

Questions 5, 9 and 10 have code answers. Add a test that runs them in `src/engine` and checks that the answers say the same.

## The tea house fills up

It starts almost empty. Every finished lesson adds one thing: a lamp, a rug, a cat, a new customer. Finishing always gives the reward, whatever the score.

## Reactions

Build the table "Reactions while you answer" from the plan. Characters never cover the text, code, answer boxes or buttons, also when the phone keyboard is open. Add the on/off switch in settings.

## Comeback list

Missed questions return after 1 day, then 3, then 7. A miss starts again at 1. The home page shows how many questions are waiting.

## Class mode

A switch before the quiz. 15 minutes, plain, no characters, no hints, no feedback until the end. The timer continues after a refresh. At the end, show every question with its explanation.

## Saved progress

Finished lessons, stamps, tea house things and the comeback list are saved and survive a refresh.

**Done when:** everything works in both languages, and the comeback dates and timer are tested with a fake clock. End with the Azerbaijani sentences for me to check.
