# Deployment Runbook

## Prerequisites
- Docker and Docker Compose
- Managed PostgreSQL and Redis in production
- S3-compatible storage bucket

## Environment Variables
Copy `.env.example` and configure production values:
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `REDIS_URL`
- `S3_ENDPOINT`
- `S3_BUCKET`
- `S3_ACCESS_KEY`
- `S3_SECRET_KEY`

## Build and Deploy
1. Build API image from `apps/api/Dockerfile`.
2. Build web image from `apps/web/Dockerfile`.
3. Deploy both behind HTTPS reverse proxy.
4. Run Prisma migrations:
   - `npm run prisma:migrate -w @social/api`
5. Verify health endpoint:
   - `GET /api/health`

## Backup Strategy
- Daily PostgreSQL backup.
- Weekly restore drill.
- Object storage versioning for media recovery.
