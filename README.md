# Mostafa Omara — Portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · shadcn/ui · Framer Motion · Three.js

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run lint
npx tsc --noEmit   # type check
```

## Edit content

All copy, links, projects, and skills live in **`data/portfolio.ts`**.
Set `site.url` there to the real domain before deploying (used for SEO, Open Graph, sitemap).

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Metadata, Open Graph, JSON-LD, navbar, footer |
| `app/page.tsx` | Section order |
| `app/globals.css` | Palette tokens (`bg-burnt-orange`, `text-stone-gray`, …) |
| `app/opengraph-image.tsx` | Generated 1200×630 social card |
| `app/icon.svg`, `app/apple-icon.png`, `public/logo.svg` | Logo / favicons |
| `components/hero/` | Hero, 3D scene, device gating, static fallback |
| `components/sections/` | About, Skills, Experience, Projects, Education, Contact |
| `public/projects/*.webp` | Project images (regenerate: `python3 scripts/generate-project-images.py`) |
| `content/` | Source CVs, copy review, image prompts (not served) |

## 3D scene behaviour

The Three.js hero loads only after the page is idle, through `next/dynamic` with `ssr: false`, and only when:
the viewport is ≥ 768px, `prefers-reduced-motion` is off, Save-Data is off, the device reports > 2 CPU cores and ≥ 4 GB memory, and WebGL is available.
Otherwise a static CSS phone is shown. The canvas caps device pixel ratio at 1.5, ignores pointer events, and pauses when offscreen or the tab is hidden.
