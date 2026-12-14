# Verification Checklist (Proof Before Moving On)

**Rule:** Never move to the next feature until you have verified **all three layers**: Terminal → HTTP Client → MongoDB Atlas.

---

## The 3-Layer Proof Check

| Layer | What to Verify | Passing Evidence for `POST /register` |
| :--- | :--- | :--- |
| **1. Backend Terminal** | Server booted cleanly without errors | Shows `Connected to MongoDB!` and `Server is running on port 9090` |
| **2. HTTP Client (`api.http`)** | Exact HTTP status + JSON body for both success and error paths | 1st click: `201` `{"message": "User created successfully!"}` <br> 2nd click: `400` `{"message": "User with this email or username already exists"}` |
| **3. MongoDB Atlas** | Correct database (`linkedin_clone`), collections (`users`, `profiles`), field values, and relational IDs | Inside `linkedin_clone.users`: <br> • `password`: `"$2b$10$..."` <br> • `profilePicture`: `"default.jpg"` <br> • `active`: `true` <br> • `token`: `""` <br> Inside `linkedin_clone.profiles`: <br> • `userId` equals `users._id` <br> • `pastWork`: `[]`, `education`: `[]` |

---

## Expected MongoDB Atlas Document Shapes

When you open MongoDB Atlas after clicking **Send Request**, your two documents should look like this:

### Inside `linkedin_clone.users`
```json
{
  "_id": "ObjectId('...')",
  "name": "Kunal Raj Thakur",
  "username": "kunal_raj_dev",
  "email": "kunal@example.com",
  "active": true,
  "password": "$2b$10$...(60-char bcrypt hash)...",
  "profilePicture": "default.jpg",
  "token": "",
  "__v": 0
}
```

### Inside `linkedin_clone.profiles`
```json
{
  "_id": "ObjectId('...')",
  "userId": "ObjectId('...exact same _id as User above...')",
  "bio": "",
  "currentPost": "",
  "pastWork": [],
  "education": [],
  "__v": 0
}
```

> **Conceptual Note on `__v`:** Mongoose automatically adds `__v: 0` (the internal version key) to every document. You do not write it in your schema—it just tells you Mongoose created that document!
