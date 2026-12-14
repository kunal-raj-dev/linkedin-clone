# Architecture & Engineering Decisions: What We Are Doing vs. NOT Doing

Great engineers don't just know **what code to write**—they know **what NOT to write** and **why** they picked one design over another. Every major choice in your LinkedIn Clone is documented below.

---

## 12 Key Decisions Explained

### 1. Decoupled `backend/` + `frontend/` vs. Next.js-Only API Routes
* **What We Are Doing:** Running a standalone Express backend (`localhost:9090`) and a standalone Next.js frontend (`localhost:3000`).
* **What We Are NOT Doing:** Putting MongoDB queries inside `frontend/src/pages/api` or Next.js Server Actions.
* **Why:** Separating them teaches you real client–server architecture (REST APIs, CORS, HTTP status codes, independent deployment, and testing backend routes cleanly with `api.http` before building UI).

### 2. Backend-First (`api.http`) vs. Building UI + API Simultaneously
* **What We Are Doing:** Building and testing 100% of backend features (`register`, `login`, `posts`, `comments`, `profile`, `connections`) with `api.http` before touching React components.
* **What We Are NOT Doing:** Writing React login/feed pages before backend endpoints are verified.
* **Why:** When an error happens mid-build, isolating Backend first tells you immediately whether the issue is in Express/MongoDB or in React/Axios—cutting debugging time in half.

### 3. Plain JavaScript vs. TypeScript (for This First Full-Stack Build)
* **What We Are Doing:** Building in clean, modern JavaScript (`ES Modules`).
* **What We Are NOT Doing:** Adding TypeScript interfaces, `tsconfig.json`, and build compilers to `backend/` right now.
* **Why:** For your first full-stack project from scratch, fighting TypeScript compiler errors alongside learning Express, Mongoose, Redux, and Next.js slows mental model building. Once this MERN app works end-to-end, adding TypeScript on your second project will feel effortless.

### 4. MongoDB + Mongoose vs. Raw MongoDB Driver or SQL (PostgreSQL)
* **What We Are Doing:** Using MongoDB Atlas with **Mongoose Schemas**.
* **What We Are NOT Doing:** Writing raw schema-less `mongodb` queries or setting up relational SQL migrations right now.
* **Why:** MongoDB stores JSON-like documents that match JavaScript objects directly, while Mongoose adds essential guardrails (`required`, `unique`, `default`, `ObjectId` references, `.populate()`).

### 5. Splitting `User` and `Profile` vs. One Giant `User` Document
* **What We Are Doing:** Keeping auth credentials (`name`, `email`, `password`, `token`) in **`User`** and career resume info (`bio`, `pastWork`, `education`) in **`Profile`** linked by `userId`.
* **What We Are NOT Doing:** Dumping 10 years of work history and education arrays inside `User`.
* **Why:** Security & speed. Login, feed attribution, and auth checks only need light identity fields—your server never needs to load someone's entire resume just to check their password or render a post author's name.

### 6. Separate `Comment` Collection vs. Comments Array Inside `Post`
* **What We Are Doing:** Storing comments in their own `comments` collection (`userId` + `postId`).
* **What We Are NOT Doing:** Embedding `comments: [...]` inside `PostSchema` (unlike `education` inside `Profile`).
* **Why:** A user only has ~2–8 schools/jobs (safe to embed in `Profile`), whereas a popular post can receive 10,000+ comments. Separate documents keep `Post` small, avoid MongoDB's 16 MB doc limit, and make deleting or fetching comments fast.

### 7. Stateful DB Token (`User.token`) vs. Stateless JWT (`jsonwebtoken`)
* **What We Are Doing:** Generating a random hex token on login (`POST /login`) and saving it on `User.token`.
* **What We Are NOT Doing:** Implementing JWT signing/refresh tokens right now.
* **Why:** You can inspect the active token directly in MongoDB Atlas, trace `User.findOne({ token })` easily, and log users out immediately by clearing `user.token`.

### 8. Storing Filenames (`media`, `profilePicture`) via `Multer` vs. Saving Images Inside MongoDB
* **What We Are Doing:** Storing only strings like `"default.jpg"` or `"photo123.png"` in MongoDB (and storing actual files on disk via `Multer` in Phase 3).
* **What We Are NOT Doing:** Storing raw binary image buffers (`Buffer` / Base64 strings) inside MongoDB documents.
* **Why:** Storing megabytes of image data inside database documents slows down every query and quickly hits free-tier Atlas storage limits.

### 9. Soft Delete (`active: Boolean`) vs. Hard Delete (`Post.deleteOne`)
* **What We Are Doing:** Adding `active: { type: Boolean, default: true }` on `User` and `Post`.
* **What We Are NOT Doing:** Permanently erasing records on delete.
* **Why:** In real production platforms (like LinkedIn), accidental deletes or moderation reviews require data recovery and audit trails—flipping `active` to `false` hides the post cleanly without losing data.

### 10. 3-State `status_accepted: null | true | false` vs. `default: false`
* **What We Are Doing:** Initializing `ConnectionRequest.status_accepted` to `null`.
* **What We Are NOT Doing:** Setting `default: false`.
* **Why:** A connection request has **3 states**: Pending (`null`), Accepted (`true`), and Rejected (`false`). Defaulting to `false` would falsely treat brand-new requests as rejected!

### 11. Direct Controller Logic vs. Heavy Service/Repository/Zod Boilerplate
* **What We Are Doing:** Keeping clean MVC layers (`routes/ -> controllers/ -> models/`).
* **What We Are NOT Doing:** Splitting every 30-line controller into `validators/`, `services/`, `repositories/`, and `DTOs` on Day 1.
* **Why:** For a learning codebase of this size, 3 clean layers (`server.js` -> `routes/` -> `controllers/` + `models/`) give clear separation without drowning beginners in 5 files per endpoint.

### 12. Deliberate Micro-Steps + Verification vs. Bulk Copy-Pasting
* **What We Are Doing:** Writing one route/controller at a time and proving it works at 3 layers (Terminal -> `api.http` -> Atlas).
* **What We Are NOT Doing:** Copy-pasting 500 lines of untested routes at once.
* **Why:** Catching a bug in 10 new lines takes 30 seconds; finding one typo inside 500 untested lines discourages beginners.
