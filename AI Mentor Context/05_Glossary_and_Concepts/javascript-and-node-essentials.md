# Concept Deep Dive: JavaScript & Node.js Essentials Used Here

These 6 JavaScript/Node.js mechanics appear throughout your backend code—mastering them now removes 80% of beginner confusion.

---

## 1. ES Modules (`import` / `export`) & The `.js` Rule
* **Why `"type": "module"` in `backend/package.json`?** Lets you write modern `import express from "express"` instead of legacy `const express = require("express")`.
* **Named Export vs Default Export:**
  * `export default User;` -> `import User from "../models/user.model.js";` (caller picks any name, no `{ }`).
  * `export const register = ...` -> `import { register } from "../controllers/user.controller.js";` (`{ }` required, exact spelling required).
* **Why `.js` is mandatory on local paths:** Node's ESM loader does **not** guess `.js` automatically. Writing `"../models/user.model"` without `.js` crashes immediately with `ERR_MODULE_NOT_FOUND`.

---

## 2. `async / await` & Why Node Doesn't Freeze
Talking to MongoDB Atlas over the internet takes ~50–300 milliseconds (an eternity for a CPU!).
* Marking a function `async` allows using `await` before Promises (`mongoose.connect(...)`, `User.findOne(...)`, `bcrypt.hash(...)`, `newUser.save()`).
* While `await` waits for Atlas to reply, Node's **Event Loop** keeps serving other incoming users—it does **not** freeze the server.
* **Golden rule:** Every `await` inside an Express 4 controller MUST sit inside `try { ... } catch (error) { ... }`, because Express 4 does not catch rejected Promises automatically.

---

## 3. Function Reference (`register`) vs Function Call (`register()`)
Look at `user.routes.js`:
```js
router.route("/register").post(register);   // CORRECT: hands the function to Express
router.route("/register").post(register()); // BUG: calls register() RIGHT NOW on startup!
```
Passing `register` without `()` hands Express the recipe so Express calls it *later* whenever a `POST /register` request arrives.

---

## 4. Function Reference Trap #2: `default: Date.now` vs `Date.now()`
Inside `post.model.js`:
```js
createdAt: { type: Date, default: Date.now }   // CORRECT: Mongoose calls Date.now() on each new post
createdAt: { type: Date, default: Date.now() } // BUG: evaluated ONCE when server boots!
```

---

## 5. Object Destructuring & Shorthand Properties
Inside `user.controller.js`:
```js
const { name, email, password, username } = req.body;
```
This is equivalent to writing 4 lines (`const name = req.body.name; ...`).
And when creating `newUser`:
```js
const newUser = new User({
  name,                    // shorthand for name: name
  email,                   // shorthand for email: email
  password: hashedPassword, // explicit because variable name differs from schema key
  username,                // shorthand for username: username
});
```

---

## 6. Logical Short-Circuiting (`||` Fallback)
Inside `server.js`:
```js
const PORT = process.env.PORT || 9090;
```
If `process.env.PORT` has a truthy value (like `"9090"` or Render's dynamic port `"10000"`), JavaScript returns that left side. If it is `undefined` or `""` (falsy), JavaScript falls back to `9090`.
