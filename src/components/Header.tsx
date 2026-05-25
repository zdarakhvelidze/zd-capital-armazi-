import { SITE_ORG, SITE_PRODUCT, SITE_TAGLINE } from "@/lib/site";
import Link from "next/link";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/research", label: "Research" },
  { href: "/news", label: "News Feed" },
  { href: "/research/new", label: "New Report" },
];

export function Header() {
  return (
    <header className="border-b border-card-border bg-card/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-xs font-bold text-accent ring-1 ring-accent/30">
            ZD
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              {SITE_ORG}
            </p>
            <p className="text-xs text-muted">
              {SITE_PRODUCT} · {SITE_TAGLINE}
            </p>
          </div>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-sm text-muted transition hover:bg-white/5 hover:text-foreground sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
