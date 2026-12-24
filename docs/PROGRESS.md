# Progress

A new session must be able to continue from this file alone. The order of work is the list of stages below.

## Stages

- [x] 1 save part A
- [ ] 2 new characters. lalə is chosen (the one with the crooked fringe and the plait behind her) and redrawn after a critic. The other six are being drawn in the same style.
- [x] 3 finish "Operators and Expressions". The checker found 24 things and they are all fixed.
- [ ] 4 the fun system: everything is built and tested, only the new characters are missing
- [ ] 5 endings: the player, the gallery and three endings work. They still show the old drawings.
- [ ] 6 the lessons

## How a lesson is made

The rules for writers are in `docs/WRITING.md`.

- One folder: `src/content/<topic id>/<lesson id>/lesson.tsx`, which exports `lesson`. The shapes are in `src/content/types.ts`, and "Operators and Expressions" is the model.
- `src/content/course.ts` is the list. A lesson shows up on the site when it has an `id` there. Give it one only after the checker passed it.
- `src/content/lessons.test.ts` checks the rules for every lesson.
- `npm run check:examples` runs every typed output again with `dotnet`, PostgreSQL (Docker) or Node.

## Failed or left out

Nothing yet.
