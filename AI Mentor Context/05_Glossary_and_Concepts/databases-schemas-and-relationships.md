# Concept Deep Dive: Databases, Schemas & Relationships

---

## 1. MongoDB Alone vs. MongoDB + Mongoose

* **Raw MongoDB** is **schema-less**: it will happily let you save `{ name: "Kunal" }` in one document and `{ potato: 123 }` in the next inside the same `users` collection. That flexibility causes runtime crashes when your frontend expects `user.email` and gets `undefined`.
* **Mongoose** adds a strict **Schema (blueprint)** inside your Node server:
  * Enforces types (`String`, `Number`, `Boolean`, `Date`, `ObjectId`)
  * Enforces constraints (`required: true`, `unique: true`)
  * Fills defaults automatically (`default: "default.jpg"`, `default: true`)
  * Simplifies querying (`User.findOne`, `Profile.findOne(...).populate("userId")`).

---

## 2. Why Collections Have Plural Names (`"User"` -> `users`)

When you write:
```js
const User = mongoose.model("User", UserSchema);
```
Mongoose automatically takes `"User"`, lowercases it, and pluralizes it into **`users`** in MongoDB Atlas (`"Profile"` -> `profiles`, `"Post"` -> `posts`, `"Comment"` -> `comments`, `"ConnectionRequest"` -> `connectionrequests`).

---

## 3. Embedding vs. Referencing (`ref: "User"`) — The Most Important DB Design Decision

In MongoDB, when Data A belongs to Data B, you have two choices:

| Strategy | When We Use It in LinkedIn Clone | Example | Why? |
| :--- | :--- | :--- | :--- |
| **Embedding (Sub-Schema Array)** | Small, bounded lists owned exclusively by one parent | `education: [educationSchema]` and `pastWork: [workSchema]` inside **`Profile`** | A user only has ~2–10 jobs or degrees. Fetching the `Profile` fetches the entire resume in 1 fast query. |
| **Referencing (`ObjectId` + `ref`)** | Shared entities, security boundaries, or huge/unbounded lists | **`Profile.userId` -> `User`**, **`Post.userId` -> `User`**, **`Comment.postId` -> `Post`** | Keeping `User` separate keeps login fast/secure. Keeping `Comment` separate allows 10,000+ comments on a viral post without hitting MongoDB's 16 MB document limit. |

---

## 4. How `.populate()` Uses `ref` Later in Phase 3

Inside `Post`, we only store `userId: ObjectId("675...")`—we do **not** duplicate the author's name and avatar inside every post.
* **Why NOT copy `name` and `profilePicture` into every `Post`?** If Kunal changes his profile picture or name, you would have to update 500 old `Post` and `Comment` documents!
* **Instead:** When fetching posts (`GET /posts`), `Post.find().populate("userId", "name username profilePicture")` follows `ref: "User"` and joins Kunal's latest name and avatar on the fly.

---

## Check Your Understanding

1. **Why do we embed `pastWork` inside `Profile`, yet keep `Comment` in its own collection instead of embedding comments inside `Post`?**
   <details>
   <summary>Check Answer</summary>
   `pastWork` is small (a handful of jobs per person), so embedding keeps profile reads fast. Comments on a viral post can grow into thousands of records—storing them in their own collection linked by `postId` prevents `Post` documents from becoming huge or slow to update.
   </details>

2. **What happens if Kunal updates his `profilePicture` later—do old `Post` documents need updating?**
   <details>
   <summary>Check Answer</summary>
   No! Because `Post` stores only `userId` (`ref: "User"`), `.populate("userId")` automatically reads his updated `profilePicture` from `users`.
   </details>
