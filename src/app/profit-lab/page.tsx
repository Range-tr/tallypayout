import { ProfitLabWorkbench } from "@/components/ProfitLabWorkbench";
import { ProfitLabHeader } from "@/components/LocalizedChrome";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title:
    "Discount Trap, Bundle Profit & Paid Ads Simulator (15 US & UK Marketplaces)",
  description:
    "Simulate how 5%–40% OFF promos shrink net profit, see how many extra sales you need to break even, and compare 1-Pack vs. 2-Pack vs. 3-Pack bundle margins across 15 marketplaces.",
  path: "/profit-lab/",
});

export default function ProfitLabPage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Discount & Bundle Profit Lab`,
    description:
      "Interactive e-commerce promo discount trap simulator and multi-pack bundle profit optimizer.",
    path: "/profit-lab/",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Profit Lab", path: "/profit-lab/" },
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

      <ProfitLabHeader />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <ProfitLabWorkbench />
      </div>
    </>
  );
}
