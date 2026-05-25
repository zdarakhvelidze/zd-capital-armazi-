import { ResearchCard } from "@/components/ResearchCard";
import { listReports } from "@/lib/research";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ResearchListPage() {
  const reports = await listReports();

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Research library</h1>
          <p className="mt-1 text-sm text-muted">
            {reports.length} report{reports.length !== 1 ? "s" : ""} in your desk
          </p>
        </div>
        <Link
          href="/research/new"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background"
        >
          New report
        </Link>
      </div>

      {reports.length === 0 ? (
        <p className="text-muted">No reports yet. Start with a new analysis.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {reports.map((r) => (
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
    </div>
  );
}
