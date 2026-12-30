"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Clock,
  RefreshCw,
} from "lucide-react";
import {
  FeeChangeType,
  getAllFeeHistorySorted,
} from "@/data/fee-history";
import { getPlatformById, MarketRegion } from "@/data/platforms";
import { PlatformBadge } from "@/components/PlatformBadge";
import { MultiPlatformFeeTrendChart } from "@/components/FeeTrendChart";
import { useI18n } from "@/components/LanguageProvider";

export function FeeHistoryTrackerClient() {
  const { t } = useI18n();
  const [typeFilter, setTypeFilter] = useState<"all" | FeeChangeType>("all");
  const [regionFilter, setRegionFilter] = useState<"all" | MarketRegion>("all");

  const allEvents = useMemo(() => getAllFeeHistorySorted(), []);

  const filtered = useMemo(() => {
    return allEvents.filter((ev) => {
      if (typeFilter !== "all" && ev.changeType !== typeFilter) return false;
      if (regionFilter !== "all") {
        const plat = getPlatformById(ev.platformId);
        if (plat.country !== regionFilter) return false;
      }
      return true;
    });
  }, [allEvents, typeFilter, regionFilter]);

  return (
    <div className="space-y-8">
      {/* Stock-Style Multi-Platform Historical Trend Comparison Chart */}
      <MultiPlatformFeeTrendChart />

      {/* Event Filter Bar */}
      <div className="apple-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="apple-segmented flex-wrap">
          <button
            type="button"
            aria-pressed={typeFilter === "all"}
            onClick={() => setTypeFilter("all")}
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            aria-pressed={typeFilter === "increase"}
            onClick={() => setTypeFilter("increase")}
          >
            {t.filterIncrease}
          </button>
          <button
            type="button"
            aria-pressed={typeFilter === "decrease"}
            onClick={() => setTypeFilter("decrease")}
          >
            {t.filterDecrease}
          </button>
          <button
            type="button"
            aria-pressed={typeFilter === "restructure"}
            onClick={() => setTypeFilter("restructure")}
          >
            {t.filterRestructure}
          </button>
        </div>

        <div className="apple-segmented self-start md:self-auto">
          <button
            type="button"
            aria-pressed={regionFilter === "all"}
            onClick={() => setRegionFilter("all")}
          >
            {t.filterRegionAll}
          </button>
          <button
            type="button"
            aria-pressed={regionFilter === "US"}
            onClick={() => setRegionFilter("US")}
          >
            US ($)
          </button>
          <button
            type="button"
            aria-pressed={regionFilter === "UK"}
            onClick={() => setRegionFilter("UK")}
          >
            UK (£)
          </button>
        </div>
      </div>

      {/* Chronological Timeline List */}
      <div className="apple-list">
        {filtered.map((ev, idx) => {
          const platform = getPlatformById(ev.platformId);
          return (
            <article
              key={ev.id}
              className={`p-5 sm:p-6 ${idx > 0 ? "apple-row-divider" : ""}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PlatformBadge platform={platform} size="sm" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/calculators/${platform.slug}/`}
                        className="font-semibold text-[0.9375rem] hover:underline"
                        style={{ color: "var(--label)" }}
                      >
                        {platform.name}
                      </Link>
                      {ev.changeType === "increase" && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                          style={{
                            background: "var(--red-tint)",
                            color: "var(--red-text)",
                          }}
                        >
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          {t.badgeIncrease}
                        </span>
                      )}
                      {ev.changeType === "decrease" && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                          style={{
                            background: "var(--green-tint)",
                            color: "var(--green-text)",
                          }}
                        >
                          <ArrowDownRight
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          {t.badgeDecrease}
                        </span>
                      )}
                      {ev.changeType === "restructure" && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                          style={{
                            background: "var(--orange-tint)",
                            color: "var(--orange-text)",
                          }}
                        >
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          {t.badgeRestructure}
                        </span>
                      )}
                    </div>
                    <span
                      className="inline-flex items-center gap-1 text-[0.75rem] mt-0.5 font-mono-num"
                      style={{ color: "var(--label-2)" }}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {ev.displayDate}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[0.8125rem] font-mono-num">
                  <span
                    className="rounded-[8px] px-2.5 py-1 line-through"
                    style={{
                      background: "var(--bg-2)",
                      color: "var(--label-2)",
                    }}
                  >
                    {ev.previousRate}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--label-2)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="rounded-[8px] px-2.5 py-1 font-semibold"
                    style={{
                      background: "var(--fill-2)",
                      color: "var(--label)",
                    }}
                  >
                    {ev.newRate}
                  </span>
                </div>
              </div>

              <h2
                className="mt-3 text-[1.0625rem] font-semibold"
                style={{ color: "var(--label)" }}
              >
                {ev.headline}
              </h2>
              <p
                className="mt-1.5 text-[0.875rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {ev.summary}
              </p>

              <div className="mt-3">
                <Link
                  href={`/calculators/${platform.slug}/`}
                  className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {[
                    t.chartOpenCalcPrefix,
                    platform.shortName,
                    t.chartOpenCalcSuffix,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
