# Free hosting for ZD Capital — Armazi Equity Research

Everything below is **$0/month** on free tiers. The only optional cost is a custom domain like `armazi.com` (~$10–15/year).

## Recommended free stack

| Service | Free tier | Role |
|---------|-----------|------|
| [Vercel](https://vercel.com) | Hobby | Host the Next.js site |
| [Neon](https://neon.tech) | Free | PostgreSQL database |
| [Finnhub](https://finnhub.io/register) | Free | Stock news API |
| [GitHub](https://github.com) | Free | Store your code |

**Your public URL (free):** `https://zd-capital-armazi.vercel.app` (or any name you pick on Vercel)

**Custom domain (paid):** `https://armazi.com` — only if you buy the domain and connect it in Vercel.

---

## Option A — 100% free (Vercel subdomain)

Best if you do **not** want to pay for a domain yet.

### 1. Push code to GitHub

```bash
cd equity-research
git init
git add .
git commit -m "ZD Capital Armazi equity research"
```

Create a repo on GitHub, then:

```bash
git remote add origin https://github.com/YOUR_USER/zd-capital-armazi.git
git push -u origin main
```

### 2. Create free database (Neon)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a project → copy the **connection string**
3. It looks like: `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`

### 3. Switch Prisma to PostgreSQL

In `prisma/schema.prisma`, change:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Then locally (one time):

```bash
npx prisma db push
npx prisma db seed
```

### 4. Deploy on Vercel (free)

1. Sign up at [vercel.com](https://vercel.com) with GitHub
2. **Add New Project** → import your repo
3. **Environment variables:**

| Name | Value |
|------|--------|
| `DATABASE_URL` | Neon connection string |
| `FINNHUB_API_KEY` | Your Finnhub key |
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-PROJECT.vercel.app` (Vercel shows this after deploy) |

4. Click **Deploy**

Your site is live at `https://your-project.vercel.app` — e.g. **ZD Capital — Armazi Equity Research** on a free URL.

### 5. Auto news sync (free cron)

Vercel Hobby includes cron jobs. The repo already has `vercel.json` (every 4 hours). Ensure `FINNHUB_API_KEY` is set in Vercel.

---

## Option B — Free hosting + custom domain (armazi.com)

Hosting stays **free** on Vercel. You only pay the registrar for the domain.

1. Complete Option A first
2. Buy `armazi.com` (Namecheap, Cloudflare, Google Domains, etc.)
3. Vercel → Project → **Settings → Domains** → add `armazi.com`
4. Add the DNS records Vercel gives you at your registrar
5. Update Vercel env: `NEXT_PUBLIC_SITE_URL=https://armazi.com`

---

## Other free hosts (alternatives)

| Platform | Free URL | Notes |
|----------|----------|--------|
| **Vercel** | `*.vercel.app` | Best for Next.js (recommended) |
| **Netlify** | `*.netlify.app` | Works; may need adapter tweaks |
| **Cloudflare Pages** | `*.pages.dev` | Free; good CDN |

All still need a free Postgres (Neon or [Supabase](https://supabase.com)) — SQLite does not persist on serverless hosts.

---

## What stays free vs paid

| Item | Cost |
|------|------|
| Website hosting (Vercel) | Free |
| Database (Neon) | Free |
| News API (Finnhub) | Free (rate limits) |
| `*.vercel.app` address | Free |
| `armazi.com` domain | ~$10–15/year |
| AI summaries (OpenAI) | Pay-per-use if added later |

---

## Quick checklist

- [ ] GitHub repo created
- [ ] Neon database + `DATABASE_URL`
- [ ] Prisma set to `postgresql`
- [ ] Finnhub API key
- [ ] Vercel deploy + env vars
- [ ] Publish a test report + **Sync news**
- [ ] (Optional) Connect `armazi.com`
