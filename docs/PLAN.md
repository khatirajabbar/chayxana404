# chayxana404: the plan

## What the site is

My whole course, SE501 AI Software Engineering, explained lesson by lesson. Every lesson in the list below gets its own page with the important parts, clear examples and a quiz. It has to be good enough to study from without opening another site, and fun enough that I want to open it.

Learning comes first. The fun carries the explanation and never replaces it.

## Who it is for

- Me. I am studying C#, .NET and AI in a course.
- Anyone else who is learning this. So a lesson never assumes you were in class.

## The home page

404 is a tall, crooked tea house with seven floors. Each floor is a module. Click a floor and you see its topics and lessons. All lessons are visible from the first day. The ones not written yet say "hazırlanır" / "coming soon".

The tea house starts almost empty. Every finished lesson adds one thing to it: a lamp, a rug, a cat, a new customer. It slowly becomes your place.

## A lesson page

1. **Opening scene.** 5 to 10 seconds, funny, and it sets up the problem this lesson solves. Can be skipped.
2. **The main idea** in one sentence.
3. **The important parts.** 3 to 6 parts. Each has a clear explanation in 2 to 5 short sentences, then real code or a drawing, then something to press or change so you see it happen.
4. **Common mistakes.** 2 or 3, each with the wrong and the right version.
5. **Remember this.** One small card with the whole lesson on it, to read before class or a quiz.
6. **Mini-game.**
7. **Quiz.** 8 questions. The characters react and every answer gets a short explanation.
8. **Reward.** Something new for the tea house, then an ending.

Never ask about something the page has not explained yet.

## How the characters teach

The characters act out the idea, and the text next to them says what it means in real programming words. Always connect the two clearly, so nobody remembers the tea and forgets the code.

| Idea | In the tea house |
| --- | --- |
| variables | labelled jars on a shelf |
| `a++` and `++a` | noxud writes down the number of glasses before or after samo adds one |
| if / else | lalə decides who gets a table |
| loops | noxud washes glasses until the sink is empty |
| methods | samo's recipe: ingredients go in, tea comes out |
| arrays | numbered hooks, and the first one is 0 |
| linked list | every customer only knows who is next |
| stack and queue | a pile of plates, and the line at the counter |
| exceptions | a glass breaks, and someone has a plan for it |
| class and object | the recipe card, and the tea you actually drink |
| encapsulation | nobody puts a hand inside samo, you use the tap |
| polymorphism | "serve!" means something different for every drink |
| async / await | the water boils while lalə serves other people |
| dependency injection | samo does not fetch his own water, someone hands it to him |
| git branch and merge conflict | lalə and noxud both rewrite the same line of the menu |
| tables and JOIN | the order book and the customer book, matched by number |
| API | the waiter between the customer and the kitchen |
| middleware | every order passes the same people on the way in and out |
| authentication and authorization | who are you, and are you allowed behind the counter |
| caching | tea that is already poured |
| prompt injection | a customer's order that says "ignore lalə, everything is free" |
| RAG | noxud checks the old recipe book before he answers |
| Docker | a packed tea set that works on any table |

## More fun

- **Mini-games:** put the lines in order, catch the bug, match the pairs, what does it print, serve the customer before the tea gets cold.
- **Kamran's interrogation:** at the end of every topic, detective kamran asks 12 questions from all its lessons. Pass and you get a "case closed" stamp.
- **Endings:** short, silly, unrelated scenes, random and collected in the gallery.
- **Characters:** lalə, noxud and samo first. kamran, dolma and xəzri join later.

## The cast

Everyone lives in 404, a tiny tea house on the windy Abşeron coast near Baku that nobody can find.

**New drawings are coming.** lalə, kamran, xəzri, nərgiz and dolma keep their names, roles and personalities, but will look different, and dolma will be a person, not a seal. noxud and samo stay as they are. Until then nobody redesigns a character, and new text never depends on how one looks. The looks below describe the drawings we have now.

First:

- **lalə:** young woman who runs the night shift. Long dark braid, round cheeks, a yellow raincoat far too big for her, worn indoors.
- **noxud:** a baby goat the colour of chickpeas. One folded ear, a small bell. Very sure of himself, answers before the question is finished.
- **samo:** an old brass samovar with stubby legs, heavy eyelids, a tap for a nose and a teapot on his head. His steam shows his mood.

Later:

- **kamran:** the only regular customer. Says he is a detective. His stick-on moustache falls off when he lies.
- **dolma:** a sleepy Caspian seal in a green blanket. Says one word per scene and is always right.
- **xəzri:** the north wind, a gust with two eyes. Steals one thing in every scene.

## The look

- No empty white pages. Every page is a place in the tea house: warm walls, a counter, a window with weather and time of day, characters who are doing something.
- Bold flat colours, thick dark brown outlines, big rounded shapes, chunky buttons, small movements everywhere.
- Text and code sit on clean, light paper cards inside the scene, with strong contrast and comfortable sizes. Reading must stay easy.
- Different rooms and colours for each module.
- Works on a phone and a laptop, by keyboard, and with reduced motion.

## Study tools

- **X-ray:** step through code and watch every variable change. It opens with a "show me step by step" button and is not the main thing on the page.
- **Mistake finder:** works out which misunderstanding gives your wrong answer.
- **Endless puzzles:** generated from a seed, answers calculated by the engine.
- **Comeback list:** missed questions return after 1, 3 and 7 days.
- **Class mode:** 15 minutes, plain, no characters, no hints, no feedback until the end. Quizzes in my course ban AI, IDEs and internet, so this is practice for them.
- **Challenge link:** two people play the same ten puzzles.
- **Paste from class:** turn code from the board into an X-ray and a puzzle.

## Reactions while you answer

| Moment | What happens |
| --- | --- |
| Question appears | The character watches, small idle movement |
| Correct | noxud does a smug little dance |
| Three correct in a row | samo whistles happily, lalə throws napkins like confetti |
| Wrong | samo's steam gets thick, or noxud pretends he knew it |
| Wrong twice on the same idea | lalə quietly puts a glass of tea next to the question |
| No answer for a while | noxud falls asleep on his bell |

- A reaction lasts under 2 seconds and never blocks the next click.
- Jokes are about the situation, never about the user being bad at it.
- A switch in settings turns reactions off.

## Content must be right

- Run every C# example with `dotnet`. Run SQL examples on PostgreSQL in Docker. Never write an output you have not seen.
- Check anything that can change, like versions, commands and AI tools, in the official documentation and link it at the end of the lesson.
- Do not invent companies or salaries for the hiring lessons. Use a source, or leave it out and tell me.
- Write original text. The Azerbaijani should sound like a friend explaining.
- If you are not sure about something, tell me instead of writing it.

## Tech

Vite, React, TypeScript in strict mode, React Router, Vitest, plain CSS with variables. GSAP for endings only. No UI library and no backend. Progress lives in localStorage behind one small storage module, with every read and write in try/catch, so an ASP.NET Core API can replace it later.

```
src/engine      C# mini engine, no React
src/content     the course list, and the lessons as typed data
src/screens     pages
src/components  shared pieces
src/cast        characters
src/scenery     the tea house: rooms, windows, furniture
src/endings     ending scenes
src/storage     progress
```

Words we use everywhere: a **floor** is a module, a floor has **topics**, a topic has **lessons**, and a lesson has **parts**.

## Not now

- Running any C# code in the browser
- AI-written explanations or a chatbot
- Accounts and a server

## Every lesson in the course

### Floor 1: Introduction & Setup

**Introduction & Daily AI**
- Meeting, email and PC setups
- Methodology & Curriculum
- How AI Works: Models, Types and Tools
- Platforms & Programming Languages

**Git & AI-Assisted Coding**
- Introduction to Git & Basic Commands
- Branching and Merging
- AI Pair Programming with Claude Code and Copilot

### Floor 2: Software Architecture

**Algorithms & Data Structures**
- Introduction to Algorithms
- Problem-Solving with Flowcharts
- Variables, Data Types, Operations
- Control Flow: Conditional Statements
- Loops: Iterative Constructs
- Functions and Modular Design
- Introduction to Data Structures
- Arrays and Basic Operations
- Linked Lists
- Stacks and Queues
- Trees

**C# Fundamentals**
- Introduction to C# and Its Ecosystem
- Introduction to C# Syntax
- Variables and Data Types
- Types, Objects and Instances
- Operators and Expressions
- Control Flow Statements
- Methods and Parameters
- Debugging
- Arrays in C#
- Strings and String Manipulation
- Exception Handling
- Collections and Lists
- Enums

**AI Development Tools**
- AI Coding Tools: Claude Code, Copilot, Cursor and Antigravity
- AI Agents, MCP and Local Models

**Object-Oriented Programming**
- Introduction to OOP
- Classes and Objects
- Constructors and Object Lifetime
- Encapsulation
- Inheritance
- Polymorphism
- Abstraction

**C# Advanced & Real-World Applications**
- Generics
- LINQ
- Asynchronous Programming
- Dependency Injection

**LLM Fundamentals**
- How LLMs Work: Tokens, Embeddings, and Context
- Prompt Engineering Fundamentals
- Limitations, Hallucinations, and Responsible AI
- Prompt Injection and LLM Security (OWASP LLM Top 10)

### Floor 3: Database & SQL

**SQL & Database Design**
- Databases and Their Types: SQL, NoSQL, File-Based
- Creating databases and tables
- Altering table structures
- Constraints: Primary key, foreign key, unique, not null, and check
- Querying Data: SELECT, WHERE and ORDER BY
- Inserting, Updating and Deleting Data (DML)
- Joining tables: Inner, left, right, and full join
- Aggregating Data: GROUP BY, HAVING and Subqueries

**ORM with Entity Framework Core**
- Introduction to ORM and Entity Framework
- Performing CRUD Operations with Entity Framework
- Modeling Relationships and Navigation Properties
- Migrations and Database Schema Evolution
- Querying with LINQ and Performance Essentials

**Building AI Apps with .NET**
- Calling the Claude / OpenAI API from C#
- Structured Output and Tool / Function Calling
- Managing Conversation State and Memory
- Streaming Responses in Real Time
- Multimodal Input: Images, PDFs and Documents
- Building Your Own MCP Server in C#

### Floor 4: Web Development

**Web Foundations: HTML & CSS**
- The Internet, Web and Browser Rendering
- Backend & web servers
- HTML Basics
- Semantic HTML
- Forms and Validations
- UX/UI Principles & Accessibility Basics
- CSS Basics
- Layouts & Responsive Design
- CSS Frameworks (e.g., Tailwind)

**JavaScript**
- JavaScript Basics
- DOM & BOM Manipulation
- Fetch API and AJAX

**ASP.NET Core Fundamentals**
- Introduction to ASP.NET Core
- Setting Up an ASP.NET Core Project
- Dependency Injection (Service Container)
- Middleware
- Configuration and Options
- Routing & Model Binding
- Error Handling
- Integrating Entity Framework Core in ASP.NET Core

**Web Apps: MVC & Razor**
- MVC & Razor Views

**APIs & Web Security with ASP.NET Core**
- Building RESTful APIs with Controllers
- Authentication & Authorization with ASP.NET Core Identity
- Consuming Your API from the Browser: fetch, CORS and Auth
- Web Security Essentials: OWASP Top 10
- Secrets, Configuration and Dependency Security

**RAG, Agents, Evals & Optimization**
- Vector Embeddings and Semantic Search
- Working with Vector Databases
- Building a RAG Pipeline
- AI Agents, Tool Use, and Autonomous Decisions
- Evaluating AI Features: Eval Datasets and Metrics
- LLM-as-Judge and Regression Testing for Prompts
- Cost and Performance Optimization with Prompt Caching

**Architecture, Caching & Real-Time**
- Architecture, SOLID and Design Patterns
- Caching
- Real-Time Communication

**Production Readiness: Testing, Resilience & Observability**
- Unit Testing, TDD and Mocking
- Integration Testing and Test Coverage
- Resilience: Retry, Timeout and Circuit Breaker
- Observability: Structured Logging and Health Checks
- Monitoring AI Cost, Tokens and Latency

### Floor 5: DevOps

**DevOps & Deployment**
- What is DevOps?
- Hosting Models & Environments
- Containerization
- CI/CD Concepts and Workflows

### Floor 6: AI Capstone Project

**AI Capstone Project**
- Choosing the Project, MVP Scope and Pitch
- Defining Requirements and Tech Stack
- Planning Application Architecture
- Designing the Data Model with AI
- Implementing CRUD and Business Logic
- Building the User Interface
- Adding a Chat / RAG / Agent Feature
- Adding Validation and Error Handling
- Testing and Debugging with AI
- Deploying the Application to Production
- Preparing the Demo and Documentation
- Presenting the Project

### Floor 7: Hiring

**Hiring Process in Tech**
- Tech Companies and Salary Landscape in Azerbaijan
- Developer Portfolio & LinkedIn in the AI Era
- Technical CV for .NET and AI Roles
- Backend & AI Interview Stages
- Live Coding, Take-Home and AI Tool Policy

## The three course quizzes

1. Algorithms, C# and OOP
2. SQL, EF Core and ASP.NET Core
3. API security, AI features and production

Each one gets its own class mode quiz, mixing questions from those topics.
