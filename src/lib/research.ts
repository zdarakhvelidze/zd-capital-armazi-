import {
  DEMO_NEWS,
  DEMO_REPORTS,
  getDemoReportBySlug,
  getDemoStats,
} from "@/data/demo-reports";
import { prisma } from "@/lib/db";
import type { CreateResearchInput } from "@/lib/types";
import { parseTags, slugify } from "@/lib/utils";
import type { Prisma, ReportStatus } from "@prisma/client";

function useDemoFallback() {
  return process.env.USE_DEMO !== "false";
}

export async function listReports(status?: ReportStatus) {
  try {
    const reports = await prisma.researchReport.findMany({
      where: status ? { status } : undefined,
      orderBy: [{ status: "asc" }, { updatedAt: "desc" }],
      include: {
        _count: { select: { newsItems: true, updates: true } },
      },
    });
    if (reports.length > 0) return reports;
    if (useDemoFallback()) {
      return DEMO_REPORTS.filter((r) => !status || r.status === status);
    }
    return reports;
  } catch {
    return DEMO_REPORTS.filter((r) => !status || r.status === status);
  }
}

export async function getReportBySlug(slug: string) {
  try {
    const report = await prisma.researchReport.findUnique({
      where: { slug },
      include: {
        newsItems: { orderBy: { publishedAt: "desc" }, take: 20 },
        updates: { orderBy: { createdAt: "desc" }, take: 30 },
      },
    });
    if (report) return report;
    return useDemoFallback() ? getDemoReportBySlug(slug) : null;
  } catch {
    return getDemoReportBySlug(slug);
  }
}

export async function createReport(input: CreateResearchInput) {
  const ticker = input.ticker.toUpperCase();
  let slug = slugify(ticker, input.companyName);

  const existing = await prisma.researchReport.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const data: Prisma.ResearchReportCreateInput = {
    slug,
    ticker,
    companyName: input.companyName,
    sector: input.sector ?? null,
    rating: input.rating,
    status: input.status ?? "DRAFT",
    priceTarget: input.priceTarget ?? null,
    currentPrice: input.currentPrice ?? null,
    thesis: input.thesis,
    content: input.content,
    summary: input.summary ?? input.thesis.slice(0, 280),
    tags: (input.tags ?? []).join(","),
    publishedAt: input.status === "PUBLISHED" ? new Date() : null,
  };

  return prisma.researchReport.create({ data });
}

export async function getRecentNews(limit = 15) {
  try {
    const news = await prisma.newsItem.findMany({
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
    if (news.length > 0) return news;
    return useDemoFallback() ? DEMO_NEWS.slice(0, limit) : news;
  } catch {
    return DEMO_NEWS.slice(0, limit);
  }
}

export async function getWatchlistStats() {
  try {
    const [reportCount, newsCount, tickers] = await Promise.all([
      prisma.researchReport.count({ where: { status: "PUBLISHED" } }),
      prisma.newsItem.count(),
      prisma.researchReport.findMany({
        where: { status: "PUBLISHED" },
        select: { ticker: true },
        distinct: ["ticker"],
      }),
    ]);
    if (reportCount > 0) {
      return { reportCount, newsCount, tickerCount: tickers.length };
    }
    return useDemoFallback() ? getDemoStats() : { reportCount, newsCount, tickerCount: 0 };
  } catch {
    return getDemoStats();
  }
}
