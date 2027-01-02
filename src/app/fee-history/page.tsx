import { FeeHistoryTrackerClient } from "@/components/FeeHistoryTrackerClient";
import { FeeHistoryHeader } from "@/components/LocalizedChrome";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: "Marketplace Fee Change History & Trend Charts (2018–2027 US & UK)",
  description:
    "Interactive financial historical fee trend charts and verified timeline of published seller fee hikes, 0% fee cuts, and policy reversals across 15 US and UK marketplaces including Amazon FBA, TikTok Shop, Etsy, eBay, StockX, Depop, Mercari, Poshmark, Whatnot, Vinted, and Shopify.",
  path: "/fee-history/",
});

export default function FeeHistoryPage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} 2018–2027 Marketplace Fee History & Trend Charts`,
    description:
      "Interactive historical fee curves and verified timeline across 15 US and UK e-commerce platforms.",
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

      <FeeHistoryHeader />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <FeeHistoryTrackerClient />
      </div>
    </>
  );
}
