# Step 1: project setup

1. This folder already has files in it. Set up Vite with React and TypeScript here without overwriting `CLAUDE.md`, `docs/` or `.gitignore`. Name the package `chayxana404`. Run `git init` if there is no repository yet.
2. Make the folders from the plan.
3. Define the content types: `LocalizedText` as `{ az: string; en: string }`, plus `Episode`, `LessonCard`, `OralQuestion` and `QuizQuestion`. Every episode has a `language` field, `"csharp"` for now.
4. Build empty pages: episode list, episode, gallery, settings. Add a header with the az/en switch. Remember the choice.
5. Put colours, spacing and type sizes in CSS variables. Visible keyboard focus.
6. Fill in the Commands part of `CLAUDE.md`.

Do not build lessons, quizzes or characters yet.

**Done when:** the build and tests pass, and I can open the site and switch language. Then tell me how to run it and what I should look at.
