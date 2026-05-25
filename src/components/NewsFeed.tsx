import { formatRelative } from "@/lib/utils";

export type NewsItemView = {
  id: string;
  ticker: string;
  headline: string;
  summary: string | null;
  source: string | null;
  url: string;
  publishedAt: Date;
};

type Props = {
  items: NewsItemView[];
  showTicker?: boolean;
  emptyMessage?: string;
};

export function NewsFeed({
  items,
  showTicker = true,
  emptyMessage = "No news yet. Sync news for your tickers to populate this feed.",
}: Props) {
  if (items.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-card-border p-8 text-center text-sm text-muted">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-card-border rounded-xl border border-card-border bg-card">
      {items.map((item) => (
        <li key={item.id} className="p-4 transition hover:bg-white/[0.02]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            {showTicker && (
              <span className="font-mono font-semibold text-accent">
                {item.ticker}
              </span>
            )}
            {item.source && <span>{item.source}</span>}
            <span>· {formatRelative(item.publishedAt)}</span>
          </div>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block text-sm font-medium text-foreground hover:text-accent"
          >
            {item.headline}
          </a>
          {item.summary && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
              {item.summary}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
