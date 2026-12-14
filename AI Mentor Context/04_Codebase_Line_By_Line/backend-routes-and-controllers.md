# Backend Routes, Controllers & `api.http` — Line-by-Line Guide

This guide covers every line currently inside `backend/routes/user.routes.js`, `backend/controllers/user.controller.js`, and `backend/api.http`.

---

## 1. `backend/routes/user.routes.js`

```js
1: import { Router } from "express";
2: import { activeCheck, register } from "../controllers/user.controller.js";
3:
4: const router = Router();
5:
6: router.route("/test").get(activeCheck);
7: router.route("/register").post(register);
8:
9: export default router;
```

* **Line 1:** Imports Express's `Router()` factory using a named import.
* **Line 2:** Imports `activeCheck` and `register` from `user.controller.js` (requires `{ }` because they are named exports, `..` to climb out of `routes/`, and `.js` because Node ESM enforces extensions).
* **Line 4:** Instantiates an isolated router container (`router`).
* **Line 6–7:** Attaches HTTP handlers:
  * `GET /test` -> `activeCheck`
  * `POST /register` -> `register`
  * Notice **no `()`** after `activeCheck` or `register`—we pass function references so Express invokes them per request, not at server boot.
* **Line 9:** Exports `router` as default so `server.js` mounts it with `app.use(userRoutes)`.

---

## 2. `backend/controllers/user.controller.js`

### `activeCheck` (Lines 5–9)
```js
5: export const activeCheck = async (req, res) => {
6:   return res
7:     .status(200)
8:     .json({ message: "User route is connected and running!" });
9: };
```
* **Why `activeCheck` is marked `async` even without `await`:** Consistency with all other Express controllers (which will use `await` for DB calls).
* **Why `.status(200).json(...)` and NOT `.send(200).json(...)`:**
  * `res.status(200)` only sets the HTTP status code on `res` and returns `res` for chaining.
  * `res.send(200)` immediately sends a response body and locks HTTP headers—chaining `.json(...)` afterward crashes Node with `ERR_HTTP_HEADERS_SENT`.

### `register` (Lines 11–49)
See [03_Current_Task_and_Learnings/current-task-post-register.md](../03_Current_Task_and_Learnings/current-task-post-register.md) for the complete in-memory trace, line-by-line table, and active-recall quiz covering lines 11–49.

---

## 3. `backend/api.http`

```http
1: POST http://localhost:9090/register HTTP/1.1
2: Content-type: application/json
3:
4: {
5:     "name": "Kunal Raj Thakur",
6:     "username": "kunal_raj_dev",
7:     "email" : "kunal@example.com",
8:     "password" : "mypassword123"
9: }
```

* **Line 1:** Method (`POST`), full URL (`http://localhost:9090/register`), and protocol (`HTTP/1.1`).
* **Line 2:** Tells Express the body is JSON so `express.json()` parses it into `req.body`. *(Note: HTTP header names are case-insensitive, so both `Content-Type` and `Content-type` work, while `Content_type` with an underscore fails.)*
* **Line 3 (Empty Line):** Mandatory HTTP protocol boundary separating headers from the JSON body.
* **Lines 4–9:** Valid JSON payload (strict double quotes `"` on keys and strings, no trailing comma after `"mypassword123"`).
* **Tip for adding `POST /login` later:** In `api.http`, separate multiple requests using three hashes (`###`) on its own line—REST Client adds a separate **Send Request** button above each request block!
