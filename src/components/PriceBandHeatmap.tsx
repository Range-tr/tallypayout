"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Trophy } from "lucide-react";
import { MarketRegion } from "@/data/platforms";
import { computePriceBandMatrix } from "@/lib/profit-intelligence";
import { useI18n } from "@/components/LanguageProvider";

export function PriceBandHeatmap() {
  const { t } = useI18n();
  const [region, setRegion] = useState<MarketRegion>("US");

  const matrix = useMemo(() => computePriceBandMatrix(region), [region]);

  return (
    <section className="apple-card overflow-hidden">
      <div
        className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{ borderBottom: "1px solid var(--separator)" }}
      >
        <div>
          <div
            className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
            style={{ color: "var(--accent-text)" }}
          >
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            {t.heatmapBadge}
          </div>
          <h2
            className="mt-1 text-[1.25rem] font-bold tracking-[-0.015em]"
            style={{ color: "var(--label)" }}
          >
            {region === "UK"
              ? t.heatmapTitle
                  .replace("$12 → $2,000", "£10 → £1,500")
                  .replace("$12 → $2.000", "£10 → £1.500")
                  .replace("$12 → $2 000", "£10 → £1 500")
              : t.heatmapTitle}
          </h2>
          <p
            className="mt-0.5 text-[0.875rem]"
            style={{ color: "var(--label-2)" }}
          >
            {t.heatmapSubtitle}
          </p>
        </div>

        <div className="apple-segmented self-start">
          <button
            type="button"
            aria-pressed={region === "US"}
            onClick={() => setRegion("US")}
          >
            US ($ · 10)
          </button>
          <button
            type="button"
            aria-pressed={region === "UK"}
            onClick={() => setRegion("UK")}
          >
            UK (£ · 5)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[0.8125rem]">
          <thead>
            <tr
              className="text-[0.75rem] font-semibold uppercase tracking-[0.03em]"
              style={{
                background: "var(--bg-2)",
                color: "var(--label-2)",
                borderBottom: "1px solid var(--separator)",
              }}
            >
              <th className="py-3 pl-5 pr-3 min-w-[140px]">
                {t.colPlatform}
              </th>
              {matrix.prices.map((price) => (
                <th
                  key={price}
                  className="py-3 px-2.5 text-right tabular-nums whitespace-nowrap"
                >
                  {matrix.currencySymbol}
                  {price.toLocaleString()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.platforms.map((row, rIdx) => (
              <tr
                key={row.id}
                className={rIdx > 0 ? "apple-row-divider" : ""}
              >
                <td className="py-2.5 pl-5 pr-3 font-semibold whitespace-nowrap">
                  <Link
                    href={`/calculators/${row.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {row.shortName}
                  </Link>
                </td>
                {row.cells.map((cell) => {
                  const bg = cell.isBestAtPrice
                    ? "var(--green-tint)"
                    : cell.isWorstAtPrice
                    ? "var(--red-tint)"
                    : cell.effectiveFeePct <= 7
                    ? "rgba(34, 197, 94, 0.06)"
                    : cell.effectiveFeePct >= 18
                    ? "rgba(239, 68, 68, 0.06)"
                    : "transparent";
                  const color = cell.isBestAtPrice
                    ? "var(--green-text)"
                    : cell.isWorstAtPrice
                    ? "var(--red-text)"
                    : "var(--label)";

                  return (
                    <td
                      key={cell.price}
                      className="py-2.5 px-2.5 text-right tabular-nums whitespace-nowrap"
                      style={{ background: bg }}
                    >
                      <span
                        className="block font-bold"
                        style={{ color }}
                      >
                        {cell.effectiveFeePct.toFixed(1)}%
                      </span>
                      <span
                        className="block text-[0.6875rem]"
                        style={{ color: "var(--label-2)" }}
                      >
                        -{matrix.currencySymbol}
                        {cell.totalFees.toFixed(2)}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-[0.75rem]"
        style={{
          background: "var(--bg-2)",
          borderTop: "1px solid var(--separator)",
          color: "var(--label-2)",
        }}
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: "var(--green)" }}
            />
            {t.heatmapBestLegend}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: "var(--red)" }}
            />
            {t.heatmapWorstLegend}
          </span>
        </div>
        <span>{t.heatmapFootnote}</span>
      </div>
    </section>
  );
}
