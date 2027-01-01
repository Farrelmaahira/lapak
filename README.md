# Lapak

Next.js, Prisma 7 (PostgreSQL), Better Auth, Zod, Tailwind, Vitest.

## Setup

```bash
npm install
cp .env.example .env   # lalu isi BETTER_AUTH_SECRET
docker run -d --name lapak-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=lapak -p 127.0.0.1:5432:5432 postgres:17-alpine
npx prisma migrate dev
npm run dev
```

Prisma ditahan di v7 karena Better Auth belum mendukung v8.
