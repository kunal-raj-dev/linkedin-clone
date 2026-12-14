# Debug & Mistakes Log (Real Bugs We Solved)

Every real bug you solve builds permanent engineering instincts. Use the 60-second debugging guide first when hitting any new error, then check our project's real bug history below.

---

## How to Debug Any Backend Error in 60 Seconds

1. **Check the Terminal FIRST:** Did `nodemon` crash (`ERR_MODULE_NOT_FOUND`, `ERR_HTTP_HEADERS_SENT`, `SyntaxError`, `MongooseServerSelectionError`)? Read the **top 3 lines** of the error and look for *your* filename (`user.controller.js:2`)—ignore internal `node_modules/` stack frames first.
2. **Check the HTTP Status Code in `api.http`:**
   - **`404 Cannot POST /xyz`:** Route isn't wired in `routes/*.routes.js`, or server wasn't mounted in `server.js`, or you need to restart `node server.js`.
   - **`400`:** Validation/duplicate check worked! Check what JSON body your controller expects.
   - **`500`:** Entered your controller's `catch (error)` block—read the `message` returned in JSON (e.g., `Cannot destructure property ... of 'req.body'`).
3. **Check `req.body` & Headers:** Make sure `Content-Type: application/json` (hyphen, not underscore!) + blank line exist in `api.http`, and `app.use(express.json())` sits *above* `app.use(userRoutes)`.
4. **Check MongoDB Atlas:** Make sure `.env` ends with `/linkedin_clone` and restart the server after changing `.env` or `models/`.

---

## Real Project Bugs Solved So Far

### Bug #1: `Error [ERR_HTTP_HEADERS_SENT]` Crash on `GET /test`
* **Symptom:** `nodemon` crashed (`app crashed - waiting for file changes`) on `GET /test` with `express deprecated res.send(status)` and `Cannot set headers after they are sent to the client`.
* **Root Cause:** `activeCheck` in `user.controller.js` used `res.send(200).json(...)`. `res.send(200)` already sent the response and locked headers, so `.json(...)` threw an error inside an `async` handler without `try/catch`.
* **Fix:** Changed `res.send(200)` to `res.status(200)`.
* **Rule:** Always write `return res.status(code).json(...)`.

### Bug #2: MongoDB Atlas SRV DNS Lookup Failure on Windows
* **Symptom:** `mongoose.connect` can fail when local DNS (`127.0.0.1` / `::1`) refuses `mongodb+srv://` SRV queries.
* **Root Cause:** Local resolver didn't support SRV lookups required by Atlas connection strings.
* **Fix:** Added lines 10–14 in `backend/server.js` setting `dns.setServers(["1.1.1.1", "8.8.8.8"])` when only localhost DNS servers are present.

### Bug #3: `404 Cannot POST /register`
* **Symptom:** `api.http` returned `404 Not Found` (`Cannot POST /register`).
* **Root Cause:** `register` existed in `user.controller.js`, but wasn't imported or mapped in `user.routes.js`.
* **Fix:** Imported `register` and added `router.route("/register").post(register);`.

### Bug #4: `Content_type` Underscore Typo in `api.http`
* **Symptom:** `express.json()` ignored the JSON body, leaving `req.body` `undefined` and causing a `500` destructuring `TypeError`.
* **Root Cause:** Line 2 of `api.http` had `Content_type: application/json` (underscore `_`) instead of `Content-Type` / `Content-type` (hyphen `-`).
* **Fix:** Replaced `_` with `-`.

### Bug #5: `profilePicture` Saved as `Date` + `unqiue` / `fieldOfStude` Typos
* **Symptom:** `profilePicture` would save a `Date` timestamp instead of `"default.jpg"`, and MongoDB ignored unique indexes due to misspelled schema options.
* **Root Cause:** `user.model.js` had `type: Date, default: Date.now` and `unqiue: true`; `profile.model.js` had `fieldOfStude`.
* **Fix:** Changed `profilePicture` to `{ type: String, default: "default.jpg" }`, fixed `unqiue` -> `unique`, and fixed `fieldOfStude` -> `fieldOfStudy`.

### Bug #6: Missing Database Name in `MONGODB_URI`
* **Symptom:** Collections created in Atlas defaulted into the `test` database instead of `linkedin_clone`.
* **Root Cause:** `MONGODB_URI` ended at `.mongodb.net` with no `/linkedin_clone` database path.
* **Fix:** Added `/linkedin_clone` to `MONGODB_URI` in `backend/.env`.

### Bug #7: `backend/.gitignore` Single-Line Typo (`node_modules/.env`)
* **Symptom:** `node_modules/.env` on one line ignored neither `node_modules/` nor `backend/.env`.
* **Root Cause:** Missing newline separating the two patterns.
* **Fix:** Split onto two lines (`node_modules/` and `.env`).

### Bug #8: Thinking `"Connected to MongoDB!"` Didn't Run When Seeing `"Server is running on port 9090"`
* **Symptom:** Only `"Server is running on port 9090"` was noticed at the bottom of the terminal.
* **Root Cause:** In `server.js`, `app.listen(...)` only runs *after* `await mongoose.connect(...)` and `console.log("Connected to MongoDB!")` succeed—the `"Connected to MongoDB!"` line had simply printed one line above the bottom line, and Atlas already showed `users` and `profiles` initialized in `linkedin_clone`.
* **Prevention:** Run `npm run dev` (`nodemon`) and keep an eye on the 2-line startup pair (`Connected to MongoDB!` + `Server is running on port 9090`).
