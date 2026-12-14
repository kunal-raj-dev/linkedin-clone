# Concept Deep Dive: Authentication, Hashing & Security

---

## 1. Hashing (`bcrypt`) vs. Encryption

| Feature | Encryption (Two-Way) | Hashing (`bcrypt`, One-Way) |
| :--- | :--- | :--- |
| **Can you reverse it?** | Yes, with the secret key | **No**—mathematically one-way |
| **Use case** | Credit cards, encrypted messages | **Passwords** |
| **How verification works** | Decrypt and compare | Hash incoming attempt with same salt and compare hashes |

### Anatomy of a `bcrypt` Hash in Your Database
When `bcrypt.hash("mypassword123", 10)` runs, it produces a 60-character string like:
```text
$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
└─┬┘└┬┘└──────────22-char Salt─────────┘└────────31-char Hash────────┘
  │  └── Cost / Salt Rounds (2^10 = 1,024 iterations)
  └───── bcrypt algorithm version
```
* **Why two users with `"mypassword123"` get completely different hashes:** `bcrypt` creates a brand-new random 22-character **salt** every time! This stops hackers from using precomputed lookup tables (*rainbow tables*) to crack thousands of passwords at once.
* **Why `bcrypt.compare(plain, storedHash)` works:** `bcrypt.compare` reads the salt right out of the first 29 characters of `storedHash`, runs the exact same math on `plain`, and checks if the output matches.

---

## 2. Stateful DB Tokens (What We Use in Phase 2) vs. Stateless JWT

In `user.model.js`, you added `token: { type: String, default: "" }`. When we build `POST /login`, we will generate a random string (`crypto.randomBytes(32).toString("hex")`) and save it inside `user.token`.

* **Why we use DB tokens right now instead of JWT (`jsonwebtoken`):**
  1. **Zero extra magic:** You can open MongoDB Atlas and literally see `token: "a4f9..."` appear when a user logs in.
  2. **Instant logout / revocation:** Clearing `user.token = ""` in MongoDB immediately logs the user out everywhere. (Stateless JWTs cannot be easily revoked before expiry without adding a token blacklist.)
  3. **Simple lookup:** Protected routes (`POST /post`, `POST /update_profile_data`) simply run `User.findOne({ token })` to know exactly who is logged in.
* **When real production apps move to JWT / HTTP-Only Cookies:** At massive scale (millions of requests/sec), avoiding one DB lookup per request using signed JWTs reduces database load. Learning stateful DB tokens first makes JWT crystal clear later!

---

## 3. Secret Hygiene (`.env` + `.gitignore`)

* **Rule:** Never hardcode MongoDB URLs, usernames, passwords, or API keys inside `.js` files.
* **Why:** Even if you delete a password in a later Git commit, Git history remembers every previous commit forever. Keeping `.env` listed on its own line in `.gitignore` stops secrets from ever entering Git in the first place.
