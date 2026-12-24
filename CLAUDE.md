# chayxana404

My whole course, SE501 AI Software Engineering, explained lesson by lesson inside a crooked tea house called 404. Original characters act out every idea, and every lesson ends with a reward and a short silly scene.

Learning comes first. The fun carries the explanation and never replaces it.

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

1. Text, code and drawings. No videos, no video files, no AI-generated images, no paid services, no API keys.
2. Characters and scenery are drawn in code as SVG and animated in the browser.
3. The characters act out the idea, and the text next to them says what it means in real programming words. Always connect the two.
4. No empty white pages. Every page is a place in the tea house. Text and code sit on light paper cards with strong contrast, and nothing ever covers them, the answer boxes or the buttons.
5. Class mode has no characters, no hints and no feedback until the end.
6. Finishing a lesson always gives a reward and an ending, whatever the score.
7. Never write an output you have not seen. `src/engine` calculates the answer to every C# question it can run. Run every other C# example with `dotnet`, and SQL on PostgreSQL in Docker.
8. All text exists in Azerbaijani and English. Azerbaijani is the default. Code and technical terms stay in English.
9. Interface text is typed in lowercase. C# code and names like SQL keep their real casing. Never use CSS `text-transform`, because it can break the letters i, ı, İ and I.
10. All characters are original. Never use or imitate characters from an anime, film or game. If there are screenshots in this folder, do not open, use or commit them.
11. No streaks, leaderboards or guilt messages.
12. Never ask about something the page has not explained yet.
13. Write original text. If you are not sure about something, tell me instead of writing it.
14. Everything works on a phone and a laptop, by keyboard, and with reduced motion.

## Steps

- [x] 1 project setup
- [x] 2 C# mini engine
- [x] 3 mistake finder and puzzle generator
- [x] 4 the new look and one real lesson (part A, then part B after my yes)
- [x] 5 the fun system
- [x] 6 endings
- [ ] 7 write the lessons, one topic at a time (reused for every topic)
- [ ] 8 sharing and going online

## Commands

- `npm install`: download the packages (once, or after `package.json` changes)
- `npm run dev`: run the site at http://localhost:5404
- `npm test`: run all tests once
- `npm run check:examples`: run the typed examples of all lessons for real (`LESSON=<id>` for one). Needs `dotnet`, Node and Docker
- `npm run build`: check the types and build the site into `dist`
- `npm run preview`: look at the built site
