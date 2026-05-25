import type { Rating, ReportStatus } from "@prisma/client";

export type DemoReport = {
  id: string;
  slug: string;
  ticker: string;
  companyName: string;
  sector: string | null;
  rating: Rating;
  status: ReportStatus;
  priceTarget: number | null;
  currentPrice: number | null;
  thesis: string;
  content: string;
  summary: string | null;
  tags: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  newsItems: DemoNewsItem[];
  updates: DemoUpdate[];
  _count: { newsItems: number; updates: number };
};

export type DemoNewsItem = {
  id: string;
  ticker: string;
  headline: string;
  summary: string | null;
  source: string | null;
  url: string;
  publishedAt: Date;
};

export type DemoUpdate = {
  id: string;
  title: string;
  body: string;
  source: string;
  createdAt: Date;
};

const now = new Date();
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000);

export const DEMO_REPORTS: DemoReport[] = [
  {
    id: "demo-cme",
    slug: "cme-cme-group",
    ticker: "CME",
    companyName: "CME Group Inc.",
    sector: "Financials — Exchanges & Market Data",
    rating: "BUY",
    status: "PUBLISHED",
    priceTarget: 265,
    currentPrice: 228,
    thesis:
      "CME is the structural winner in global derivatives with pricing power, rising volumes in rates/energy, and a capital-light model that compounds free cash flow through cycles.",
    summary:
      "Monopoly-like clearing franchise in rates and energy; volume tailwinds and data monetization support mid-teens EPS growth.",
    tags: "exchanges,derivatives,rates,quality",
    publishedAt: daysAgo(14),
    createdAt: daysAgo(30),
    updatedAt: daysAgo(2),
    _count: { newsItems: 3, updates: 2 },
    newsItems: [
      {
        id: "demo-cme-n1",
        ticker: "CME",
        headline: "CME Group reports record average daily volume in interest rate products",
        summary:
          "Rate volatility and Fed path uncertainty drove elevated hedging activity across Eurodollar and Treasury futures complexes.",
        source: "Reuters",
        url: "https://www.cmegroup.com/media-room.html",
        publishedAt: daysAgo(1),
      },
      {
        id: "demo-cme-n2",
        ticker: "CME",
        headline: "Energy traders increase nat gas open interest ahead of summer strip",
        summary:
          "Open interest builds in Henry Hub as utilities hedge weather-driven demand uncertainty.",
        source: "Bloomberg",
        url: "https://www.cmegroup.com/markets/energy.html",
        publishedAt: daysAgo(3),
      },
      {
        id: "demo-cme-n3",
        ticker: "CME",
        headline: "Market data revenue growth cited as key margin driver in exchange sector",
        summary:
          "Sell-side and buy-side demand for normalized feeds supports recurring high-margin data line.",
        source: "Financial Times",
        url: "https://www.cmegroup.com/",
        publishedAt: daysAgo(5),
      },
    ],
    updates: [
      {
        id: "demo-cme-u1",
        title: "News: Record ADV in rates complex",
        body: "**Reuters** · Validates volume-led EPS upside in base case.\n\n[Read article](https://www.cmegroup.com/media-room.html)",
        source: "news",
        createdAt: daysAgo(1),
      },
      {
        id: "demo-cme-u2",
        title: "Model refresh: Q2 volume sensitivity",
        body: "Raised rate ADV assumption +8% QoQ; PT unchanged at **$265** on 22x FY26E EPS.",
        source: "manual",
        createdAt: daysAgo(4),
      },
    ],
    content: `## ZD Capital — Equity Research Template
**Coverage:** CME Group (NASDAQ: CME) · **Rating:** BUY · **Price target:** $265

---

## 1. Executive summary

CME Group operates the world's most important marketplace for managing interest-rate, equity-index, FX, energy, and metals risk. We rate **BUY** with a **$265** price target (~16% upside), driven by:

- Secular growth in listed derivatives and clearing
- Operating leverage when ADV rebounds in volatile macro regimes
- Durable data & access recurring revenue

| Metric | Current | Target |
|--------|---------|--------|
| Price | $228 | $265 |
| FY26E EPS | $11.40 | — |
| P/E (FY26E) | 20.0x | 23.2x |

---

## 2. Company overview

CME Group Inc. is the world's leading derivatives marketplace, formed through the merger of Chicago's major exchanges. The company generates revenue from:

- **Transaction & clearing fees** — volume-linked, highest operating leverage
- **Market data** — recurring, high-margin information services
- **Other** — co-location, licensing, index services

**Geographic mix:** Predominantly U.S.; global client base for rates and energy.

---

## 3. Investment highlights

1. **Network effects in clearing** — Open interest concentrates where liquidity is deepest; CME's moat widens in rates.
2. **Macro volatility = volume** — Fed uncertainty, geopolitical risk, and energy dislocations increase hedging demand.
3. **Capital-light model** — ~45%+ EBITDA margins; strong FCF supports dividends and buybacks.
4. **Data compounder** — Market data grows mid-to-high single digits with high retention.

---

## 4. Key risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Volume mean-reversion | EPS miss | Diversified product mix |
| Regulatory / capital rules | Margin pressure | Scale and lobbying presence |
| Competition (ICE, new venues) | Share loss in niche products | Liquidity concentration |
| Cyber / operational outage | Reputation & volume | Industry-leading infra spend |

---

## 5. Financial summary (estimates)

| ($M, except EPS) | FY24A | FY25E | FY26E |
|------------------|-------|-------|-------|
| Revenue | 6,130 | 6,520 | 6,890 |
| Adj. EBITDA | 3,750 | 4,020 | 4,280 |
| EPS | 10.05 | 10.75 | 11.40 |
| FCF yield | 4.2% | 4.5% | 4.8% |

*Source: ZD Capital estimates; consensus where noted.*

---

## 6. Valuation

We value CME on a blended **P/E and FCF yield** framework:

- **Base case P/E:** 23x FY26E EPS → **~$262**
- **Bull case:** 25x on sustained rate ADV + data beat → **$285**
- **Bear case:** 18x on volume normalization → **$205**

**DCF cross-check:** 9.5% WACC, 4% terminal growth → inline with $260–270 range.

---

## 7. Catalysts (12 months)

- Monthly ADV releases (rates & energy)
- Fed policy shifts → volatility spike
- Market data contract renewals / pricing
- Capital return announcements

---

*ZD Capital — Armazi Equity Research · Demo report · Not investment advice*`,
  },
  {
    id: "demo-bros",
    slug: "bros-dutch-bros",
    ticker: "BROS",
    companyName: "Dutch Bros Inc.",
    sector: "Consumer — Restaurants",
    rating: "BUY",
    status: "PUBLISHED",
    priceTarget: 48,
    currentPrice: 38,
    thesis:
      "Dutch Bros is a high-velocity drive-through beverage brand with best-in-class unit economics, whitespace expansion east of the Rockies, and margin recovery as greenfield cohorts mature.",
    summary:
      "Premium coffee QSR with cult brand loyalty; 150+ net new units/year supports 20%+ revenue CAGR with operating leverage inflecting in FY26.",
    tags: "consumer,restaurants,growth,unit-economics",
    publishedAt: daysAgo(10),
    createdAt: daysAgo(28),
    updatedAt: daysAgo(1),
    _count: { newsItems: 3, updates: 2 },
    newsItems: [
      {
        id: "demo-bros-n1",
        ticker: "BROS",
        headline: "Dutch Bros opens 15 shops in Southeast expansion markets",
        summary:
          "Management reiterates 150+ gross openings target; new markets show opening-week sales above system average.",
        source: "Company PR",
        url: "https://www.dutchbros.com/",
        publishedAt: daysAgo(2),
      },
      {
        id: "demo-bros-n2",
        ticker: "BROS",
        headline: "Coffee commodity costs ease; margin tailwind for QSR peers",
        summary:
          "Arabica futures down 12% YoY; operators with fixed-price contracts see COGS relief in H2.",
        source: "WSJ",
        url: "https://www.dutchbros.com/",
        publishedAt: daysAgo(4),
      },
      {
        id: "demo-bros-n3",
        ticker: "BROS",
        headline: "Drive-through beverage chains gain share from legacy coffee shops",
        summary:
          "Convenience and speed-of-service resonate with Gen Z; ticket times under 3 minutes cited as differentiator.",
        source: "CNBC",
        url: "https://investors.dutchbros.com/",
        publishedAt: daysAgo(6),
      },
    ],
    updates: [
      {
        id: "demo-bros-u1",
        title: "News: Southeast store openings ahead of plan",
        body: "**Company PR** · Supports unit growth thesis and FY25 same-store sales cadence.\n\n[Read article](https://www.dutchbros.com/)",
        source: "news",
        createdAt: daysAgo(2),
      },
      {
        id: "demo-bros-u2",
        title: "Field check: Texas shop throughput + loyalty attach",
        body: "ZB field visit: peak-hour throughput 110 cars/hr; rewards attach rate ~34% vs 28% system avg.",
        source: "manual",
        createdAt: daysAgo(7),
      },
    ],
    content: `## ZD Capital — Equity Research Template
**Coverage:** Dutch Bros (NYSE: BROS) · **Rating:** BUY · **Price target:** $48

---

## 1. Executive summary

Dutch Bros is a fast-growing, drive-through-focused beverage chain with a differentiated culture and loyal customer base. We rate **BUY** with a **$48** price target (~26% upside), underpinned by:

- **Unit growth:** 150+ gross new shops annually through 2026
- **SSS recovery:** Comps inflect as weather/lapping normalize
- **Margin bridge:** Store-level EBITDA improves 150–200 bps as pre-2023 cohorts mature

| Metric | Current | Target |
|--------|---------|--------|
| Price | $38 | $48 |
| FY26E EPS | $0.72 | — |
| EV/EBITDA (FY26E) | 22x | 26x |

---

## 2. Company overview

Founded in Grants Pass, Oregon, Dutch Bros operates company-owned and franchised **Dutch Bros Coffee** shops offering espresso-based drinks, energy drinks (Blue Rebel), and seasonal LTOs.

| Attribute | Detail |
|-----------|--------|
| Format | Drive-through first; walk-up windows |
| Avg unit volume | ~$1.9M (system, mature cohort) |
| Footprint | 900+ shops; expanding Southeast & Midwest |
| Brand | Youthful, community-oriented marketing |

---

## 3. Investment highlights

1. **Whitespace** — Less than 15% of U.S. population within 10 min of a Dutch Bros vs. 60%+ for leading coffee peers.
2. **Unit economics** — Mature shop cash-on-cash returns >30%; payback <3 years in core markets.
3. **Menu innovation** — Seasonal LTOs drive traffic and social engagement (e.g., Boba drops).
4. **People culture** — Low GM turnover vs. QSR median supports execution quality.

---

## 4. Key risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| New market underperformance | Growth / EPS miss | Disciplined site selection analytics |
| Input cost inflation | Margin compression | Pricing power; hedging on coffee |
| Labor availability | Opening delays | Wage investment; training academies |
| Competition (SBUX, regional) | SSS deceleration | Speed, personalization, rewards |

---

## 5. Financial summary (estimates)

| ($M, except EPS) | FY24A | FY25E | FY26E |
|------------------|-------|-------|-------|
| Revenue | 1,285 | 1,580 | 1,920 |
| Adj. EBITDA | 168 | 215 | 285 |
| EPS | $0.38 | $0.54 | $0.72 |
| Net new units | 151 | 155 | 160 |

*Source: ZD Capital estimates.*

---

## 6. Valuation

We use **EV/EBITDA** primary, **P/E** secondary for high-growth consumer:

| Method | Multiple | Value |
|--------|----------|-------|
| EV/EBITDA FY26E | 26x | $46–50/sh |
| DCF (7yr, 11% WACC) | — | $44 |
| Peer comps (CAVA, SHAK growth adj.) | — | $45 |

**Price target: $48** — midpoint of EV/EBITDA and DCF.

---

## 7. Catalysts (12 months)

- Quarterly comps and unit openings
- Southeast / Florida market read-throughs
- Restaurant-level margin inflection
- Potential index inclusion as float expands

---

*ZD Capital — Armazi Equity Research · Demo report · Not investment advice*`,
  },
];

export const DEMO_NEWS: DemoNewsItem[] = DEMO_REPORTS.flatMap((r) => r.newsItems).sort(
  (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime()
);

export function getDemoReportBySlug(slug: string): DemoReport | null {
  return DEMO_REPORTS.find((r) => r.slug === slug) ?? null;
}

export function getDemoStats() {
  const tickers = [...new Set(DEMO_REPORTS.map((r) => r.ticker))];
  return {
    reportCount: DEMO_REPORTS.length,
    newsCount: DEMO_NEWS.length,
    tickerCount: tickers.length,
  };
}
