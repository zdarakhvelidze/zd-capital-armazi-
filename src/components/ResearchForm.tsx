"use client";

import type { Rating } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const RATINGS: Rating[] = [
  "STRONG_BUY",
  "BUY",
  "HOLD",
  "SELL",
  "STRONG_SELL",
];

export function ResearchForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const tagsRaw = (form.get("tags") as string) || "";
    const body = {
      ticker: form.get("ticker"),
      companyName: form.get("companyName"),
      sector: form.get("sector") || undefined,
      rating: form.get("rating"),
      status: form.get("status"),
      priceTarget: form.get("priceTarget")
        ? Number(form.get("priceTarget"))
        : undefined,
      currentPrice: form.get("currentPrice")
        ? Number(form.get("currentPrice"))
        : undefined,
      thesis: form.get("thesis"),
      content: form.get("content"),
      summary: form.get("summary") || undefined,
      tags: tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const res = await fetch("/api/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to save");
      return;
    }

    router.push(`/research/${data.slug}`);
    router.refresh();
  }

  const inputClass =
    "w-full rounded-lg border border-card-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Ticker *</span>
          <input
            name="ticker"
            required
            placeholder="AAPL"
            className={`${inputClass} font-mono uppercase`}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Company *</span>
          <input
            name="companyName"
            required
            placeholder="Apple Inc."
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Sector</span>
          <input
            name="sector"
            placeholder="Technology"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Rating</span>
          <select name="rating" defaultValue="HOLD" className={inputClass}>
            {RATINGS.map((r) => (
              <option key={r} value={r}>
                {r.replace("_", " ")}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Price target</span>
          <input
            name="priceTarget"
            type="number"
            step="0.01"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-muted">Current price</span>
          <input
            name="currentPrice"
            type="number"
            step="0.01"
            className={inputClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm text-muted">Investment thesis *</span>
        <textarea
          name="thesis"
          required
          rows={3}
          placeholder="One-paragraph core thesis…"
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-muted">Card summary</span>
        <textarea
          name="summary"
          rows={2}
          placeholder="Short blurb for listing cards (optional)"
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-muted">
          Full analysis (Markdown) *
        </span>
        <textarea
          name="content"
          required
          rows={14}
          placeholder="## Business overview&#10;&#10;…"
          className={`${inputClass} font-mono text-xs leading-relaxed`}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-muted">Tags (comma-separated)</span>
        <input
          name="tags"
          placeholder="mega-cap, services, ai"
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-muted">Status</span>
        <select name="status" defaultValue="PUBLISHED" className={inputClass}>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </label>

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-background disabled:opacity-50"
      >
        {loading ? "Saving…" : "Publish research"}
      </button>
    </form>
  );
}
