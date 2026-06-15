# Curric AI Bot — Frontend

Public frontend for the **UNSW Curric AI Bot**. Built with React, Vite, and Tailwind CSS. Production builds are served with Nginx inside Docker.

> **Note:** This repository contains UI code only. API keys, admin accounts, and database credentials live in the **private backend** deployment — never in this repo.

---

## Tech Stack

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Docker](https://www.docker.com/) + [Nginx](https://www.nginx.com/)

---

## Prerequisites

- Node.js 18+
- npm 9+
- A running backend API (FastAPI) for full functionality

---

## Local Development

```bash
npm install
cp .env.example .env   # optional; defaults work with Vite proxy
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Vite proxies API traffic to the backend:

| Frontend path | Proxied to |
|---------------|------------|
| `/api/*`      | `http://localhost:8000/api/*` |
| `/admin/*`    | `http://localhost:8000/admin/*` |

Start the backend on **port 8000** before testing chat, auth, or admin features.

### Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | *(empty)* | Backend origin. Leave empty to use same-origin paths (`/api`, `/admin`) via the Vite dev proxy or Nginx. Set only when the API is on another host, e.g. `http://localhost:8000`. |

Copy `.env.example` to `.env` and adjust if needed. **Do not commit `.env`.**

---

## Production (Docker)

```bash
docker build -t curric-ai-frontend .
docker run -d -p 8080:80 --name curric-ai-frontend curric-ai-frontend
```

Open [http://localhost:8080](http://localhost:8080).

### Backend dependency

The included `default.conf` proxies `/api` and `/admin` to `http://backend:8000`. That hostname resolves only when the frontend container shares a Docker network with a service named `backend` (for example via the full project `docker-compose.yml` in the private monorepo).

If you run this image alone, either:

1. Attach it to the same Docker network as your backend and name the backend service `backend`, or  
2. Build a static bundle (`npm run build`) and host `dist/` behind your own reverse proxy.

---

## Routes

| Path | Description |
|------|-------------|
| `/` | Main chat UI |
| `/login` | Student OTP login |
| `/adminlogin` | Admin OTP login (access enforced by backend) |
| `/admin` | Admin dashboard (requires authenticated admin session) |

Nginx uses `try_files` so direct URL access works with React Router.

---

## Project Structure

```
├── src/
│   ├── APPv2/          # Chat UI
│   ├── Admin/          # Admin dashboard
│   ├── components/     # Shared components
│   ├── config/api.js   # apiFetch helper + VITE_API_URL
│   └── utils/          # Client-side validation helpers
├── index.html
├── vite.config.mjs     # Dev server + API proxy
├── Dockerfile
├── nginx.conf          # Rate limits + global nginx settings
├── default.conf        # SPA routing + API reverse proxy
└── package.json
```

---

## Security

- No secrets belong in this repository.
- Authentication uses HttpOnly session cookies (`credentials: "include"`).
- Admin access is validated server-side; the frontend only exposes routes.
- Client-side file/message limits in `src/utils/security.js` mirror backend rules but are not a security boundary.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production assets to `dist/` |
| `npm run start` | Preview production build locally |

---

## Group Members

z5515481 Haoyuan Ma · z5504276 Weidong Kong · z5498124 Sahatsawat Mahattanavuttakorn · z5448528 Jingting Zhou · z5255218 Haochen(Aiden) Shi · z5436001 Jiaming Wang
