# Role-Based Decision Simulation Platform

MERN app where students assume professional roles (manager, engineer, healthcare, etc.), make decisions through branching scenarios, and get immediate + long-term consequences with analytics.

## Dev

From repo root:

```bash
npm run dev
```

Client: Vite React (default `http://localhost:5173`)  
Server: Express API (default `http://localhost:8080`)

## Environment

Create `server/.env`:

```bash
PORT=8080
MONGODB_URI=mongodb://127.0.0.1:27017/rbdsim
JWT_SECRET=change-me
CLIENT_ORIGIN=http://localhost:5173
```

