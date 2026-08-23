# Jeffrae A. Sapla — Portfolio

Full-stack developer portfolio. Concept: a "ledger / official stamp" motif
tying together cooperative admin work (board resolutions, member records)
and the fintech/cooperative systems built in Laravel + React + Inertia.

**Stack:** Next.js 14 (App Router, TypeScript) · Tailwind CSS · Framer Motion
**Fonts:** Fraunces (display) · Space Grotesk (body) · IBM Plex Mono (data/labels)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

**Option A — via GitHub (recommended)**
1. Create a new repo on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repo.
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Click **Deploy**. Done — you'll get a `*.vercel.app` URL, and can attach
   a custom domain under Project → Settings → Domains.

**Option B — via Vercel CLI**
```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Customize

- **Copy & content:** edit the text directly in `components/*.tsx` —
  `Hero.tsx` (headline/intro), `Projects.tsx` (`entries` array),
  `Record.tsx` (experience/education), `Stack.tsx` (skills), `Contact.tsx`.
- **Colors:** `tailwind.config.ts` → `theme.extend.colors`
  (`paper`, `ink`, `forest`, `brass`, `stamp`, `mint`).
- **Fonts:** `app/layout.tsx` (swap the `next/font/google` imports).
- **Add a project:** append an object to the `entries` array in
  `components/Projects.tsx`.

## Notes

- Personal identifiers from the resume (age, civil status, religion, DOB)
  were intentionally left off the public site — only professional info is
  shown. Add anything back in `Record.tsx` if you want it public.
- Reduced-motion is respected (`prefers-reduced-motion`) and all
  interactive elements have visible keyboard focus states.
