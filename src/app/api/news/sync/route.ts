import { syncAllTrackedTickers } from "@/lib/news";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (cronSecret && auth && auth !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.FINNHUB_API_KEY) {
    return NextResponse.json(
      {
        error:
          "FINNHUB_API_KEY is not configured. Copy .env.example to .env and add your key.",
      },
      { status: 503 }
    );
  }

  try {
    const results = await syncAllTrackedTickers();
    return NextResponse.json({ ok: true, results });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Sync failed" },
      { status: 500 }
    );
  }
}
