# System Architecture Blueprint (Full-Stack Overview)

This diagram shows the complete target architecture across Phases 1–5—highlighting what runs where, and the strict boundaries between layers.

---

## Full-Stack System Map

```mermaid
flowchart TB
    subgraph Client["Frontend App — Next.js + React (Port 3000, Phases 4–5)"]
        UI["Pages (Landing, Auth, Feed, Profile, Network)"]
        Redux["Redux Toolkit Store (authSlice, postSlice)"]
        Axios["Axios HTTP Client (baseURL: localhost:9090)"]
        UI --> Redux --> Axios
    end

    subgraph DevTest["Phase 1–3 Testing Tool (Active Now)"]
        HTTP["VS Code REST Client (backend/api.http)"]
    end

    subgraph Backend["Backend API Server — Node.js + Express (Port 9090)"]
        MW["Middleware Pipeline (cors -> express.json -> multer)"]
        Routes["Routes Layer (user.routes.js, posts.routes.js)"]
        Ctrl["Controllers Layer (Validation, bcrypt, Business Logic, pdfkit)"]
        Models["Mongoose Models (User, Profile, Post, Comment, ConnectionRequest)"]
        MW --> Routes --> Ctrl --> Models
    end

    subgraph Storage["Storage Layer"]
        Atlas[("MongoDB Atlas Cloud — DB: linkedin_clone")]
        Disk[("backend/uploads/ (Avatars, Post Media, Temp PDFs — Phase 3)")]
    end

    Axios -- "HTTP + JSON / Multipart" --> MW
    HTTP -- "Direct API Testing (Before UI)" --> MW
    Models -- "mongoose queries/saves" --> Atlas
    Ctrl -- "Multer / PDFKit" --> Disk
```

---

## Strict Layer Responsibilities (Who Does What—and What They NEVER Do)

| Layer | Responsible For | **NEVER** Does |
| :--- | :--- | :--- |
| **`server.js`** | Boots DB first, attaches global middleware (`cors`, `express.json`), mounts route modules, opens port `9090` | Never holds signup/post business logic or database queries directly |
| **`routes/*.routes.js`** | Maps HTTP Verb + URL (`POST /register`) to the matching controller function | Never touches `req.body`, `bcrypt`, or Mongoose models |
| **`controllers/*.controller.js`** | Validates inputs, handles `try/catch`, hashes passwords, runs Mongoose queries, picks HTTP status codes (`200`/`201`/`400`/`404`/`500`) | Never defines raw Mongoose schemas or renders HTML pages |
| **`models/*.model.js`** | Defines data shape, types, defaults, unique indexes, and `ref` pointers | Never handles HTTP `req` or `res` objects |
| **`frontend/` (Phases 4–5)** | Renders UI, manages client state (Redux), calls Express over Axios | Never connects directly to MongoDB Atlas or holds DB credentials |
