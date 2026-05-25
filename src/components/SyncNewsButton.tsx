"use client";

import { useState } from "react";

export function SyncNewsButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSync() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/news/sync", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync failed");
      const total = (data.results as { inserted: number }[]).reduce(
        (n, r) => n + r.inserted,
        0
      );
      setMessage(`Synced ${total} new article(s). Refresh to see updates.`);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Sync failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleSync}
        disabled={loading}
        className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background transition hover:bg-accent/90 disabled:opacity-50"
      >
        {loading ? "Syncing…" : "Sync news now"}
      </button>
      {message && (
        <p className="text-xs text-muted">{message}</p>
      )}
    </div>
  );
}
