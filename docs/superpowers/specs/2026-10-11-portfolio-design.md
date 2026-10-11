# Sarthak Neupane Portfolio — Design

Approved in chat 2026-10-11. Summary of decisions:

- Next.js 16 App Router, TS, Tailwind 4, `motion/react`, `lucide-react`. Root-level `app/`, `components/`, `data/`, `lib/`, `types/` (repo uses `@/* -> ./*`, no `src/`).
- `cacheComponents` is on: dynamic routes use `generateStaticParams`; no segment-config exports.
- Content lives in typed `data/*.ts`; `data/site.ts` holds email, socials (`url: null` = "coming soon"), CV and portrait paths.
- Travel/notes articles are typed block arrays rendered by one `ArticleLayout`. All placeholder content has `draft: true` and a visible tag; no invented dates/costs/experiences.
- `ImageSlot` wraps `next/image`; missing files render a labelled placeholder naming the path to replace.
- `lib/api.ts` reads `NEXT_PUBLIC_API_BASE_URL`; returns local data when unset (no network).
- Motion via `motion/react`, reduced-motion respected; custom "VIEW" cursor only on fine-pointer devices.
- Verification: build, lint, browser check at mobile/tablet/desktop, README documents replacement points.
