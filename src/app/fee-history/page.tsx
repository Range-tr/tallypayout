import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { FeeHistoryTrackerClient } from "@/components/FeeHistoryTrackerClient";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: "Marketplace Fee Change History & Trend Charts (2018–2026 US & UK)",
  description:
    "Interactive stock-style historical fee trend charts and verified timeline of official seller fee hikes, 0% fee cuts, and policy reversals across TikTok Shop, Etsy, eBay, Depop, Mercari, Poshmark, Whatnot, and Shopify.",
  path: "/fee-history/",
});

export default function FeeHistoryPage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} 2018–2026 Marketplace Fee History & Trend Charts`,
    description:
      "Interactive historical fee curves and verified timeline across 12 US and UK e-commerce platforms.",
    path: "/fee-history/",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Fee History", path: "/fee-history/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Atmospheric Editorial Header Band */}
      <div
        className="editorial-hero-bg"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[0.8125rem]"
            style={{ color: "var(--label-2)" }}
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium" style={{ color: "var(--label)" }}>
              Fee Change History
            </span>
          </nav>

          <header className="max-w-3xl space-y-3">
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
              style={{
                background: "var(--bg-cell)",
                border: "1px solid var(--border-strong)",
                color: "var(--orange-text)",
              }}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              2018 – 2026 Audited Fee Index
            </div>
            <h1
              className="text-[2rem] sm:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08]"
              style={{ color: "var(--label)" }}
            >
              Marketplace Seller Fee Change Tracker
            </h1>
            <p
              className="text-[1rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              Explore interactive step-trend curves and audited policy milestones
              from 2018 through 2026 — watch TikTok Shop jump to 6% (US) and 9%
              (UK), Mercari’s 0% → 10% reversal, Depop’s 10% fee elimination,
              and eBay’s step-by-step climb to 13.6%.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <FeeHistoryTrackerClient />
      </div>
    </>
  );
}
