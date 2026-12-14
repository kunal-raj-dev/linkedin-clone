# Session Log (Chronological Progress Journal)

This log records what we built, fixed, verified, and learned in each study session so zero context is lost between chats.

---

## Session Entry Template (Copy for Future Updates)

```markdown
## Session YYYY-MM-DD — [Topic]
- **Goal:** ...
- **What We Built / Fixed:** ...
- **What We Deliberately Did NOT Do:** ...
- **Verified Outputs:** ...
- **Key Conceptual Takeaways:** ...
- **Next Step:** ...
```

---

## Earlier Sessions (Imported from `Branch • LinkedIn Clone Blueprint.pdf`)

### Session 1 — Architecture Mental Model, Setup & First Server
- **Goal:** Understand decoupled full-stack architecture and start Express + MongoDB Atlas.
- **What We Built / Fixed:**
  - Configured `backend/package.json` (`"type": "module"`, `"main": "server.js"`, `"dev": "nodemon server.js"`).
  - Configured `backend/.env` (`MONGODB_URI`, `PORT=9090`) and created `backend/server.js`.
  - Built `user.model.js` and `profile.model.js`.
- **What We Deliberately Did NOT Do:** Did not touch `frontend/` or TypeScript, and did not write routes before confirming MongoDB connection works.
- **Verified Outputs:** Terminal printed `Connected to MongoDB!` and `Server is running on port 9090`; `GET /` returned JSON.
- **Key Conceptual Takeaways:** Why `server.js` connects to MongoDB before listening, why `.env` protects secrets, and why `User` (passport) and `Profile` (resume) are split.

### Session 2 — Remaining 3 Models & MVC Wiring
- **Goal:** Complete the 5-model data layer and verify `server.js -> routes -> controllers` wiring.
- **What We Built / Fixed:**
  - Created `post.model.js`, `comment.model.js`, and `connection.model.js`.
  - Created `user.controller.js` (`activeCheck`) and `user.routes.js` (`GET /test`).
  - Mounted `app.use(userRoutes)` in `server.js` below `app.use(express.json())`.
- **What We Deliberately Did NOT Do:** Did not write `register` logic before testing a tiny dummy route (`/test`), isolating folder wiring bugs from database logic bugs.

---

## Antigravity Mentoring Sessions

### Session 2026-12-13 — Debugging `GET /test` Crash (`ERR_HTTP_HEADERS_SENT`)
- **Goal:** Find why the backend crashed when testing `/test`.
- **What We Built / Fixed:** Found `res.send(200).json(...)` in `activeCheck` (`user.controller.js`) and changed it to `res.status(200).json(...)`.
- **Verified Outputs:** `GET /` and `GET /test` both returned `200` JSON and `nodemon` stayed running.
- **Key Conceptual Takeaways:** `res.send()` immediately sends headers and finishes the response; Express 4 does not catch rejected promises in `async` route handlers lacking `try/catch`.

### Session 2026-12-14 — Unblocking `POST /register` & Upgrading `AI Mentor Context` (v2)
- **Goal:** Fix blockers preventing `POST /register` testing in `api.http`, audit the whole repo, and establish a deep conceptual `AI Mentor Context/` system.
- **What We Built / Fixed:**
  - Diagnosed and resolved 4 `POST /register` blockers: added `router.route("/register").post(register)` in `user.routes.js`, fixed `Content_type` -> `Content-type` in `api.http`, fixed `profilePicture` (`Date` -> `String` `"default.jpg"`) and `unique: true` in `user.model.js`, and added `/linkedin_clone` DB name in `.env`.
  - Fixed `backend/.gitignore` (`node_modules/` and `.env` separated onto two lines) and `profile.model.js` (`fieldOfStude` -> `fieldOfStudy`).
  - Audited `frontend/` (`next: 16.5.1`, `src/app/` vs `src/pages/` conflict, Node `v18.20.8` vs `>= v20.9` requirement) without prematurely touching frontend code.
  - Built the 8-folder conceptual `AI Mentor Context/` knowledge base covering both **"Doing"** and **"Not Doing (and Why)"**.
  - Added root `.gitignore` (protecting `.env`, `node_modules/`, `.next/`, and local `gemini-context/`), root `README.md`, `backend/.env.example`, removed nested `frontend/.git` and empty root `index.js`, initialized Git on `main`, and structured the project into clean Conventional Commits on GitHub.
- **Verified Outputs:** Live smoke test confirmed `GET /` (`200`), `GET /test` (`200`), `POST /register {}` (`400 All fields are required`), and `users` + `profiles` collections initialized cleanly (`0` documents) in `linkedin_clone`.
- **Next Step:** Restart backend with `npm run dev`, click **Send Request** twice in `api.http`, verify `users` & `profiles` in Atlas, then start `POST /login`.
