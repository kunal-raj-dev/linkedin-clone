# LinkedIn Clone (Full-Stack MERN + Next.js)

A decoupled full-stack LinkedIn Clone built from scratch with **Node.js**, **Express**, **MongoDB + Mongoose**, and **Next.js**.

## Tech Stack

- **Backend (`backend/`):** Node.js (ESM), Express 4, Mongoose 8, MongoDB Atlas, `bcrypt`, `multer`, `pdfkit`
- **Frontend (`frontend/`):** Next.js 16 (App Router), React 19, Tailwind CSS v4
- **API Testing:** VS Code REST Client (`backend/api.http`)
- **Project Learning Docs (`AI Mentor Context/`):** Step-by-step progress tracker, architecture decisions, glossary, and line-by-line code walkthroughs

---

## Project Structure

```text
├── AI Mentor Context/   # Structured learning & architecture documentation
├── backend/             # Express API server, Mongoose models, routes & controllers
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example     # Environment variable template
│   ├── api.http         # REST Client requests for local testing
│   └── server.js
└── frontend/            # Next.js web application
```

---

## Getting Started (Local Setup)

### 1. Clone the repository
```bash
git clone https://github.com/kunal-raj-dev/linkedin-clone.git
cd linkedin-clone
```

### 2. Configure and run the Backend
```bash
cd backend
npm install
cp .env.example .env
```
Fill in your MongoDB Atlas credentials inside `backend/.env`, then start the development server:
```bash
npm run dev
```
The API server runs at `http://localhost:9090`.

### 3. Run the Frontend *(Phase 4+)*
```bash
cd frontend
npm install
npm run dev
```

---

## License

This project is licensed under the [MIT License](./LICENSE).
