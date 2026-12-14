# Active To-Dos (Right Now)

Work through these in exact order. Only check off a box once you have seen the real output in your terminal, REST Client, and MongoDB Atlas.

---

## Immediate To-Dos (Today's Target)

1. **[ ] Restart the Backend with `nodemon` (`npm run dev`)**
   - In your terminal currently running `node server.js`, press `Ctrl + C`.
   - Confirm your prompt is inside `c:\Users\kunal\Desktop\linkdinclone\backend>` and run:
     ```powershell
     npm run dev
     ```
   - Confirm you see **both** green-light lines:
     - `Connected to MongoDB!`
     - `Server is running on port 9090`
   - *Why restart?* Your running `node server.js` process booted before `unique: true` and `fieldOfStudy` schema fixes were finalized, and `nodemon` will auto-restart on future file saves.

2. **[ ] Test Case 1 — Successful Signup (`POST /register`)**
   - Open [backend/api.http](../../backend/api.http).
   - Click **Send Request** above line 1.
   - Expected response: `HTTP/1.1 201 Created` and:
     ```json
     {
       "message": "User created successfully!"
     }
     ```

3. **[ ] Test Case 2 — Duplicate Protection**
   - Click **Send Request** a **second time** without changing anything.
   - Expected response: `HTTP/1.1 400 Bad Request` and:
     ```json
     {
       "message": "User with this email or username already exists"
     }
     ```

4. **[ ] Verify Live Documents in MongoDB Atlas**
   - Open MongoDB Atlas in your browser → **Browse Collections** → expand **`linkedin_clone`**.
   - Check **`users`**: confirm 1 document exists, `password` starts with `$2b$10$...` (hashed, NOT `"mypassword123"`), and `profilePicture` is `"default.jpg"`.
   - Check **`profiles`**: confirm 1 document exists and its `userId` matches Kunal's exact `_id` from `users`.

5. **[ ] Complete the Self-Check Quiz**
   - Before writing `POST /login`, answer the 5 questions at the bottom of [current-task-post-register.md](../03_Current_Task_and_Learnings/current-task-post-register.md) to verify you truly own every line you wrote.

---

## Next Up (Immediately After Step 4 Passes)

6. **[ ] Design & Build `POST /login`**
   - Read [next-up-post-login-design.md](../03_Current_Task_and_Learnings/next-up-post-login-design.md) first so you understand *why* every line exists before coding.
   - Implement `login` in [backend/controllers/user.controller.js](../../backend/controllers/user.controller.js).
   - Wire `router.route("/login").post(login);` in [backend/routes/user.routes.js](../../backend/routes/user.routes.js).
   - Test 3 cases in `api.http`: valid login (`200` + `{ token }`), wrong password (`400`), and non-existent email (`404`).
