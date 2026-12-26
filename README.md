# The Tangison Studio

Website for **The Tangison Studio** ([studio.tangison.com](https://studio.tangison.com)), the design and web engineering joint venture between [Tangison Technologies](https://tangison.com) and Oryx Polytechnic Institute in Windhoek, Namibia.

## What this repository contains

- **Site application (`src/`):** Next.js App Router site covering studio capabilities, 29 live client case studies, insight notes, legal policies, and the interactive Social Media Kit (`/brand/social`).
- **Public assets (`public/`):** Client captures and logos (`public/work/`), studio archival collage plates (`public/images/studio/`), `manifest.webmanifest`, `robots.txt`, and `security.txt`.
- **Social campaign files (`linkedin/`, `tweets/`):** Plain-text LinkedIn posts, five-post X threads, and matching PNG exports built from the studio's archival plates.

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Configure optional runtime environment variables using `.env.example` as a reference before testing server-side form delivery.

## Verification

```bash
npm test          # Unit tests for logic, SEO metadata, assets, and social copy rules
npm run lint      # ESLint and TypeScript type check
npm run build     # Production build and Pagefind search index generation
```

## Limitations

- Automated posting to LinkedIn, X, and Instagram is not connected; campaign posts and PNGs must be published manually or through your own scheduling tool.
- The contact and audit submission routes require valid server-side mail credentials configured outside this repository.
