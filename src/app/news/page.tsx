import { NewsFeed } from "@/components/NewsFeed";
import { SyncNewsButton } from "@/components/SyncNewsButton";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const news = await prisma.newsItem.findMany({
    orderBy: { publishedAt: "desc" },
    take: 50,
  });

  const tickers = [...new Set(news.map((n) => n.ticker))].sort();

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">News feed</h1>
          <p className="mt-1 text-sm text-muted">
            Headlines synced from Finnhub for your published tickers
          </p>
        </div>
        <SyncNewsButton />
      </div>

      {tickers.length > 0 && (
        <p className="mb-4 text-xs text-muted">
          Tracking: {tickers.join(", ")}
        </p>
      )}

      <NewsFeed items={news} />
    </div>
  );
}
