# AI Mentor Context — LinkedIn Clone Master Hub

Welcome to your permanent **AI Mentor Context** knowledge base for building a full-stack **LinkedIn Clone** (MERN + Next.js) from scratch.

Our #1 goal here is **conceptual mastery of everything we are doing—and everything we are deliberately *not* doing—and why**. Nothing should feel like magic or blind copy-pasting.

---

## 30-Second Snapshot (Where We Are Right Now)

* **Current Phase:** Phase 2 — Auth & Security (`POST /register`)
* **Immediate Action:** Restart your backend terminal (`npm run dev`), click **Send Request** twice inside [backend/api.http](../backend/api.http) (`201 Created` first, `400 Bad Request` second), and verify both `users` and `profiles` documents inside the `linkedin_clone` database on MongoDB Atlas.
* **Next Target:** Build and verify `POST /login` (verify hashed password with `bcrypt.compare`, issue random token via `node:crypto`, save to `User.token`).
* **Deferred Watch-Outs (Tracked for Phase 4):** Local Node.js is `v18.20.8` (Next.js `16.5.1` in `frontend/` will need `>= v20.9`), and `frontend/src/` currently has both `app/` and empty `pages/` folders—both are intentionally untouched until we reach Phase 4.

---

## Folder Map (What Lives in Each Section)

| Folder | Purpose | When to Open It |
| :--- | :--- | :--- |
| **[01_Project_Progress](./01_Project_Progress/roadmap-and-milestones.md)** | 6-phase roadmap, feature-to-stack architectural map, and session journal | To see the big picture, finished milestones, and future targets |
| **[02_Current_Todos](./02_Current_Todos/active-todos.md)** | Today's actionable checklist, explicit **"Not Doing Now"** parking lot, and 3-layer verification rules | At the start and end of every study session |
| **[03_Current_Task_and_Learnings](./03_Current_Task_and_Learnings/current-task-post-register.md)** | Deep conceptual walkthrough of the active task (`req`/`res` memory trace, every line's meaning, why we do it this way, and active-recall quiz) | While learning and building the current feature |
| **[04_Codebase_Line_By_Line](./04_Codebase_Line_By_Line/backend-packages-and-config.md)** | True line-by-line walkthroughs of `package.json`, `.env`, `.gitignore`, `server.js`, all 5 models, routes, controllers, and the `frontend/` audit | Whenever any existing line or config option looks unfamiliar |
| **[05_Glossary_and_Concepts](./05_Glossary_and_Concepts/glossary-a-to-z.md)** | Expanded A–Z beginner glossary + 4 focused deep-dive guides (HTTP/Middleware, Databases, Auth/Security, JS/Node) | Whenever you want to understand the core CS/web fundamentals behind the code |
| **[06_Architecture_and_Decisions](./06_Architecture_and_Decisions/doing-vs-not-doing-decisions.md)** | 12 explicit **"What We Are Doing vs. What We Are NOT Doing"** engineering trade-offs + full system blueprint | Whenever you ask *"Why did we design it this way instead of X?"* |
| **[07_Debug_and_Mistakes_Log](./07_Debug_and_Mistakes_Log/bugs-we-solved.md)** | Permanent log of every real bug we hit (`Symptom -> Root Cause -> Fix -> Prevention`) + 60-second debugging guide | When hitting an error or reviewing past mistakes |
| **[08_Mentor_Protocol_and_Pair_Workflow](./08_Mentor_Protocol_and_Pair_Workflow/mentor-rules-and-workflow.md)** | Micro-Step Protocol, pair programming rules for you & your friend, and sync instructions for updating these docs | When starting a fresh AI chat or pairing together |

---

## How to Resume Any New AI Chat Without Losing Context

Paste this exact message when starting a fresh conversation:

> "Read `AI Mentor Context/README.md`, `AI Mentor Context/01_Project_Progress/roadmap-and-milestones.md`, `AI Mentor Context/02_Current_Todos/active-todos.md`, and `AI Mentor Context/06_Architecture_and_Decisions/doing-vs-not-doing-decisions.md` first. Then continue mentoring me step-by-step following `08_Mentor_Protocol_and_Pair_Workflow/mentor-rules-and-workflow.md`."
