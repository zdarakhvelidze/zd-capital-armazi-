import { NewsFeed } from "@/components/NewsFeed";
import { ResearchCard } from "@/components/ResearchCard";
import { SyncNewsButton } from "@/components/SyncNewsButton";
import { getRecentNews, getWatchlistStats, listReports } from "@/lib/research";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, reports, news] = await Promise.all([
    getWatchlistStats(),
    listReports("PUBLISHED"),
    getRecentNews(8),
  ]);

  const featured = reports.slice(0, 6);

  return (
    <div className="space-y-10">
      <section>
        <p className="text-sm font-medium uppercase tracking-wider text-accent">
          ZD Capital · Armazi Equity Research
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Independent equity research, kept current
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Publish stock analyses under ZD Capital, track your watchlist, and
          automatically pull company news so each report stays updated as
          headlines break.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/research/new"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background"
          >
            Write new analysis
          </Link>
          <SyncNewsButton />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Published reports", value: stats.reportCount },
          { label: "Tracked tickers", value: stats.tickerCount },
          { label: "News articles", value: stats.newsCount },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-card-border bg-card px-5 py-4"
          >
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Latest research</h2>
          <Link href="/research" className="text-sm text-accent hover:underline">
            View all →
          </Link>
        </div>
        {featured.length === 0 ? (
          <div className="rounded-xl border border-dashed border-card-border p-10 text-center">
            <p className="text-muted">No published research yet.</p>
            <Link
              href="/research/new"
              className="mt-3 inline-block text-sm text-accent hover:underline"
            >
              Create your first report →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((r) => (
              <ResearchCard
                key={r.id}
                slug={r.slug}
                ticker={r.ticker}
                companyName={r.companyName}
                rating={r.rating}
                status={r.status}
                thesis={r.thesis}
                summary={r.summary}
                tags={r.tags}
                updatedAt={r.updatedAt}
                newsCount={r._count.newsItems}
                updateCount={r._count.updates}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent news</h2>
          <Link href="/news" className="text-sm text-accent hover:underline">
            Full feed →
          </Link>
        </div>
        <NewsFeed items={news} />
      </section>
    </div>
  );
}
