# Next Up Design: `POST /login` (Read Before Coding!)

Once you finish verifying `POST /register` in `api.http` and MongoDB Atlas, our next feature is **`POST /login`**. Following our **"Why First"** protocol, read this conceptual design before writing a single line of code.

---

## 1. What Problem Does `POST /login` Solve?

Registration stores the user's account in `users`. Now an existing user needs a way to:
1. Prove they know their password.
2. Receive a **session token** so future LinkedIn actions (`Create Post`, `Like`, `Comment`, `Connect`, `Update Profile`) know *who* is calling the API without asking for their password on every click.

---

## 2. The 5-Step Login Algorithm (Plain English)

```text
POST /login { email, password }
   │
   ├── 1. Missing email or password? ──────────────► 400 "All fields are required"
   │
   ├── 2. Find user: User.findOne({ email })
   │      └── User is null? ───────────────────────► 404 "User does not exist"
   │
   ├── 3. Compare password: bcrypt.compare(password, user.password)
   │      └── isMatch === false? ──────────────────► 400 "Invalid credentials"
   │
   └── 4. Generate 32-byte random hex token via node:crypto
          Save on user.token -> await user.save() ──► 200 { "token": "..." }
```

---

## 3. Conceptual "Doing vs. Not Doing" Choices for `POST /login`

* **Why `bcrypt.compare(plainPassword, user.password)` and NOT `===`?**
  `user.password` in MongoDB is `"$2b$10$..."`, NOT `"mypassword123"`. Comparing strings with `===` would always be `false`. Also, you never compare two calls to `bcrypt.hash(plainPassword, 10)` because each call generates a new random salt! `bcrypt.compare` extracts the exact salt stored inside `user.password`, hashes `plainPassword` with that salt, and compares the result.
* **Why `crypto.randomBytes(32).toString("hex")` (saved in `user.token`) and NOT JWT yet?**
  Storing a random 64-character token directly in `user.token` lets you literally **see the active login token inside MongoDB Atlas**, understand stateful token lookup (`User.findOne({ token })`), and invalidate a session simply by clearing `user.token`. (See [doing-vs-not-doing-decisions.md](../06_Architecture_and_Decisions/doing-vs-not-doing-decisions.md) for how this compares to JWT.)
* **Why `POST /login` and NOT `GET /login`?**
  Passwords must travel inside the encrypted/hidden HTTP `POST` body, never inside URL query parameters (`GET /login?password=...`).
