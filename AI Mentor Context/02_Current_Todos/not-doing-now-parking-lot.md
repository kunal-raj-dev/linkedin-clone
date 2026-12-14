# What We Are Deliberately NOT Doing Right Now (Parking Lot)

Knowing **what NOT to touch yet** is just as important as knowing what to code. Trying to fix or build everything at once creates overlapping errors that confuse beginners.

---

## Deferred Items & Why We Wait

| Item Sitting in Workspace | Why We Are **NOT** Doing It Right Now | When We Will Handle It |
| :--- | :--- | :--- |
| **Editing anything inside `frontend/`** | Building UI forms while backend auth is still unfinished makes debugging twice as hard (you won't know if a bug is in React, Axios, CORS, or Express). | **Phase 4** (after all backend routes pass in `api.http`) |
| **Fixing the `frontend/src/app` vs `frontend/src/pages` conflict** | Even though both `app/` and empty `pages/` exist inside `frontend/src/`, Next.js isn't running yet, so it has zero effect on `backend/`. | **Phase 4, Step 4.1** |
| **Upgrading Node.js from `v18.20.8` to `>= v20.9`** | `backend/` (`express@4.18.3`, `mongoose@8.4.0`, `bcrypt@5.1.1`) runs smoothly on Node 18. Upgrading Node mid-Phase 2 can require rebuilding native `bcrypt` binaries unnecessarily right now. | **Start of Phase 4** (before running Next.js `16.5.1`) |
| **Building `Multer` image upload or `PDFKit` resume download** | File uploads and PDF streaming depend on having authenticated users (`token` + `Profile`) first. | **Phase 3** (after `POST /login` works) |
| **Switching from DB token to JWT (`jsonwebtoken`)** | Storing a random `crypto` token on `User.token` makes auth state visible directly in MongoDB Atlas—far easier for beginners to inspect and debug. | **Optional upgrade after Phase 5** (or understand the comparison in `06_Architecture_and_Decisions/`) |
| **Adding TypeScript, Zod validation schemas, or Service/Repository abstraction layers** | Extra layers add boilerplate and type errors before you master the core `Request -> Route -> Controller -> Model -> DB` mental model. | **After completing your first JS full-stack build** |
