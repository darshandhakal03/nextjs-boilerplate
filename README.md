# Next.js 16 Enterprise Boilerplate

Production-ready, full-stack starter for modern teams shipping with **Next.js App Router**, **Auth.js v5**, **Drizzle ORM**, and a reusable, enterprise-oriented UI architecture.

---

## Highlights

- **Next.js 16 + React 19** with App Router
- **Auth.js v5** credentials auth + role-aware access
- **Proxy-based route protection** (`src/proxy.ts`)
- **Drizzle ORM + PostgreSQL** data layer
- **Dark/Light mode** (`next-themes`) with polished UI defaults
- **Typed routes** + strict TypeScript
- **Reusable authorization model** (`can`, `hasRole`, `PermissionGate`)
- **SEO-ready metadata + JSON-LD**
- **Reusable forms, design tokens, and configurable site content**

---

## Tech stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Auth:** Auth.js / NextAuth v5
- **Database:** PostgreSQL + Drizzle ORM
- **Styling:** Tailwind CSS v4
- **State/data:** React Query + Zustand
- **Validation/forms:** Zod + React Hook Form

---

## Project structure

```text
src/
  app/
    (auth)/               # Public auth pages + actions
    (protected)/          # Authenticated app area
    api/                  # Route handlers
    layout.tsx            # Root metadata + theme provider
    page.tsx              # Landing page
  components/
    auth/                 # Permission gating primitives
    dashboard/            # Dashboard UI modules
    forms/                # App forms
    layouts/              # Page shells/layout wrappers
    providers/            # Query/session/theme providers
    ui/                   # Reusable design system components
  config/
    site.ts               # Centralized brand/SEO/content config
  hooks/
    use-authorization.ts  # Reusable role/permission checks
    use-user.ts           # Current user query
    use-ui-store.ts       # Persisted UI state
  lib/
    auth/                 # Auth config + authorization rules
    db/                   # Drizzle schema/client/seed
  repository/             # Data access layer
  server/                 # Server-side business logic
  proxy.ts                # Next.js 16 Proxy (middleware replacement)
```

---

## Environment variables

Create `.env.local`:

```bash
DATABASE_URL=
NEXT_PUBLIC_APP_URL=http://localhost:3000
AUTH_SECRET=
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```

> In production, use your deployed URL for `NEXT_PUBLIC_APP_URL` and a strong random `AUTH_SECRET`.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

```bash
# app lifecycle
npm run dev
npm run build
npm run start

# quality
npm run lint
npm run typecheck

# database
npm run db:generate
npm run db:migrate
npm run db:push
npm run db:studio
npm run db:seed
```

---

## Production readiness baked in

- Route-level auth enforcement via **Proxy + server guards**
- Reusable permission model for UI and feature gating
- Typed routes + strict type-checking
- Role-aware dashboard and navigation
- Accessible primitives (skip-link, semantic landmarks, keyboard-ready controls)
- Configurable metadata/Open Graph/Twitter and structured data

---

## Customization guide

- **Brand/content:** edit `src/config/site.ts`
- **Permissions/roles:** edit `src/lib/auth/authorization.ts`
- **Landing/dashboard modules:** edit `src/app/page.tsx` and `src/app/(protected)/dashboard/page.tsx`
- **Design system:** edit `src/components/ui/*`

---

## Deployment

Deploy on Vercel, Fly.io, Railway, Render, or any Node.js-compatible platform.

Minimum production setup:

1. Provision PostgreSQL
2. Set required environment variables
3. Run migrations (`npm run db:migrate`)
4. Deploy with `npm run build` + `npm run start`

---

## License

MIT (recommended for public template projects).
