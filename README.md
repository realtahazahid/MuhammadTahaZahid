# Muhammad Taha Zahid — Portfolio

Modern, dark, minimal portfolio built with **Next.js 15 (App Router) + TypeScript**.
No UI libraries — just hand-written CSS, so it's fast and easy to customise.

## Run locally

```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit content

All text, projects, experience, skills and links live in **`data/profile.ts`**.
Change that file — components update automatically.

- Add a résumé: put `resume.pdf` in `/public` and set `resume: "/resume.pdf"`.
- Colours / fonts: tokens at the top of `app/globals.css` (`--accent`, `--bg`, ...).

## Deploy (free)

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo → **Deploy**.

## Structure

```
app/
  layout.tsx     fonts + SEO metadata
  page.tsx       all sections
  globals.css    design system + animations
components/
  client.tsx     Nav, scroll reveal, spotlight cards, typewriter, live clock
data/
  profile.ts     ← your content
```
