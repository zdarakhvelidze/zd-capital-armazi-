/**
 * Standalone news sync for local cron / Task Scheduler.
 * Usage: node scripts/sync-news.mjs
 * Requires: FINNHUB_API_KEY, app running or call Prisma directly via API
 */
const base = process.env.APP_URL || "http://localhost:3000";
const secret = process.env.CRON_SECRET;

const headers = { "Content-Type": "application/json" };
if (secret) headers.Authorization = `Bearer ${secret}`;

const res = await fetch(`${base}/api/news/sync`, { method: "POST", headers });
const data = await res.json();

if (!res.ok) {
  console.error("Sync failed:", data);
  process.exit(1);
}

console.log("Sync complete:", JSON.stringify(data, null, 2));
