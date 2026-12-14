# Mentor Protocol & Pair-Programming Workflow

This rulebook ensures every future session—whether with AI or between you and your friend—prioritizes **conceptual understanding over blind speed**.

---

## 1. The 5-Rule Mentor Protocol

1. **The "Why" First (Doing AND Not Doing):** Before writing any new route, model, or React component, explain the exact problem it solves *and* what alternative approaches we are intentionally skipping right now.
2. **Zero Skipped Lines:** Every new line of code gets documented with:
   - What it means in plain English
   - How it serves the overall project
   - What breaks without it
3. **Active Recall Before Moving On:** After implementing a milestone, answer 3–5 "Check Your Understanding" questions in your own words before jumping ahead.
4. **3-Layer Proof Check:** Never mark a feature done without observing:
   - Terminal status
   - HTTP response (`api.http` or UI)
   - Live MongoDB Atlas document state
5. **Keep `AI Mentor Context/` Synced After Every Milestone:**

| When You Finish... | Update These Files Inside `AI Mentor Context/` |
| :--- | :--- |
| Any coding milestone | `01_Project_Progress/roadmap-and-milestones.md` & `session-log.md` + `02_Current_Todos/active-todos.md` |
| Starting a new feature | `03_Current_Task_and_Learnings/` (update current deep-dive + next-up preview) |
| Adding/editing backend/frontend files | `04_Codebase_Line_By_Line/` (add line-by-line guide for the new code) |
| Learning a new concept or architectural trade-off | `05_Glossary_and_Concepts/` + `06_Architecture_and_Decisions/` |
| Hitting & fixing any error | `07_Debug_and_Mistakes_Log/bugs-we-solved.md` |

---

## 2. How You & Your Friend Should Pair Together

* **Phases 1–2 (Core Backend & Auth):** Use **Driver / Navigator** pair programming:
  - **Driver** types the code carefully (never copy-paste without reading each line).
  - **Navigator** reads every line aloud and asks *"Why is `await` here? Why `400` instead of `404`? What happens if we omit `return`?"*
  - Swap roles every **30 minutes**.
* **Phase 3+ (Core APIs & Frontend):** Once both of you can trace `server.js -> routes -> controllers -> models` smoothly, initialize Git cleanly (with `.gitignore` protecting `.env`!), and split independent features onto separate branches (e.g., Comments vs. Connections) while reviewing each other's code together.

---

## 3. Copy-Paste Starter for Future AI Sessions

> "Read `AI Mentor Context/README.md`, `AI Mentor Context/01_Project_Progress/roadmap-and-milestones.md`, `AI Mentor Context/02_Current_Todos/active-todos.md`, and `AI Mentor Context/06_Architecture_and_Decisions/doing-vs-not-doing-decisions.md` first. Teach me conceptually (including both what we are doing and what we are NOT doing, and line-by-line explanations) following `08_Mentor_Protocol_and_Pair_Workflow/mentor-rules-and-workflow.md`."
