# AristoKraft

The Featured Projects photos come from the supplied local site on port 5173.
Confirm publication rights before launch.

| Public image | Original source |
| --- | --- |
| `public/bank-lobby-fit-out-rumuruti.jpg` | `images/02-1.jpg` |
| `public/church-interior-fit-out-nakuru.jpg` | `images/03-1.jpg` |
| `public/residential-interior-fit-out-ruiru.jpg` | `images/04-1.jpg` |

Before launch, replace the provisional wordmark and temporary AI illustrations
(`public/multi-storey-building-construction-kenya.webp`, `public/construction-team-reviewing-blueprints.webp`, `public/building-site-drawing-review.webp`, `public/masonry-wall-quality-inspection.webp`, `public/structural-steel-beam-welding.webp`, `public/stone-house-construction-kenya.webp`, `public/timber-veranda-carpentry.webp` and `public/site-supervisor-reviewing-floor-plan.webp`, generated with OpenAI Imagegen)
with approved brand assets and photography. These images do not document company work.
Confirm services and contact details before enabling direct enquiries. The project
brief currently runs entirely in the browser.

A Next.js project using TypeScript and Tailwind CSS.

## Getting started

Install dependencies with `pnpm install`, then start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The home page is in `app/page.tsx`.

Run `pnpm lint` to check the code and `pnpm build` to create a production build. Project requirements are documented in `.agents/rules.md`.

## Checking mobile performance

Run `pnpm preview` to build with Webpack and serve the production site at
[http://localhost:3001](http://localhost:3001). Run Lighthouse in mobile
navigation mode on that address. Compare the median of at least three runs
with the same throttling settings. The development server includes debugging
tools that affect performance scores.

When replacing the homepage banner, update both the full-size WebP and
`public/multi-storey-building-construction-kenya-mobile.avif`. The mobile
version uses the same framing at 750 pixels wide.
