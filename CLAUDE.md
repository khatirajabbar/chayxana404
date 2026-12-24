# chayxana404

A fun website for learning programming. Every topic is an "episode" you read and practise, original characters react while you answer, and every episode ends with a short silly cartoon scene.

Read `docs/PLAN.md` before doing anything.

## How we work

- The build is split into steps in `docs/steps/`. Do only the step I ask for, then stop.
- Tick the step off in the list below when it is finished and I have said it works.
- If something in a step is unclear or looks like a bad idea, say so before building it.
- I am learning, so keep the code simple enough that I can explain every line. Keep explanations short.
- Use the same name for the same thing everywhere.
- Tell me about bugs, risks or surprises, even if they are not part of the step.
- Ask before you publish, push or delete anything.
- Commit after each step, once I say it works.

## Rules that never change

1. Lessons are text and code. No videos, no video files, no AI-generated images, no paid services, no API keys.
2. Characters are drawn in code as SVG and animated in the browser.
3. Characters react and joke. They never explain programming.
4. In practice, speaking and the normal quiz, one small character sits in the corner and reacts. It never covers the question, code, answer box or buttons.
5. Class mode has no characters and no hints.
6. Finishing an episode always unlocks an ending, whatever the score.
7. The answer to every code question is calculated by `src/engine`, never typed by hand.
8. All text exists in Azerbaijani and English. Azerbaijani is the default. Code and C# terms stay in English.
9. Interface text is typed in lowercase. C# code keeps its real casing. Never use CSS `text-transform`, because it can break the letters i, ı, İ and I.
10. All characters are original. Never use or imitate characters from an anime, film or game. If there are screenshots in this folder, do not open, use or commit them.
11. No streaks, leaderboards or guilt messages.

## Steps

- [x] 1 project setup
- [x] 2 C# mini engine
- [x] 3 mistake finder and puzzle generator
- [ ] 4 lesson screen and the operators episode
- [ ] 5 characters
- [ ] 6 practice, speaking, quiz, reactions
- [ ] 7 endings
- [ ] 8 sharing and going online
- [ ] 9 new episode (reused after every lesson)

## Commands

- `npm install`: download the packages (once, or after `package.json` changes)
- `npm run dev`: run the site at http://localhost:5404
- `npm test`: run all tests once
- `npm run build`: check the types and build the site into `dist`
- `npm run preview`: look at the built site
