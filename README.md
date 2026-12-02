# Fanuel Wara · Portfolio

👉 **Live site:** https://fwara07.github.io/Fanuel-Portfolio/

My personal portfolio: flagship products (FacelessVidz, SnapBuff, justcoinflip), a pitch video, hackathon wins, experience, public repositories, skills, education, and what I do outside of code.

## How it's built

- **Next.js** used as a static site generator (`output: "export"`), with **TypeScript** and **Tailwind CSS**
- No animation library. The opening animation, scroll reveals, cursor light and card spotlights are plain CSS plus one small client component ([`app/effects.tsx`](app/effects.tsx)). All motion is turned off for visitors who prefer reduced motion.
- Deployed to **GitHub Pages** by a GitHub Actions workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) on every push to `main`

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

All the content (projects, experience, hackathons, and so on) lives in arrays at the top of [`app/page.tsx`](app/page.tsx).
