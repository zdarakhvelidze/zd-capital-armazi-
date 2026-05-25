import { TickerBadge } from "@/components/TickerBadge";
import { formatDate, parseTags } from "@/lib/utils";
import type { Rating, ReportStatus } from "@prisma/client";
import Link from "next/link";

type Props = {
  slug: string;
  ticker: string;
  companyName: string;
  rating: Rating;
  status: ReportStatus;
  thesis: string;
  summary: string | null;
  tags: string;
  updatedAt: Date;
  newsCount?: number;
  updateCount?: number;
};

export function ResearchCard({
  slug,
  ticker,
  companyName,
  rating,
  status,
  thesis,
  summary,
  tags,
  updatedAt,
  newsCount = 0,
  updateCount = 0,
}: Props) {
  const tagList = parseTags(tags);

  return (
    <Link
      href={`/research/${slug}`}
      className="group block rounded-xl border border-card-border bg-card p-5 transition hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <TickerBadge ticker={ticker} rating={rating} />
          <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-accent">
            {companyName}
          </h3>
        </div>
        {status === "DRAFT" && (
          <span className="rounded border border-card-border px-2 py-0.5 text-xs text-muted">
            Draft
          </span>
        )}
      </div>
      <p className="line-clamp-2 text-sm leading-relaxed text-muted">
        {summary || thesis}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>Updated {formatDate(updatedAt)}</span>
        {newsCount > 0 && <span>· {newsCount} news</span>}
        {updateCount > 0 && <span>· {updateCount} updates</span>}
        {tagList.map((tag) => (
          <span
            key={tag}
            className="rounded bg-white/5 px-2 py-0.5 text-foreground/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
