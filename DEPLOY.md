# Deploy online (friends can use it)

Fastest path: **Render** (API + DB + Redis + Web) or **Vercel (web) + Render (API)**.

Estimated time: **30–60 minutes** if you have a GitHub account.

## Before you deploy

1. Push this repo to GitHub.
2. Generate strong secrets (do not use `dev-secret` in production):
   - `JWT_SECRET` — long random string
   - `JWT_REFRESH_SECRET` — another long random string

## Option A — Render (all-in-one)

1. Go to [render.com](https://render.com) → **New** → **Blueprint**.
2. Connect your GitHub repo and use `render.yaml` at the repo root.
3. After deploy, open the **social-web** service → **Environment**:
   - Set `NEXT_PUBLIC_API_URL` to your API URL + `/api`, e.g. `https://social-api-xxxx.onrender.com/api`
4. Open **social-api** → **Environment**:
   - Set `CORS_ORIGINS` to your web URL, e.g. `https://social-web-xxxx.onrender.com`
5. Redeploy web + API if you changed env vars.
6. Optional: in Render shell for API (or locally against prod DB):
   ```bash
   npx prisma db seed
   ```
   Demo account: `demo@example.com` / `password123`

Share the **web URL** with friends. Each person should **Register** with their own email.

## Option B — Vercel (web) + Render (API only)

### API on Render

1. **New Web Service** → Docker → `Dockerfile.api`, root directory `.`
2. Add **PostgreSQL** and **Redis** from Render dashboard; link `DATABASE_URL` and `REDIS_URL`.
3. Set env: `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGINS` (your Vercel URL).

### Web on Vercel

1. [vercel.com](https://vercel.com) → Import repo.
2. **Root Directory**: `apps/web`
3. **Environment variable**: `NEXT_PUBLIC_API_URL` = `https://YOUR-API.onrender.com/api`
4. Deploy.

## After deploy — how friends use it

1. Open your public web link.
2. Click **Register** (each friend uses their own email).
3. Copy **user id** from the page to follow / message each other.
4. Create posts with an image URL (e.g. `https://picsum.photos/800/600`).

## Local vs production

| Variable | Local | Production |
|----------|-------|------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000/api` | `https://your-api.../api` |
| `CORS_ORIGINS` | `http://localhost:3000` | `https://your-web...` |
| `DATABASE_URL` | Docker Postgres | Render Postgres URL |
| `REDIS_URL` | Docker Redis | Render Redis URL |

## Free tier notes

- Render free services **sleep** after inactivity; first load may take ~1 minute.
- For always-on, use a paid plan or Railway/Fly with a small instance.
