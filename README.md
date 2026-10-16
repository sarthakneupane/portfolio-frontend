# Sarthak Neupane — Portfolio, Creative Studio & Travel Journal

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · `motion/react` · `lucide-react`.
Frontend only — it runs entirely on local TypeScript data. A Laravel 13 API can be plugged in later.

```bash
yarn dev      # http://localhost:3000
yarn build && yarn start
yarn lint
```

Deploys to Vercel as-is. Set the env vars below in the Vercel project settings.

## Where to replace things

Every image slot renders a clearly labelled placeholder ("Replace: public/…") until a real file exists at that path, so nothing is ever broken or faked.

| What | Where |
| --- | --- |
| Portrait (cut-out PNG) | `public/images/portrait.png` (path set in `data/site.ts`) |
| CV | `public/cv/sarthak-neupane-cv.pdf` (path in `data/site.ts`) |
| Email | `NEXT_PUBLIC_CONTACT_EMAIL` env var, or `email` in `data/site.ts` (currently `hello@example.com`) |
| Social links | `socials` in `data/site.ts` — set `url`; `null` shows "(soon)" |
| Site URL (canonical, sitemap, OG) | `NEXT_PUBLIC_SITE_URL` env var |
| Project screenshots | `public/images/projects/{sathipro,ez-bus,pubg-championship,creative-media}.jpg`; add `href` in `data/projects.ts` only when a real URL exists |
| Creative gallery | `public/images/creative/{graphic,promo,social,uiux,event,edu,edit}.jpg` |
| Travel story covers / photos | `public/images/travel/*.jpg` (names in `data/travel.ts`) |
| Travel photography gallery | `public/images/travel/gallery/*.jpg` |
| Notes covers | `public/images/notes/<slug>.jpg` |

## Content

- **Travel stories** — `data/travel.ts`. Each is a typed list of blocks (`heading`, `paragraph`, `image`, `quote`, `route`, `tips`) rendered by `components/ArticleLayout.tsx`. Add an object and a page at `/travel/<slug>` appears (plus sitemap + metadata).
- **Notes** — `data/notes.ts`, same layout at `/notes/<slug>`.
- **Placeholders** — everything is marked `draft: true` and shows a "DRAFT · PLACEHOLDER" tag. No dates, costs or first-person experiences were invented. Fill in the `[Write …]` prompts, set `date` (ISO) and `draft: false` when publishing.
- **Skills, services, timeline** — `data/skills.ts`, `data/experience.ts`.

## Future Laravel integration

`lib/api.ts` reads `NEXT_PUBLIC_API_BASE_URL`. When unset (default) no network requests are made and local data is used. When set, `getProjects`, `getTravelStories`, `getNotes` fetch `/projects`, `/travel`, `/notes` (expecting `{ data: [...] }` or an array matching `types/`) and fall back to local data on any failure. See `.env.example`.

## Structure

`app/` routes · `components/` UI · `data/` content · `lib/api.ts` data access · `types/` shapes. Specs: `docs/superpowers/specs/`.
