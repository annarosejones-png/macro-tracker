# Macro Tracker

A personal PWA for logging meals and tracking macros toward a body recomposition goal.

Daily targets: 1,800 kcal, 130 g protein, 60 g fat, 185 g carbs.

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind CSS v4, `src/` dir)
- Supabase (Postgres, auth, RLS) via `@supabase/ssr`
- Vercel (auto-deploys from GitHub)

## Environment variables

| Name | Where it's used |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser and server (`sb_publishable_...` key, not the legacy anon key) |

On Vercel these come from the Supabase integration. For local dev, put them in `.env.local` (git-ignored), or run `vercel env pull .env.local`.

Secret keys (`sb_secret_...`) are server-only and must never use the `NEXT_PUBLIC_` prefix.

## Supabase setup in code

- `src/lib/supabase/client.ts` creates the client for Client Components.
- `src/lib/supabase/server.ts` creates the client for Server Components, Server Actions and Route Handlers.
- `src/proxy.ts` (Next.js 16's replacement for `middleware.ts`) refreshes the auth session on every request via `src/lib/supabase/proxy.ts`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build phases

1. Setup and deploy ✅
2. Auth, goals, manual log and Today dashboard
3. AI meal parsing with an edit-before-save screen
4. Saved meals
5. Recipes and restaurant meals
6. Push notifications and PWA
7. Trends and charts
