# Frontend Current State Audit (Why We Are NOT Touching It Yet)

Even though our focus right now is 100% on `backend/`, it helps conceptually to know **exactly what is currently sitting inside `frontend/` and at the workspace root**—and why we are intentionally leaving it untouched until Phase 4.

---

## 1. What Currently Exists in `frontend/`

| File / Folder | What It Currently Contains | Purpose |
| :--- | :--- | :--- |
| `frontend/package.json` | `next: 16.5.1`, `react: 19.3.1`, `react-dom: 19.3.1`, `@tailwindcss/turbopack: 4.3.3`, `babel-plugin-react-compiler: 1.0.0`, `tailwindcss: 4.3.3` | Standard `create-next-app` template dependencies (Axios & Redux Toolkit are **not** installed yet—we will install them in Phase 4). |
| `frontend/next.config.mjs` | `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, `turbopack` CSS rule | Configures Next.js compiler, caching, and Tailwind v4 bundling. |
| `frontend/jsconfig.json` | `"paths": { "@/*": ["./src/*"] }` | Lets you write clean imports like `@/components/Navbar` instead of `../../../components/Navbar`. |
| `frontend/eslint.config.mjs` | `eslint-config-next/core-web-vitals`, ignores `.next/**`, `out/**`, `build/**` | Code quality linting rules for Next.js. |
| `frontend/src/app/` | Default `create-next-app` starter (`layout.js`, `page.js`, `globals.css`, `favicon.ico`) | Uses the modern **Next.js App Router** (`src/app/`). |
| `frontend/src/pages/` | Empty `app.js`, `document.js`, `index.js` (`0` bytes) + empty `api/` & `styles/` folders | Remainder from an older **Pages Router** layout (`_app.js` / `index.js`). |
| `linkdinclone/index.js` *(root)* | Empty `0`-byte file | Accidental leftover outside `backend/` and `frontend/`. |

---

## 2. Two Deferred Technical Issues Already Identified for Phase 4

1. **`src/app/` vs `src/pages/` Conflict:**
   Next.js supports two routing systems—**App Router** (`src/app/page.js`) and **Pages Router** (`src/pages/index.js`). Having both `src/app/page.js` and `src/pages/index.js` mapping to `/` causes Next.js to throw a conflicting route error (`Conflicting app and page file was found`). In Phase 4, we will decide cleanly which router to keep (and remove the conflicting placeholder files in 30 seconds).
2. **Node.js Version (`v18.20.8` vs `>= v20.9`):**
   Your machine currently runs **Node.js `v18.20.8`**. Express 4 (`backend/`) runs fine on Node 18, **but `next: 16.5.1` requires Node.js `>= 20.9`** (Notice `C:\nvm4w\nodejs\` in your process paths—you already have `nvm` for Windows installed, making upgrading Node in Phase 4 quick!).

---

## 3. Why We Are Deliberately NOT Touching `frontend/` Right Now

* **Zero Mixed Bugs:** If you try to build a React Login form while your backend API hasn't been verified in `api.http`, any error could be in React state, Axios, CORS, Express routing, or MongoDB—making debugging miserable.
* **Backend-First Proof:** Once every backend endpoint (`POST /register`, `POST /login`, `Posts`, `Comments`, `Profile`, `Connections`) works 100% in `api.http`, building the frontend in Phases 4–5 becomes pure UI + state wiring against a rock-solid API!
