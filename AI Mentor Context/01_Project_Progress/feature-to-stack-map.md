# Feature-to-Stack Map (How Everything Connects)

One of the hardest things for beginners is seeing how database models you create on Day 1 actually power buttons on the screen in Week 3. This map shows how **every single LinkedIn feature** flows across all layers of your project.

---

## End-to-End Architecture Flow

```text
User clicks button in Next.js (Phase 4-5)
   │
   ▼  Redux Action / Axios HTTP Request
Express Server -> Route -> Controller (Phases 1-3)
   │
   ▼  Mongoose Model Query / Save
MongoDB Atlas Collection (linkedin_clone)
```

---

## Complete Feature Matrix

| LinkedIn Feature | Frontend Page (Phase 4–5) | HTTP Endpoint (Phase 2–3) | Controller Logic | Mongoose Collection(s) | Current Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sign Up** | `/login` (Register tab) | `POST /register` | Validate, duplicate check, `bcrypt.hash`, save `User` + empty `Profile` | `users`, `profiles` | **Built — Testing Now** |
| **Sign In** | `/login` (Login tab) | `POST /login` | `bcrypt.compare`, generate random token, save `user.token` | `users` | **Up Next** |
| **View / Edit Profile & Resume** | `/profile` | `GET /get_user_and_profile`, `POST /update_profile_data`, `POST /update_profile_picture` | Find user by `token`, update `bio`/`pastWork`/`education`, save avatar via `Multer` | `users`, `profiles` | Model ready, APIs in Phase 3 |
| **Download Resume PDF** | `/profile` ("Download PDF") | `GET /user/download_resume` | Fetch `User` + `Profile`, render PDF file using `pdfkit`, stream download | `users`, `profiles` | Packages installed, Phase 3 |
| **Feed & Create Post** | `/dashboard` | `GET /posts`, `POST /post` | Save text + optional `Multer` media filename; query `active: true` + `.populate("userId")` | `posts`, `users` | Model ready, APIs in Phase 3 |
| **Like & Soft-Delete Post** | `/dashboard` | `POST /increment_post_like`, `DELETE /delete_post` | Increment `likes`; verify owner and flip `active: false` | `posts` | Model ready, APIs in Phase 3 |
| **Comments on Posts** | `/dashboard` (Comment panel) | `POST /comment`, `GET /get_comments`, `DELETE /delete_comment` | Save comment linked to `userId` & `postId`; populate author info | `comments`, `posts`, `users` | Model ready, APIs in Phase 3 |
| **Discover & Connect** | `/discover`, `/my_connections` | `GET /user/get_all_users`, `POST /user/send_connection_request`, `POST /user/accept_connection_request` | Create request (`status_accepted: null`) and accept (`true`) or reject (`false`) | `connectionrequests`, `users`, `profiles` | Model ready, APIs in Phase 3 |

---

## Why Seeing This Map Today Matters

* Notice how **all 5 collections** (`users`, `profiles`, `posts`, `comments`, `connectionrequests`) are already modeled in `backend/models/`, even though we are only testing `POST /register` today.
* Notice how **every feature stays isolated**: building Auth first (`users` + `profiles`) unlocks a valid `token` and `userId`, which every Phase 3 API (`posts`, `comments`, `connections`) will depend on!
