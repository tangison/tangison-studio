# The Tangison Studio

Creative digital agency site: focused websites, applications and brand systems, built and shipped from Windhoek, Namibia.

**Live:** [studio.tangison.com](https://studio.tangison.com)  
**Status:** Production site  
**Visibility:** Public

## What this is

The public website of The Tangison Studio — an independent practice in Windhoek West founded in 2023 by Tangi Iigonda. The site presents the studio's positioning ("One studio instead of three vendors."), services, case studies, brand system, an articles/blog section with search, and contact routes.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- lucide-react icons
- Vercel Analytics + Vercel Blob
- Resend (transactional email)
- Markdown article pipeline in `content/articles/`

## Getting started

```bash
git clone https://github.com/tangison/tangison-studio.git
cd tangison-studio
bun install
bun run dev
```

The dev server runs on http://localhost:3000.

> **Lockfile policy.** This repository uses a single-lockfile policy: `bun.lock` is canonical and `package-lock.json` is ignored (see `.gitignore`).

## Scripts

| Script | Purpose |
|---|---|
| `bun run dev` | Start the development server. |
| `bun run build` | Production build. |
| `bun run start` | Serve the production build. |
| `bun run lint` | Run ESLint. |
| `bun run db:push` | Push the Prisma schema to the database. |
| `bun run db:generate` | Generate the Prisma client. |
| `bun run db:migrate` | Run Prisma migrations. |
| `bun run db:reset` | Drop and recreate the database. |

## Site sections

`/` home, `/about`, `/services`, `/cases` (case studies), `/blog` (articles),
`/brand`, `/audit`, `/search`, `/contact`, `/privacy`.

## Environment

Local secrets belong in `.env.local` (never committed). Email delivery via
Resend and asset storage via Vercel Blob are configured through environment
variables in the deployment environment.

## Deployment

Deployed on Vercel (project `tangison-studio`, production domain
`studio.tangison.com`). Deployments are driven from this repository.

## Repository layout

- `src/` — application code
- `content/articles/` — editorial source for the blog
- `docs/` — decisions, plans and audit records (`docs/audit/`)
- `scripts/` — build and image tooling
- `public/images/paintings/` — generated artwork used across the site

## Maintainer

Built and maintained by **Tangison**, Windhoek, Namibia.

| | |
|---|---|
| Studio line | [+264 85 341 1522](tel:+264853411522) |
| Email | studio@tangison.com |
| Web | https://studio.tangison.com |

## Licence

Tangison Open Source License v1.0 — see `LICENSE`.
