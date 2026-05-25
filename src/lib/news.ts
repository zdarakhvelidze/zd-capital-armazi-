import { prisma } from "@/lib/db";
import type { FinnhubNewsArticle } from "@/lib/types";

const FINNHUB_BASE = "https://finnhub.io/api/v1";

export async function fetchCompanyNews(
  ticker: string,
  from: string,
  to: string
): Promise<FinnhubNewsArticle[]> {
  const key = process.env.FINNHUB_API_KEY;
  if (!key) {
    throw new Error("FINNHUB_API_KEY is not set");
  }

  const url = new URL(`${FINNHUB_BASE}/company-news`);
  url.searchParams.set("symbol", ticker.toUpperCase());
  url.searchParams.set("from", from);
  url.searchParams.set("to", to);
  url.searchParams.set("token", key);

  const res = await fetch(url.toString(), { next: { revalidate: 0 } });
  if (!res.ok) {
    throw new Error(`Finnhub error ${res.status}: ${await res.text()}`);
  }

  const data = (await res.json()) as FinnhubNewsArticle[];
  return Array.isArray(data) ? data : [];
}

function dateRange(daysBack: number): { from: string; to: string } {
  const to = new Date();
  const from = new Date();
  from.setDate(from.getDate() - daysBack);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { from: fmt(from), to: fmt(to) };
}

export type SyncResult = {
  ticker: string;
  inserted: number;
  skipped: number;
  updatesCreated: number;
};

export async function syncNewsForTicker(
  ticker: string,
  daysBack = 7
): Promise<SyncResult> {
  const symbol = ticker.toUpperCase();
  const { from, to } = dateRange(daysBack);
  const articles = await fetchCompanyNews(symbol, from, to);

  const report = await prisma.researchReport.findFirst({
    where: { ticker: symbol, status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
  });

  let inserted = 0;
  let skipped = 0;
  let updatesCreated = 0;

  for (const article of articles) {
    const externalId = `finnhub-${article.id}`;
    const existing = await prisma.newsItem.findUnique({
      where: { externalId },
    });
    if (existing) {
      skipped++;
      continue;
    }

    const publishedAt = new Date(article.datetime * 1000);
    await prisma.newsItem.create({
      data: {
        externalId,
        ticker: symbol,
        headline: article.headline,
        summary: article.summary || null,
        source: article.source,
        url: article.url,
        imageUrl: article.image || null,
        publishedAt,
        reportId: report?.id ?? null,
      },
    });
    inserted++;

    if (report) {
      const snippet = (article.summary || article.headline).slice(0, 200);
      await prisma.reportUpdate.create({
        data: {
          reportId: report.id,
          title: `News: ${article.headline}`,
          body: `**${article.source}** · ${publishedAt.toLocaleDateString()}\n\n${snippet}…\n\n[Read article](${article.url})`,
          source: "news",
        },
      });
      updatesCreated++;
    }
  }

  return { ticker: symbol, inserted, skipped, updatesCreated };
}

export async function syncAllTrackedTickers(): Promise<SyncResult[]> {
  const reports = await prisma.researchReport.findMany({
    where: { status: "PUBLISHED" },
    select: { ticker: true },
    distinct: ["ticker"],
  });

  const tickers = [...new Set(reports.map((r) => r.ticker.toUpperCase()))];
  const results: SyncResult[] = [];

  for (const ticker of tickers) {
    try {
      results.push(await syncNewsForTicker(ticker));
    } catch (e) {
      console.error(`Failed to sync ${ticker}:`, e);
    }
  }

  return results;
}
