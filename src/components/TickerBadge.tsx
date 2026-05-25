import { RATING_COLORS, RATING_LABELS } from "@/lib/types";
import type { Rating } from "@prisma/client";

type Props = {
  ticker: string;
  rating?: Rating;
  size?: "sm" | "md";
};

export function TickerBadge({ ticker, rating, size = "md" }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`font-mono font-semibold tracking-wide text-accent ${
          size === "sm" ? "text-sm" : "text-base"
        }`}
      >
        {ticker}
      </span>
      {rating && (
        <span
          className={`rounded border px-2 py-0.5 text-xs font-medium ${RATING_COLORS[rating]}`}
        >
          {RATING_LABELS[rating]}
        </span>
      )}
    </div>
  );
}
