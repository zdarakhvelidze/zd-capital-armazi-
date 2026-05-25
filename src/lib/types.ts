import type { Rating, ReportStatus } from "@prisma/client";

export const RATING_LABELS: Record<Rating, string> = {
  STRONG_BUY: "Strong Buy",
  BUY: "Buy",
  HOLD: "Hold",
  SELL: "Sell",
  STRONG_SELL: "Strong Sell",
};

export const RATING_COLORS: Record<Rating, string> = {
  STRONG_BUY: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  BUY: "bg-green-500/20 text-green-300 border-green-500/40",
  HOLD: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  SELL: "bg-orange-500/20 text-orange-300 border-orange-500/40",
  STRONG_SELL: "bg-red-500/20 text-red-300 border-red-500/40",
};

export type CreateResearchInput = {
  ticker: string;
  companyName: string;
  sector?: string;
  rating: Rating;
  status?: ReportStatus;
  priceTarget?: number;
  currentPrice?: number;
  thesis: string;
  content: string;
  summary?: string;
  tags?: string[];
};

export type FinnhubNewsArticle = {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
};
