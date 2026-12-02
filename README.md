# Xinlong Bao — personal site

Next.js portfolio. Copy lives in `lib/projects.ts`.

```bash
npm install
npm run dev
```

http://localhost:3333

## Agentic Activity

With Bossify running locally on port 8787, run `node scripts/export-agentic-activity.mjs` to refresh the portfolio's activity snapshot. The export contains yearly totals and daily active-session counts for the portfolio owner's Bossify account. Static builds use this snapshot.

## Public hosting

| URL | Host |
|---|---|
| `*.vercel.app` then a custom domain | Vercel Hobby (primary, HTTPS, CDN) |
| `https://chinaharry23.github.io` | GitHub Pages (static export of the same repo) |

`xinlongbao.com` is **already registered** (since 2013, registrar Gname, expiry 2027). It cannot be created on Vercel Hobby. Nearby names that looked free: `xinlong-bao.com`, `harrybao.com`, `xinlongbao.dev`.

Hobby hosting is $0. A new `.com` is roughly registrar cost (~US$10–15/year) if you buy it on [vercel.com/domains](https://vercel.com/domains). Point it at the Vercel project; leave GitHub Pages on `chinaharry23.github.io` as the mirror.

Do not publish DGL, `Private/`, or HTB material.
