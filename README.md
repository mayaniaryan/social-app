# Social Monorepo

Instagram/Facebook-style social platform with:
- `apps/api` - NestJS API (auth, profiles, feed, social graph, chat, notifications, moderation).
- `apps/web` - Next.js web client.
- `apps/mobile` - Expo React Native mobile client.
- `packages/types` - Shared TypeScript contracts.
- `infra` - Docker compose + environment templates.

## Deploy online (share with friends)

See **[DEPLOY.md](./DEPLOY.md)** — Render or Vercel + Render (~30–60 min).

## Quick Start (local)

1. Install dependencies:
   - `npm install`
2. Start infrastructure (Docker required):
   - `docker compose -f infra/docker-compose.yml up -d`
   - Wait until Postgres and Redis report healthy (first start may take a minute).
3. Configure environment:
   - Copy `apps/api/.env.example` to `apps/api/.env` (Nest loads env from the API package when using workspace scripts).
   - Copy `apps/web/.env.example` to `apps/web/.env.local` for the browser API base URL.
4. Database:
   - `npm run prisma:generate -w @social/api`
   - `npm run prisma:migrate:deploy -w @social/api` — applies the initial migration to Postgres.
5. Run apps:
   - API: `npm run dev -w @social/api`
   - Web: `npm run dev -w @social/web`
   - Mobile: `npm run dev -w @social/mobile`

During schema development, use `npm run prisma:migrate -w @social/api` to create and apply new migrations interactively (requires a running database).

## API Key Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/feed`
- `POST /api/posts`
- `POST /api/social/follow/:userId`
- `POST /api/chat/message`
- `GET /api/notifications`
- `POST /api/moderation/report`
- `GET /api/health`
