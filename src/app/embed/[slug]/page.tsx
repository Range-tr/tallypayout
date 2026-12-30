import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getPlatformBySlug, PLATFORM_LIST } from "@/data/platforms";
import { FeeCalculator } from "@/components/FeeCalculator";
import { SITE_CONFIG } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLATFORM_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);
  if (!platform) return {};

  return {
    title: `${platform.name} Embeddable Calculator | ${SITE_CONFIG.name}`,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function EmbedCalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);
  if (!platform) notFound();

  return (
    <div className="p-3 sm:p-4 max-w-5xl mx-auto space-y-2.5">
      <FeeCalculator platform={platform} embedded />
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-2 text-[0.75rem]"
        style={{ color: "var(--label-2)" }}
      >
        <span>
          2026 {platform.name} Schedule ({platform.shortRateSummary})
        </span>
        <a
          href={`${SITE_CONFIG.url}/calculators/${platform.slug}/`}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 font-semibold hover:underline"
          style={{ color: "var(--accent-text)" }}
        >
          Powered by {SITE_CONFIG.name}
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
