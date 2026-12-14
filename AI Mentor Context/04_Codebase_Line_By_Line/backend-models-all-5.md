# All 5 Mongoose Models — Complete Code & Line-by-Line Guide

Every collection in `linkedin_clone` links back to **`User`** via MongoDB's unique `_id` (`ObjectId`).

```mermaid
erDiagram
    USER ||--|| PROFILE : "1-to-1 (userId)"
    USER ||--o{ POST : "writes many (userId)"
    POST ||--o{ COMMENT : "has many (postId)"
    USER ||--o{ COMMENT : "authors (userId)"
    USER ||--o{ CONNECTION_REQUEST : "sends/receives (userId, connectionId)"
```

---

## 1. `backend/models/user.model.js` (Identity & Auth Passport)

```js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
  password: {
    type: String,
    required: true,
  },
  profilePicture: {
    type: String,
    default: "default.jpg",
  },
  token: {
    type: String,
    default: "",
  },
});

const User = mongoose.model("User", UserSchema);

export default User;
```

### Key Line-by-Line Mechanics
* **`required: true`:** Mongoose blocks `.save()` if the field is missing or empty, preventing half-broken records from entering MongoDB.
* **`unique: true`:** Tells MongoDB to build a **unique index** on `username` and `email`. *(Lesson learned: Mongoose silently ignores misspelled keys like `unqiue: true` without warning!)*
* **`password` (`String`):** Stores the 60-character `bcrypt` hash (`"$2b$10$..."`), never plain text.
* **`profilePicture: { type: String, default: "default.jpg" }`:** Stores only the image filename, not raw binary image bytes.
* **`token: { type: String, default: "" }`:** Starts empty during signup; filled with a random hex string when the user logs in (`POST /login`).
* **`mongoose.model("User", UserSchema)`:** Takes singular PascalCase `"User"` and automatically creates/reads the lowercase plural collection **`users`** in MongoDB Atlas.

---

## 2. `backend/models/profile.model.js` (Resume & Career Data)

```js
import mongoose from "mongoose";

const educationSchema = new mongoose.Schema({
    school:{
        type: String,
        default: "",
    },
    degree: {
        type: String,
        default : "",
    },
    fieldOfStudy: {
        type: String,
        default: "",
    },
});

const workSchema = new mongoose.Schema({
  company: {
    type: String,
    default: "",
  },
  position: {
    type: String,
    default: "",
  },
  years: {
    type: String,
    default: "",
  },
});

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  bio: {
    type: String,
    default: "",
  },
  currentPost: {
    type: String,
    default: "",
  },
  pastWork: {
    type: [workSchema],
    default: [],
  },
  education: {
    type: [educationSchema],
    default: [],
  },
});

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;
```

### Key Line-by-Line Mechanics & Subtle Traps
* **Why `educationSchema` and `workSchema` are written ABOVE `profileSchema`:** JavaScript `const` variables are not initialized before their line runs (*Temporal Dead Zone*). Putting `profileSchema` at the top would throw `ReferenceError: Cannot access 'workSchema' before initialization`.
* **Embedded Sub-Schemas (`[workSchema]`, `[educationSchema]`):** Putting a schema inside `[ ]` tells Mongoose *"this is an array of structured objects"*. Because a user only has a handful of jobs/schools, embedding them directly inside `Profile` loads the entire resume in one fast database query.
* **`userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }`:** Stores the `User._id` pointer. `ref: "User"` tells Mongoose which model to look up when we call `.populate("userId")` in Phase 3 to attach the user's `name`, `username`, and `profilePicture`.

---

## 3. `backend/models/post.model.js` (Feed Posts)

```js
import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    body: {
        type: String,
        required: true,
    },
    likes:{
        type: Number,
        default: 0,
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    media: {
        type: String,
        default: "",
    },
    active: {
        type: Boolean,
        default: true,
    },
    fileType: {
        type: String,
        default: "",
    },
});

const Post = mongoose.model("Post" , PostSchema);

export default Post;
```

### Key Line-by-Line Mechanics & Subtle Traps
* **CRITICAL JS TRAP — `default: Date.now` (NO parentheses!) vs `Date.now()`:**
  * `Date.now` passes the **function** so Mongoose calls it fresh *every time* a new post is saved.
  * `Date.now()` (with `()`) would evaluate **once when `server.js` boots**, giving every post created all week the exact same stale boot timestamp!
* **`media` + `fileType`:** Store only the saved filename (via `Multer`) and extension (`"png"`, `"jpg"`), keeping large binary files out of MongoDB.
* **`active: { type: Boolean, default: true }` (Soft Delete):** When a user deletes a post, we flip `active` to `false` instead of erasing the document permanently.

---

## 4. `backend/models/comment.model.js` (Post Comments)

```js
import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
  },
  body: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Comment = mongoose.model("Comment", CommentSchema);

export default Comment;
```

### Why Comments Live in Their Own Collection (Not Inside `Post`)
A viral post can collect 10,000+ comments. MongoDB limits a single document to 16 MB, and rewriting a massive `Post` document for every comment edit/delete is slow. Storing comments in `comments` with `postId` + `userId` scales cleanly.

---

## 5. `backend/models/connection.model.js` (Networking Requests)

```js
import mongoose from "mongoose";

const connectionRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  connectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  status_accepted: {
    type: Boolean,
    default: null,
  },
});

const ConnectionRequest = mongoose.model("ConnectionRequest", connectionRequestSchema);

export default ConnectionRequest;
```

### Why `status_accepted` Defaults to `null` (3-State Boolean)
* `null` = **Pending** (request sent, receiver hasn't responded yet)
* `true` = **Accepted** (both users are connected)
* `false` = **Rejected** (request declined)
* If it defaulted to `false`, pending requests and rejected requests would look identical!
* Mongoose names this collection **`connectionrequests`** (lowercase + pluralized).
