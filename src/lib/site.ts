export const SITE_ORG = "ZD Capital";
export const SITE_PRODUCT = "Armazi Equity Research";
export const SITE_NAME = "Armazi";
export const SITE_DOMAIN = "armazi.com";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${SITE_DOMAIN}`;
export const SITE_TITLE = `${SITE_ORG} — ${SITE_PRODUCT}`;
export const SITE_TAGLINE = "Independent equity research · Live news";

export type ResearchFile = {
  label: string;
  url: string;
  type: "pdf" | "xlsx" | "pptx";
};

/** Maps report slug → downloadable files served from /public/research/ */
export const RESEARCH_FILES: Record<string, ResearchFile[]> = {
  "bros-dutch-bros": [
    { label: "Full report (PDF)", url: "/research/BROS_report.pdf", type: "pdf" },
    { label: "Financial model (Excel)", url: "/research/BROS_model.xlsx", type: "xlsx" },
  ],
  "cme-cme-group": [
    { label: "Financial model (Excel)", url: "/research/CME_model.xlsx", type: "xlsx" },
    { label: "Presentation (PowerPoint)", url: "/research/CME_presentation.pptx", type: "pptx" },
  ],
};
