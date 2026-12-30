import { AboutPageContent } from "@/components/LocalizedChrome";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `About ${SITE_CONFIG.name} — Methodology & Independence`,
  description: `Learn how ${SITE_CONFIG.name} audits 2026 US & UK marketplace fee schedules, tracks historical fee changes, and runs 100% private browser-local calculations.`,
  path: "/about/",
});

export default function AboutPage() {
  return <AboutPageContent />;
}
