# Step 3: mistake finder and puzzle generator

## Mistake finder

When someone types a wrong output, find which misunderstanding causes exactly that answer. Run the same code again with one rule replaced by a common wrong belief. If the result equals the user's answer, that belief is the likely mistake. Try single beliefs first, then pairs. Never more than two.

Wrong beliefs:

- `postIgnored`: `x++` and `x--` do nothing to the variable
- `preNoSideEffect`: `++x` hands over the new value, but `x` itself does not change
- `preAsPost`: `++x` hands over the old value
- `postAsPre`: `x++` hands over the new value
- `compoundAsAssign`: `x += y` just sets `x` to `y`
- `leftToRight`: arithmetic is done left to right, ignoring precedence
- `divisionRoundsUp`: an `int` division with a remainder rounds up
- `modAsDivision`: `%` gives the result of the division

Result:

- One match: a short explanation in az and en, plus the first step where the two versions differ.
- Several matches of the same size: say it could be either, and show both.
- No match: say so honestly and open the X-ray. Never invent a reason.

Tests with programs B and C from step 2:

- C answered `5, 15` gives `preNoSideEffect`
- C answered `5, 16` gives `postIgnored` with `preNoSideEffect`
- B answered `11, 22, 22` gives `postIgnored`
- B answered `22, 0, 22` gives no match

If your result is different, show me why before you change a test.

## Puzzle generator

`generatePuzzle(seed, topic, level)`. The same seed always gives the same puzzle.

- Level 1: 3 or 4 lines. Level 2: 5 or 6 lines. Level 3: `++` and `--` inside a longer expression.
- Values stay between -99 and 99, no division by zero.
- At least one wrong belief must give a different output. Otherwise make another puzzle.
- Never use a variable twice in one expression if it also has `++` or `--` there.

**Done when:** all tests pass, including 500 seeds per level.
