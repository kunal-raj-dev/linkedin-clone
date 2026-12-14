# Backend Packages & Config Files — Complete Breakdown

This guide explains **every dependency** in `backend/package.json` plus `backend/.env` and `backend/.gitignore` so nothing in your project setup feels mysterious.

---

## 1. `backend/package.json` (Every Field & All 10 Packages)

```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "",
  "license": "ISC",
  "author": "kunal",
  "type": "module",
  "main": "server.js",
  "scripts": {
    "dev" : "nodemon server.js",
    "start" : "node server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
   "dependencies": {
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "crypto": "^1.0.1",
    "dotenv": "^16.4.5",
    "express": "^4.18.3",
    "mongoose": "^8.4.0",
    "multer": "^1.4.5-1ts.1",
    "nodemon": "^3.1.0",
    "pdf-creator-node": "^2.3.5",
    "pdfkit": "^0.14.0"
  }
}
```

### Config Fields Explained
* **`"type": "module"`:** Switches Node.js from older CommonJS (`require()`) to modern ES Modules (`import ... from "...js"`), matching Next.js syntax.
* **`"main": "server.js"`:** Tells Node/tooling which file is the entry point of `backend/`.
* **`"scripts"`:** Shortcuts you run with `npm run <name>` (except `start` and `test`, which work as `npm start` without `run`):
  * `"dev": "nodemon server.js"` — Development mode (auto-restarts when you save files).
  * `"start": "node server.js"` — Production mode (used on cloud hosts like Render).
* **What does `^` (caret) mean in `"^4.18.3"`?** Semantic Versioning (*SemVer* `MAJOR.MINOR.PATCH`). `^4.18.3` allows installing backwards-compatible updates (`4.18.x` or `4.19.x`), while locking major breaking versions (`5.x.x` is blocked so Express 5 doesn't sneak in and break your Express 4 code).
* **What is `package-lock.json`?** Records the exact downloaded version of every package and sub-package so your friend gets the *exact* same versions when running `npm install`.

### All 10 Installed Dependencies — Used Now vs. Used Later vs. Redundant

| Package | Version | What It Does | Used When? | Conceptual Note ("Doing vs. Not Doing") |
| :--- | :--- | :--- | :--- | :--- |
| **`express`** | `^4.18.3` | Web server framework (routing, middleware, `req`/`res`) | **Now (Phase 1+)** | We use Express 4 (stable tutorial ecosystem); note Express 4 does not auto-catch `async` errors without `try/catch`. |
| **`mongoose`** | `^8.4.0` | MongoDB ODM enforcing schemas, defaults, types, and `ref` relations | **Now (Phase 1+)** | Chosen over raw `mongodb` driver so schemas validate bad data before saving. |
| **`dotenv`** | `^16.4.5` | Loads `backend/.env` keys into `process.env` | **Now (Phase 1+)** | Keeps secrets out of JS files. |
| **`cors`** | `^2.8.5` | Adds `Access-Control-Allow-Origin` headers | **Now (Phase 1+)** | Prepares backend for Phase 4 when Next.js (`localhost:3000`) calls Express (`localhost:9090`). |
| **`bcrypt`** | `^5.1.1` | One-way salted password hashing & comparison | **Now (Phase 2)** | Never store plain-text passwords! |
| **`nodemon`** | `^3.1.0` | File watcher that restarts `server.js` on save | **Now (Dev only)** | Dev convenience; in production we use `node server.js`. |
| **`multer`** | `^1.4.5-1ts.1` | Express middleware for handling `multipart/form-data` (image/file uploads) | **Phase 3** | *Not used yet!* JSON (`express.json()`) cannot handle binary image uploads. |
| **`pdfkit`** | `^0.14.0` | Programmatically builds PDF documents (for Resume download) | **Phase 3** | *Not used yet!* |
| **`pdf-creator-node`** | `^2.3.5` | Older HTML-to-PDF package (PhantomJS-based) | **Not Needed** | Installed alongside `pdfkit` from reference dependencies, but we will use **`pdfkit`** because `pdf-creator-node` relies on deprecated PhantomJS binaries. |
| **`crypto`** | `^1.0.1` | Deprecated placeholder npm package | **Use built-in `node:crypto`** | Node.js already includes `crypto` built-in (`import crypto from "node:crypto"`). No external package needed! |

---

## 2. `backend/.env` (Secrets Outside Code)

Your `.env` file holds these 4 keys (actual values kept secret):
* `MONGODB_USERNAME`
* `MONGODB_PASSWORD`
* `MONGODB_URI` (`"mongodb+srv://<user>:<password>@<cluster>.mongodb.net/linkedin_clone"`)
* `PORT` (`9090`)

**What breaks if `.env` is wrong:**
1. Missing `/linkedin_clone` at the end of `MONGODB_URI` -> data silently writes to a `test` database.
2. Spaces around `=` (like `PORT = 9090`) or unescaped special characters (`@`, `/`) in password -> connection string breaks.
3. Missing `dotenv.config()` in `server.js` -> `process.env.MONGODB_URI` is `undefined`.

---

## 3. `backend/.gitignore` (Git Security Shield)

Current verified contents:
```gitignore
node_modules/
.env
```
* **Why `node_modules/`:** `node_modules/` contains thousands of third-party files (~100+ MB) that anyone can recreate with `npm install` from `package.json` + `package-lock.json`.
* **Why `.env`:** Pushing `.env` to a public GitHub repo leaks your MongoDB Atlas username and password to bots within seconds.
* **Why two lines mattered:** Earlier it was `node_modules/.env` on one line—which ignored neither `node_modules/` nor `backend/.env`!
