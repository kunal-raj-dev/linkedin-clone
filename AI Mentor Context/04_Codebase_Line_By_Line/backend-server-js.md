# `backend/server.js` — Complete Line-by-Line Walkthrough

Think of `server.js` as the **front door and traffic controller** of your entire backend. It does not contain business rules (that belongs in `controllers/`) or database blueprints (that belongs in `models/`).

---

## Full File Reference (`backend/server.js`)

```js
1:  import dns from "node:dns";
2:  import express from "express";
3:  import cors from "cors";
4:  import dotenv from "dotenv";
5:  import mongoose from "mongoose";
6:  import userRoutes from "./routes/user.routes.js";
7:
8:  dotenv.config();
9:
10: if (
11:   dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")
12: ) {
13:   dns.setServers(["1.1.1.1", "8.8.8.8"]);
14: }
15:
16: const app = express();
17:
18: app.use(cors());
19: app.use(express.json());
20: app.use(userRoutes);
21:
22: app.get("/", (req, res) => {
23:   res.json({ message: "LinkedIn Clone API is running!" });
24: });
25:
26: const PORT = process.env.PORT || 9090;
27:
28: const start = async () => {
29:   try {
30:     const mongoUri = process.env.MONGODB_URI;
31:     if (!mongoUri) {
32:       throw new Error("MONGODB_URI is not defined in environment variables.");
33:     }
34:
35:     await mongoose.connect(mongoUri);
36:     console.log("Connected to MongoDB!");
37:
38:     app.listen(PORT, () => {
39:       console.log(`Server is running on port ${PORT}`);
40:     });
41:   } catch (error) {
42:     console.error("Failed to start server:", error.message);
43:   }
44: };
45:
46: start();
```

---

## Line-by-Line Breakdown

### Lines 1–6: Imports
* **`import dns from "node:dns";`** — Imports Node's built-in DNS module (the `node:` prefix explicitly means "built into Node.js, not from `node_modules`").
* **`import express, cors, dotenv, mongoose ...`** — Loads our HTTP server, CORS security middleware, `.env` loader, and MongoDB ODM.
* **`import userRoutes from "./routes/user.routes.js";`** — Imports your user router. Notice the `./` (same folder level) and `.js` extension (mandatory in ESM).

### Line 8: `dotenv.config();`
* Reads `backend/.env` and attaches every variable to `process.env`.
* **What breaks if moved below `start()`:** `process.env.MONGODB_URI` would be `undefined` when `start()` runs.

### Lines 10–14: Local DNS SRV Fix (`1.1.1.1`, `8.8.8.8`)
* **What happens under the hood:** Your Atlas connection string uses `mongodb+srv://`, which requires asking a DNS server for an **SRV record** (telling Mongoose the real shard hostnames and ports). Some Windows setups default Node's DNS list to only localhost (`127.0.0.1` or `::1`), which refuses SRV lookups.
* **What this `if` block does:** Checks if *every* configured DNS server is localhost; if so, tells Node to use Cloudflare (`1.1.1.1`) and Google (`8.8.8.8`) DNS.
* **Why check `if (...)` instead of always overwriting?** If someone runs this on Render or another machine with working DNS, we leave the system DNS untouched.

### Lines 16–20: App Creation & Middleware Pipeline
* **`const app = express();`** — Creates your Express application instance.
* **`app.use(cors());`** — Middleware allowing browser apps on other ports (`localhost:3000` in Phase 4) to make requests to `localhost:9090`.
  * *Why we do `cors()` openly now, and change it in Phase 5:* During local development, `cors()` lets us test smoothly without origin headaches; before production launch, we restrict `cors({ origin: "https://your-frontend.onrender.com" })`.
* **`app.use(express.json());`** — Reads raw incoming HTTP body bytes when `Content-Type` is `application/json`, parses them with `JSON.parse()`, and places the resulting JS object in `req.body`.
* **`app.use(userRoutes);`** — Mounts all routes defined in `user.routes.js` at `/` (so `/test` and `/register` work directly).
* **Critical Ordering Rule:** `app.use(...)` runs strictly top-to-bottom. Putting `app.use(userRoutes)` *above* `app.use(express.json())` would leave `req.body` `undefined` inside `register`!

### Lines 22–26: Health Route & Port Selection
* **`app.get("/", ...)`:** Root endpoint returning `{"message": "LinkedIn Clone API is running!"}` (`200` by default when using `res.json(...)`).
* **`const PORT = process.env.PORT || 9090;`:** Uses JavaScript's `||` (OR fallback). If `.env` or a cloud host like Render provides `PORT`, it uses that; otherwise it falls back to `9090`.

### Lines 28–46: Database-First Startup (`start()`)
* **Why connect to MongoDB *inside `start()` before* `app.listen(...)`?**
  If `app.listen(9090)` sat outside `start()`, Express could accept HTTP requests *while MongoDB was still connecting* (or even if MongoDB failed completely!). Connecting first guarantees the database is ready before a single user request is accepted.
* **Line 31–33 (`if (!mongoUri) throw ...`):** Fails loudly with a clear error message if `.env` is missing `MONGODB_URI`, rather than passing `undefined` to `mongoose.connect` and getting a cryptic driver error.
* **Line 35–36:** `await mongoose.connect(mongoUri)` pauses `start()` until MongoDB Atlas completes handshake & authentication, then logs `"Connected to MongoDB!"`.
* **Line 38–40:** Only once DB succeeds does `app.listen(PORT, ...)` bind port `9090` and print `"Server is running on port 9090"`.
  * *Why this proves DB is connected:* Whenever you see `Server is running on port 9090` in your terminal, lines 35–36 **already succeeded** right before it!
* **Line 41–43 (`catch`):** Logs `"Failed to start server:"` cleanly if `.env` or Atlas fails.
