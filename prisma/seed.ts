import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.researchReport.upsert({
    where: { slug: "aapl-apple-inc" },
    update: {},
    create: {
      slug: "aapl-apple-inc",
      ticker: "AAPL",
      companyName: "Apple Inc.",
      sector: "Technology",
      rating: "BUY",
      status: "PUBLISHED",
      priceTarget: 220,
      currentPrice: 190,
      thesis:
        "Apple remains a high-quality compounder with durable ecosystem lock-in, expanding services margin, and optionality in spatial computing.",
      summary:
        "Quality compounder with services growth and ecosystem moat; watch China demand and regulatory risk.",
      content: `## Business overview

Apple designs consumer hardware and a growing services stack anchored by iPhone.

## Key drivers

- **Services mix** — Higher-margin recurring revenue
- **Installed base** — Upgrade cycle and cross-sell
- **Capital return** — Consistent buybacks and dividend

## Risks

- China geopolitical and demand sensitivity
- App Store regulatory pressure
- Hardware cycle elongation

## Valuation

Base case assumes mid-single-digit revenue growth with margin resilience.`,
      tags: "mega-cap,technology,quality",
      publishedAt: new Date(),
    },
  });

  console.log("Seed complete: sample AAPL report created.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
