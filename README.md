# Express + TypeScript + Supabase Starter Template

> A clean, production-leaning **Express 5 + TypeScript + Supabase** starter template with
> **JWT authentication**, Zod validation, rate limiting, logging, tests, and migrations — ready on day one.

<p align="center">
  <img alt="Express" src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres-3FCF8E?logo=supabase&logoColor=white">
  <img alt="JWT" src="https://img.shields.io/badge/Auth-JWT-FB015B?logo=jsonwebtokens&logoColor=white">
  <img alt="Vitest" src="https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white">
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg">
</p>

A minimal, production-leaning **Express + TypeScript + Supabase** server with
**self-issued JWT auth**, organized around a clear **routes → controllers → handlers** flow.
Clone it, point it at a Supabase project, and start building.

**Keywords:** Express starter · TypeScript backend boilerplate · Supabase REST API ·
JWT authentication · Node.js server template · Postgres · Zod · Vitest.

> **Hey, I'm Mukthar** 👋 — [github.com/muhammed-mukthar](https://github.com/muhammed-mukthar)
>
> I built this as an **open-source Express + Supabase starter template** for the community.
> The goal is simple: the **best, easiest, cleanest** Express + Supabase template out there —
> just **clone it and start your project**. No boilerplate to untangle, no opinionated framework
> to fight. Sensible structure, working JWT auth, tests, linting, and migrations on day one.
>
> Free to use, fork, and build on. If it saves you time, a ⭐ on the repo means a lot. 🙏
> Made for the open-source community — thank you for using it!

## Features

- 🔐 **Self-issued JWT auth** — register / login / `me`, `bcrypt` password hashing, no third-party auth service
- 🧱 **Clean architecture** — strict **routes → controllers → handlers** separation, easy to scale
- 🗄️ **Supabase (Postgres)** — typed client, SQL migrations, per-user data scoping pattern
- ✅ **Zod validation** — every request body validated before any logic runs
- 🛡️ **Security built-in** — CORS allowlist, global + per-route rate limiting, 1 MB body cap, prod-safe error handling
- 📋 **Structured logging** — Winston with daily-rotated log files
- 🧪 **Tested** — Vitest + Supertest, ready to extend
- 🧹 **DX out of the box** — ESLint + Prettier, hot-reload dev server, fail-fast env validation
- 🚀 **Deploy-ready** — graceful shutdown (`SIGTERM`/`SIGINT`), works on Render / Railway / any Node host
- 📦 **Zero boilerplate to untangle** — clone, set env vars, start building

## Stack

- **Express 5** + **TypeScript**
- **Supabase** (Postgres) via `@supabase/supabase-js` (service-role key, server-side)
- **JWT auth** — `jsonwebtoken` + `bcryptjs` (self-issued, no third-party auth)
- **Zod** validation · **Winston** logging · **express-rate-limit**
- **Vitest** + Supertest · **ESLint** + **Prettier**

## The request flow

```
routes/       declare the path, attach middleware (requireAuth, rate limits),
              map to a controller function
controllers/  HTTP layer — validate input (Zod), read req.user, call a handler,
              shape the JSON response. Wrapped in asyncHandler.
handlers/     business logic — talk to Supabase, return plain data. No req/res.
```

Rule of thumb: **controllers never query the DB; handlers never touch `req`/`res`.**
Errors are thrown (`AppError`) and caught by one central error handler.

## Project structure

```
src/
  config/env.ts          validated env (fails fast on boot)
  app.ts                 builds the Express app (no listen)
  index.ts               boots server + graceful shutdown
  middleware/            requireAuth, rateLimiter, errorHandler
  routes/                index + auth + items
  controllers/           auth + items
  handlers/              auth + items (Supabase)
  schemas/               Zod schemas
  db/supabase.ts         shared client
  utils/                 logger, AppError, asyncHandler
  types/                 shared types + Express Request augmentation
tests/                   vitest + supertest
supabase/migrations/     SQL migrations
```

## Getting started

```bash
npm install
cp .env.example .env          # then fill in the values
# generate a strong JWT secret:  openssl rand -hex 32

# apply the database schema (see Migrations below), then:
npm run dev                   # http://localhost:3000
```

### Required env

| Var | Notes |
|---|---|
| `SUPABASE_URL` | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side key. **Bypasses RLS** — keep it secret. |
| `JWT_SECRET` | ≥ 16 chars, random |

Optional: `PORT`, `JWT_EXPIRES_IN` (default `7d`), `LOG_LEVEL`, `SERVICE_NAME`, `ALLOWED_ORIGINS`.

## API

| Method | Path | Auth | Body |
|---|---|---|---|
| `GET` | `/health` | — | — |
| `POST` | `/api/auth/register` | — | `{ email, password }` → `{ token, user }` |
| `POST` | `/api/auth/login` | — | `{ email, password }` → `{ token, user }` |
| `GET` | `/api/auth/me` | Bearer | → `{ user }` |
| `GET` | `/api/items` | Bearer | → `{ items }` |
| `POST` | `/api/items` | Bearer | `{ name, description? }` |
| `GET` | `/api/items/:id` | Bearer | — |
| `PUT` | `/api/items/:id` | Bearer | `{ name?, description? }` |
| `DELETE` | `/api/items/:id` | Bearer | — |

```bash
# register, then call a protected route
TOKEN=$(curl -s localhost:3000/api/auth/register \
  -H 'content-type: application/json' \
  -d '{"email":"a@b.com","password":"password123"}' | jq -r .token)

curl localhost:3000/api/auth/me -H "Authorization: Bearer $TOKEN"
```

## Migrations

SQL lives in `supabase/migrations/`. With the [Supabase CLI](https://supabase.com/docs/guides/local-development):

```bash
supabase link --project-ref <ref>
npm run db:migrate      # supabase db push
```

No CLI? Paste the contents of each file in `supabase/migrations/` into the
Supabase Studio **SQL Editor**, in order.

## Scripts

| Script | Does |
|---|---|
| `npm run dev` | Hot-reload dev server (ts-node + nodemon) |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run compiled server |
| `npm test` | Run Vitest suite |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |

## Deploy (Render / Railway / generic Node)

1. Build command: `npm install && npm run build`
2. Start command: `npm start`
3. Set env vars from `.env.example` in the host dashboard.

The server traps `SIGTERM`/`SIGINT` for clean rolling deploys.

## Adding a resource

Copy the `items` triplet: `routes/<x>.routes.ts` → `controllers/<x>.controller.ts`
→ `handlers/<x>.handler.ts`, add a Zod schema in `schemas/`, mount it in
`routes/index.ts`, and add a migration in `supabase/migrations/`.

## Security — everything you need to know

Read this section before shipping to production. Nothing here is a blocker for
local development, but each point matters once real users and real data exist.

### 1. The API is the security boundary (Supabase service-role key)

This server connects to Supabase with the **`SUPABASE_SERVICE_ROLE_KEY`**, which
has **full admin access and bypasses Row Level Security (RLS) entirely**.

- **Never expose the service-role key** to a browser, mobile app, or any client.
  It belongs **only** on the server, in environment variables — never in code,
  git, or a frontend bundle.
- Because RLS is bypassed, **your application code is the only thing protecting
  data**. Every handler that reads/writes user data must scope queries by the
  authenticated user (the `items` handler does this with `.eq('user_id', userId)`
  — follow that pattern for every owned resource).
- If you ever let a browser talk to Supabase directly (anon key), you **must**
  add RLS policies first. The migrations ship **without** RLS on purpose because
  the server is the gatekeeper here.

### 2. JWTs are stateless (no revocation by default)

Tokens are signed by this server and verified on each request. There is **no
server-side session store and no blocklist**, which means:

- A token stays valid until it **expires** (`JWT_EXPIRES_IN`, default `7d`).
- "Logout" on the client just deletes the token locally — the token itself is
  **still valid** until expiry. There is no way to forcibly kill it as shipped.
- If a token leaks, an attacker can use it until it expires.

**Hardening options** (add when you need them):

- Shorten `JWT_EXPIRES_IN` (e.g. `15m`) and add **refresh tokens** stored in the DB.
- Maintain a **token/`jti` blocklist** (or a `tokens_valid_after` timestamp per
  user) checked in `requireAuth` to support real logout and revocation.
- Bump a per-user `token_version` claim and reject tokens with a stale version.

### 3. Secrets management

- **`JWT_SECRET`** signs every token. Use a long random value
  (`openssl rand -hex 32`), keep it out of git, and **rotate it** if leaked
  (rotating invalidates all existing tokens — which is also your emergency
  "log everyone out" switch).
- **`.env` is gitignored** — keep it that way. Commit only `.env.example` with
  placeholders. Set real values in your host's environment dashboard.
- **Rotate any secret that has ever been committed**, even briefly. Treat git
  history as public.
- Use **different keys per environment** (dev / staging / prod). Never reuse
  prod secrets locally.

### 4. Passwords

- Passwords are hashed with **bcrypt** (`bcryptjs`, 10 salt rounds) before
  storage. **Plaintext passwords are never stored, logged, or returned.**
- Login returns the **same generic 401** for "no such user" and "wrong password"
  to avoid **email/account enumeration**.
- The register schema enforces a minimum length. For production, consider adding
  a breached-password check (e.g. Have I Been Pwned k-anonymity API) and a
  stronger policy.

### 5. Rate limiting

- A **global limiter** (300 req / 15 min per IP) is a safety net on all routes.
- `/auth/login` and `/auth/register` use a **stricter limiter** (10 / min) to
  slow brute-force and credential-stuffing.
- The store is **in-memory**: limits reset on restart and are **not shared across
  multiple instances**. For horizontally-scaled deploys, swap in a shared store
  (e.g. Redis via `rate-limit-redis`) using the limiter's `store` option.
- If you run behind a proxy/load balancer (Render, Railway, Nginx), set
  `app.set('trust proxy', 1)` so per-IP limits use the real client IP, not the
  proxy's.

### 6. CORS

- Configured via `ALLOWED_ORIGINS` (comma-separated). In production, **set an
  explicit allowlist**.
- When `ALLOWED_ORIGINS` is **empty, all origins are allowed** — a dev
  convenience. **Do not deploy to production with an empty allowlist.**
- No-origin requests (curl, server-to-server) are always allowed by design.

### 7. Input validation & error handling

- Every request body is validated with **Zod** in the controller before any logic
  runs; invalid input returns a structured **400** with field errors.
- The central error handler returns **clean JSON** and **hides internal error
  messages and stack traces in production** (`NODE_ENV=production`). Stacks are
  logged server-side via Winston, never sent to the client.
- The JSON body limit is **1 MB** (`express.json({ limit: '1mb' })`) to blunt
  oversized-payload abuse — raise it deliberately if you need to.

### 8. Transport & headers (your responsibility to add)

- **Always serve over HTTPS** in production (Render/Railway/Vercel terminate TLS
  for you). JWTs and passwords over plain HTTP are trivially sniffable.
- This template does **not** bundle a security-headers middleware. For production,
  add **[helmet](https://github.com/helmetjs/helmet)** (`app.use(helmet())` in
  `app.ts`) for sensible defaults (HSTS, no-sniff, frame options, etc.).
- If you add cookie-based auth later, set cookies `httpOnly`, `secure`, and
  `sameSite`.

### 9. Logging & privacy

- Logs are written to `logs/` (gitignored) and rotated daily (14-day retention).
- The request logger records method + path only. **Avoid logging request bodies,
  tokens, or PII.** Audit any `logger` calls you add for accidental secret
  leakage.

### 10. Dependencies

- Run `npm audit` periodically and keep dependencies patched.
- Enable automated updates (Dependabot / Renovate) on your fork.

### Quick production checklist

- [ ] `JWT_SECRET` is long, random, and unique per environment
- [ ] `SUPABASE_SERVICE_ROLE_KEY` is server-only, never shipped to a client
- [ ] `ALLOWED_ORIGINS` is set to an explicit allowlist (not empty)
- [ ] `NODE_ENV=production` (hides internal error details)
- [ ] HTTPS enforced; `helmet` added
- [ ] `trust proxy` set if behind a proxy/load balancer
- [ ] Considered token revocation / refresh strategy for your threat model
- [ ] All committed-then-removed secrets rotated

## License

[MIT](LICENSE) © [Muhammed Mukthar](https://github.com/muhammed-mukthar)

Free to use, fork, and build on — commercial use included. If it saves you time,
a ⭐ on the repo means a lot. 🙏
