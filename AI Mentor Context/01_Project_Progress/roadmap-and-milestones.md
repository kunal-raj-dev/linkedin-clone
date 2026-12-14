# Project Roadmap & Milestones

This master roadmap tracks your entire full-stack **LinkedIn Clone** across 6 sequential phases—combining [Branch • LinkedIn Clone Blueprint.pdf](../../gemini-context/Branch%20%E2%80%A2%20LinkedIn%20Clone%20Blueprint.pdf) with your live workspace state.

---

## High-Level Progress Tracker

| Phase | Focus Area | Status | What You Master Conceptually |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Setup & Mental Model | Complete *(2 Phase-4 items tracked)* | Decoupled Backend vs Frontend, npm, ESM (`"type": "module"`), `.env`, `.gitignore` |
| **Phase 1** | Backend Core & Database | Complete | Express boot lifecycle, DNS SRV, middleware order, MongoDB Schemas & `ObjectId` relationships, MVC wiring |
| **Phase 2** | Auth & Security | **In Progress (~50%)** | `POST /register`, `bcrypt` password hashing + salting, duplicate prevention, `POST /login` + token auth |
| **Phase 3** | LinkedIn Core APIs | Not Started | `Multer` disk file uploads, `pdfkit` PDF generation, query filtering, soft deletes, `.populate()`, 3-state connections |
| **Phase 4** | Frontend Foundation | Not Started | Next.js App Router, Axios client, Redux Toolkit global state, connecting UI forms to Express |
| **Phase 5** | Full App UI & Deployment | Not Started | Feed UI, Post composer, Comments drawer, Profile/Resume PDF UI, Connections UI, Production CORS & Render deploy |

---

## Detailed Phase-by-Phase Checklist & Targets

### Phase 0: Setup & Mental Model
- [x] Project folders created (`backend/` and `frontend/`)
- [x] Backend dependencies installed (`express`, `mongoose`, `dotenv`, `cors`, `bcrypt`, `multer`, `nodemon`, `pdfkit`, `pdf-creator-node`, `crypto`)
- [x] `backend/package.json` updated (`"type": "module"`, `"main": "server.js"`, `"dev": "nodemon server.js"`)
- [x] `backend/.env` created with Atlas `MONGODB_URI` pointing to `/linkedin_clone` and `PORT=9090`
- [x] `backend/.gitignore` fixed (`node_modules/` and `.env` on separate lines)
- [x] VS Code REST Client (`backend/api.http`) created for API testing without UI
- [ ] *(Deferred to Phase 4)* Upgrade Node.js from `v18.20.8` to `>= v20.9` before running Next.js `16.5.1`
- [x] *(Before `git init`)* Cleaned up empty root `index.js` (`0` bytes), added root `.gitignore`, `README.md`, and `backend/.env.example`, and initialized Git on `main`

---

### Phase 1: Backend Core & Database
- [x] `backend/server.js` written with Windows DNS SRV fallback, `cors()`, `express.json()`, and `start()` DB-first boot
- [x] `GET /` verified (`200 {"message":"LinkedIn Clone API is running!"}`)
- [x] All 5 Mongoose schemas built in `backend/models/`:
  - [x] `user.model.js` (fixed `profilePicture` to `String` + `"default.jpg"`, fixed `unique: true`)
  - [x] `profile.model.js` (embedded `educationSchema` & `workSchema`, fixed `fieldOfStudy`)
  - [x] `post.model.js` (soft-delete `active` flag, `media` + `fileType`)
  - [x] `comment.model.js` (linked to both `User` and `Post`)
  - [x] `connection.model.js` (3-state `status_accepted: null | true | false`)
- [x] MVC folders created (`routes/`, `controllers/`) and `GET /test` verified (`200` JSON)

---

### Phase 2: Auth & Security *(Current Focus)*
- [x] `register` controller built (`backend/controllers/user.controller.js`)
- [x] `POST /register` wired in `backend/routes/user.routes.js`
- [x] Route & validation smoke-tested (`POST /register {}` -> `400 All fields are required`)
- [ ] **Current Step:** Run `api.http` (`Send Request` x2) -> confirm `201 Created`, `400 Duplicate`, and inspect `users` + `profiles` in Atlas
- [ ] **Next Target:** Build & test `POST /login`:
  - Check email & password exist (`400`)
  - Find user by email (`404` if missing)
  - Verify password via `bcrypt.compare` (`400` if wrong)
  - Generate random token (`crypto.randomBytes(32).toString("hex")`), store on `user.token`, return `{ token }` (`200`)

---

### Phase 3: LinkedIn Core APIs *(Future Targets)*
1. **Profile & Media APIs**
   - [ ] `POST /update_profile_picture` — Upload avatar via `Multer` disk storage & update `user.profilePicture`
   - [ ] `POST /user_update` — Update `name`, `username`, `email` cleanly (checking conflicts)
   - [ ] `POST /update_profile_data` — Update `bio`, `currentPost`, `pastWork`, `education`
   - [ ] `GET /get_user_and_profile` — Fetch logged-in user's `Profile` + `.populate("userId")`
   - [ ] `GET /user/get_all_users` — Fetch all user profiles for discovery/network page
   - [ ] `GET /user/download_resume` — Generate downloadable PDF resume from `User` + `Profile` using `pdfkit`
2. **Connection Request APIs**
   - [ ] `POST /user/send_connection_request` — Create `ConnectionRequest` (`status_accepted: null`)
   - [ ] `GET /user/getConnectionRequests` — Fetch requests sent by user
   - [ ] `GET /user/user_connection_request` — Fetch incoming requests received by user
   - [ ] `POST /user/accept_connection_request` — Set `status_accepted` to `true` (accept) or `false` (reject)
3. **Posts & Comments APIs**
   - [ ] `POST /post` — Create post (optional `Multer` media + `fileType`)
   - [ ] `GET /posts` — Fetch all active posts (`active: true`) populated with author info
   - [ ] `DELETE /delete_post` — Soft-delete post (`active = false`) after checking author ownership
   - [ ] `POST /increment_post_like` — Increment `likes` on a post
   - [ ] `POST /comment` / `GET /get_comments` / `DELETE /delete_comment` — Comment CRUD linked to `User` + `Post`

---

### Phase 4: Frontend Foundation *(Future Targets)*
- [ ] Clean conflicting `frontend/src/pages/` files (`app.js`, `document.js`, `index.js`, `api/`, `styles/`) so Next.js App Router (`src/app/`) runs cleanly
- [ ] Upgrade local Node.js to `>= v20.9` and verify `frontend` `npm run dev` on `http://localhost:3000`
- [ ] Create Axios client instance pointing to `http://localhost:9090`
- [ ] Set up Redux Toolkit (`store`, `authSlice`, `postSlice`)
- [ ] Build Landing page, Login page, and Register page connected to Express APIs

---

### Phase 5: Full App UI & Deployment *(Future Targets)*
- [ ] Dashboard / Main Feed + Create Post modal (with image upload) + Like button
- [ ] Comment drawer/panel on posts
- [ ] Profile view & edit page + "Download Resume (PDF)" button
- [ ] My Network / Discover Users + Accept/Reject Connections page
- [ ] Configure production environment variables, restrict CORS origin to live frontend URL, and deploy backend + frontend on Render
