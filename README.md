# Poetry Unfolds

**Live demo:** [poetryunfolds.vercel.app](https://poetryunfolds.vercel.app/)

Romanian literature lacks a modern place to **read, write, and share** poetry with real writing tools. Poetry Unfolds is a Nuxt 3 platform for discovering poems, an immersive reader, and a Romanian lexicon / rhyme workspace for drafting and publishing.

## What it does

- **Read & discover** — poem library with filters, author pages, full-text search, favorites, daily poem, stanza/slide reading mode
- **Write** — Romanian dictionary & rhyme assistant (fuzzy / prefix / anagram, synonyms, definitions) next to a lyrics editor; drafts and publish when signed in
- **Carousel export** — turn poems into Instagram-ready PNG slide sets
- **Accounts & admin** — email/password + optional Google OAuth; JWT admin for poems, authors, bulk import, and site settings

## Stack

| Layer  | Tech                                          |
| ------ | --------------------------------------------- |
| App    | Nuxt 3, Vue 3, Pinia, TypeScript              |
| UI     | Tailwind CSS, Iconify, i18n (RO/EN)           |
| Data   | PostgreSQL, Prisma                            |
| Auth   | JWT (`jose`) + HttpOnly cookies; Google OAuth |
| AI     | Optional Anthropic Claude literary insight    |
| Deploy | Vercel (Nitro)                                |

In-app docs: [/docs](https://poetryunfolds.vercel.app/docs) (stack, API, features).

## Quick start

```bash
git clone https://github.com/levasi/poetryunfolds.git
cd poetryunfolds
npm install
cp .env.example .env   # set DATABASE_URL and JWT_SECRET
npm run db:push
npm run db:seed
npm run dev            # http://localhost:3000
```

PostgreSQL: [Neon](https://neon.tech) or [Supabase](https://supabase.com). Optional poem import: `npm run poems:import`.

**Google sign-in on localhost:** set `NUXT_OAUTH_GOOGLE_CLIENT_ID` and `NUXT_OAUTH_GOOGLE_CLIENT_SECRET`, add redirect `http://localhost:3000/api/auth/google/callback` in Google Cloud, then restart `npm run dev`.

### Production DB locally (optional)

`DATABASE_URL` in `.env.local` overrides `.env` (see `server/utils/prisma.ts`). Prefer:

```bash
npm run vercel:link      # once
npm run env:pull:prod    # writes .env.local
npm run dev
```

Do **not** run `db:push` / `db:migrate` against production unless you intend to change the live schema.

## Code quality & CI

Before opening a PR, run:

```bash
npm run quality
```

This runs, in order:

1. `check:legacy-tokens` — design-token guard (no legacy `ink` / `gold` / `rose` classes)
2. `typecheck` — `vue-tsc --noEmit` (requires `.nuxt` from `npm install` / `nuxt prepare`)
3. `lint` — ESLint via `@nuxt/eslint`
4. `format:check` — Prettier

Local fixes: `npm run lint:fix`, `npm run format`, `npm run typecheck`.

Pre-commit (Husky + lint-staged) runs ESLint `--fix` and Prettier `--write` on staged files.

GitHub Actions (`.github/workflows/ci.yml`):

- **quality** — tokens + typecheck + lint + format
- **unit** — Vitest
- **e2e** — Playwright smoke (needs quality + unit)

## Scripts

| Command                                     | Purpose                                  |
| ------------------------------------------- | ---------------------------------------- |
| `npm run dev`                               | Development server                       |
| `npm run build`                             | Production build                         |
| `npm run quality`                           | Tokens + typecheck + lint + format check |
| `npm test` / `npm run test:e2e`             | Vitest / Playwright                      |
| `npm run db:push` / `db:seed` / `db:studio` | Schema & seed                            |
| `npm run poems:import`                      | Import from PoetryDB                     |
| `npm run poems:import-ro`                   | Romanian Voice corpus                    |
| `npm run write:lexicon` / `write:dex`       | Lexicon & DEX import                     |

## Project structure

```
poetryunfolds/
├── pages/                 # thin route shells (write, carousel, …)
├── components/{write,carousel,reader,home,auth,admin,ds}/
├── composables/{auth,reader,write,carousel,site}/
├── utils/{auth,poem,write,carousel,docs,site}/
├── stores/write/          # Pinia write workspace
├── lib/rhyme/             # lexicon search & syllables
├── server/api/            # Nitro REST
├── prisma/                # schema
└── pages/docs/            # in-app documentation
```

## Deploy (Vercel)

1. Import the repo; framework **Nuxt.js**
2. Set env vars from `.env.example` (`DATABASE_URL`, `JWT_SECRET`, `ADMIN_*`, `NUXT_PUBLIC_APP_URL`, optional OAuth / `ANTHROPIC_API_KEY`)
3. After first deploy, seed with production `DATABASE_URL`:

```bash
DATABASE_URL="…" npm run db:seed
DATABASE_URL="…" npm run poems:import -- --count=100
```

Admin: `/admin` with an admin-role account.

## License

MIT
