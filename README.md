# ZD Capital — Armazi Equity Research

**ZD Capital · Armazi Equity Research** — publish stock analyses in Markdown, track ratings and price targets, and keep reports current with automated company news from [Finnhub](https://finnhub.io).

Live at [armazi.com](https://armazi.com) when you connect a custom domain, or on a **free** `*.vercel.app` URL (see below).

## Features

| Feature | Description |
|--------|-------------|
| **Research reports** | Markdown analysis, thesis, rating (Strong Buy → Strong Sell), price target |
| **News sync** | Pulls company news for every published ticker |
| **Live updates** | Each new headline creates a timeline entry on the linked report |
| **Dashboard** | Watchlist stats, latest research, recent news |
| **Scheduled sync** | Vercel cron every 4 hours (or Windows Task Scheduler locally) |

## Quick start

### 1. Install Node.js

Install [Node.js 20+](https://nodejs.org/) (includes `npm`).

### 2. Configure environment

```bash
cd equity-research
copy .env.example .env
```

Edit `.env`:

- `DATABASE_URL` — leave as `file:./dev.db` for local SQLite
- `FINNHUB_API_KEY` — free key from [finnhub.io/register](https://finnhub.io/register)

### 3. Install and initialize

```bash
npm install
npx prisma db push
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Sync news

1. Publish a report with a ticker (e.g. `AAPL`)
2. Click **Sync news now** on the dashboard
3. Open the report — see **Live updates** and **News** sections

## Architecture

```mermaid
flowchart LR
  subgraph ui [Web UI]
    Dashboard
    ResearchForm
    ReportDetail
  end

  subgraph api [Next.js API]
    ResearchAPI["/api/research"]
    NewsSync["/api/news/sync"]
  end

  subgraph data [Data]
    SQLite[(SQLite / Prisma)]
  end

  subgraph external [External]
    Finnhub[Finnhub Company News]
  end

  ResearchForm --> ResearchAPI --> SQLite
  Dashboard --> NewsSync
  NewsSync --> Finnhub
  NewsSync --> SQLite
  ReportDetail --> SQLite
```

## Project structure

```
equity-research/
├── prisma/schema.prisma    # ResearchReport, NewsItem, ReportUpdate
├── src/app/                # Pages (dashboard, research, news)
├── src/app/api/            # REST endpoints
├── src/components/         # UI components
└── src/lib/                # DB, news sync, research helpers
```

## Roadmap (recommended next steps)

1. **Auth** — NextAuth or Clerk so only you can publish
2. **PostgreSQL** — Swap SQLite for production (Neon, Supabase)
3. **AI summaries** — Use OpenAI to rewrite news into thesis-impact bullets instead of raw snippets
4. **Price quotes** — Finnhub quote endpoint to auto-refresh `currentPrice`
5. **Email alerts** — Notify when high-impact news hits a ticker
6. **PDF export** — Export reports for distribution

## Free hosting (recommended)

**$0/month:** Vercel + Neon + Finnhub + a free `*.vercel.app` URL.

See **[DEPLOY-FREE.md](./DEPLOY-FREE.md)** for step-by-step deploy.

| What | Free? |
|------|--------|
| Host site (Vercel) | Yes |
| Database (Neon Postgres) | Yes |
| News (Finnhub) | Yes |
| URL like `zd-capital-armazi.vercel.app` | Yes |
| Custom `armazi.com` | ~$10–15/year (domain only) |

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run db:push` | Apply Prisma schema |
| `npm run news:sync` | Trigger sync via API (app must be running) |

## License

Private / personal use.
