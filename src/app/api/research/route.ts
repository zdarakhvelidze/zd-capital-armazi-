import { createReport } from "@/lib/research";
import type { CreateResearchInput } from "@/lib/types";
import type { Rating, ReportStatus } from "@prisma/client";
import { NextResponse } from "next/server";

const RATINGS: Rating[] = [
  "STRONG_BUY",
  "BUY",
  "HOLD",
  "SELL",
  "STRONG_SELL",
];
const STATUSES: ReportStatus[] = ["DRAFT", "PUBLISHED", "ARCHIVED"];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CreateResearchInput>;

    if (!body.ticker?.trim() || !body.companyName?.trim()) {
      return NextResponse.json(
        { error: "Ticker and company name are required" },
        { status: 400 }
      );
    }
    if (!body.thesis?.trim() || !body.content?.trim()) {
      return NextResponse.json(
        { error: "Thesis and content are required" },
        { status: 400 }
      );
    }

    const rating = (body.rating ?? "HOLD") as Rating;
    const status = (body.status ?? "DRAFT") as ReportStatus;

    if (!RATINGS.includes(rating)) {
      return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
    }
    if (!STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const report = await createReport({
      ticker: body.ticker.trim(),
      companyName: body.companyName.trim(),
      sector: body.sector?.trim(),
      rating,
      status,
      priceTarget: body.priceTarget,
      currentPrice: body.currentPrice,
      thesis: body.thesis.trim(),
      content: body.content.trim(),
      summary: body.summary?.trim(),
      tags: body.tags,
    });

    return NextResponse.json({
      id: report.id,
      slug: report.slug,
      ticker: report.ticker,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create report" },
      { status: 500 }
    );
  }
}
