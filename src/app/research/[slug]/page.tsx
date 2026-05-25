import { NewsFeed } from "@/components/NewsFeed";
import { TickerBadge } from "@/components/TickerBadge";
import { getReportBySlug } from "@/lib/research";
import { RESEARCH_FILES } from "@/lib/site";
import { formatDate, parseTags } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const report = await getReportBySlug(slug);
  if (!report) return { title: "Report not found" };
  return {
    title: `${report.ticker} — ${report.companyName}`,
    description: report.thesis,
  };
}

export default async function ResearchDetailPage({ params }: Props) {
  const { slug } = await params;
  const report = await getReportBySlug(slug);
  if (!report) notFound();

  const tags = parseTags(report.tags);
  const upside =
    report.priceTarget && report.currentPrice
      ? ((report.priceTarget - report.currentPrice) / report.currentPrice) * 100
      : null;
  const files = RESEARCH_FILES[slug] ?? [];

  return (
    <article className="space-y-10">
      <div>
        <Link
          href="/research"
          className="text-sm text-muted hover:text-accent"
        >
          ← Research library
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <TickerBadge ticker={report.ticker} rating={report.rating} />
            <h1 className="mt-2 text-3xl font-bold">{report.companyName}</h1>
            {report.sector && (
              <p className="mt-1 text-sm text-muted">{report.sector}</p>
            )}
          </div>
          <div className="rounded-xl border border-card-border bg-card px-4 py-3 text-sm">
            {report.currentPrice != null && (
              <p>
                <span className="text-muted">Price </span>
                <span className="font-mono font-semibold">
                  ${report.currentPrice.toFixed(2)}
                </span>
              </p>
            )}
            {report.priceTarget != null && (
              <p className="mt-1">
                <span className="text-muted">Target </span>
                <span className="font-mono font-semibold text-accent">
                  ${report.priceTarget.toFixed(2)}
                </span>
                {upside != null && (
                  <span
                    className={`ml-2 ${upside >= 0 ? "text-emerald-400" : "text-red-400"}`}
                  >
                    ({upside >= 0 ? "+" : ""}
                    {upside.toFixed(1)}%)
                  </span>
                )}
              </p>
            )}
            <p className="mt-2 text-xs text-muted">
              Updated {formatDate(report.updatedAt)}
            </p>
          </div>
        </div>
        <p className="mt-6 rounded-lg border border-card-border bg-card/50 p-4 text-foreground/90 leading-relaxed">
          {report.thesis}
        </p>
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-white/5 px-2 py-0.5 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {files.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Downloads</h2>
          <div className="flex flex-wrap gap-3">
            {files.map((f) => (
              <a
                key={f.url}
                href={f.url}
                download
                className="flex items-center gap-2 rounded-lg border border-card-border bg-card px-4 py-2.5 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
              >
                <span>
                  {f.type === "pdf" ? "📄" : f.type === "xlsx" ? "📊" : "📋"}
                </span>
                {f.label}
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="prose-research max-w-none">
        <h2 className="mb-4 text-lg font-semibold border-b border-card-border pb-2">
          Analysis
        </h2>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {report.content}
        </ReactMarkdown>
      </section>

      {report.updates.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">Live updates</h2>
          <ul className="space-y-3">
            {report.updates.map((u) => (
              <li
                key={u.id}
                className="rounded-lg border border-card-border bg-card p-4"
              >
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="rounded bg-white/5 px-2 py-0.5 uppercase">
                    {u.source}
                  </span>
                  <span>{formatDate(u.createdAt)}</span>
                </div>
                <p className="mt-2 text-sm font-medium">{u.title}</p>
                <div className="prose-research mt-2 text-sm">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {u.body}
                  </ReactMarkdown>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-lg font-semibold">
          News for {report.ticker}
        </h2>
        <NewsFeed
          items={report.newsItems}
          showTicker={false}
          emptyMessage="No news linked yet. Use Sync news on the dashboard."
        />
      </section>
    </article>
  );
}
