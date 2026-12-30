"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Clock,
  RefreshCw,
} from "lucide-react";
import {
  FeeChangeType,
  FeeHistoryEvent,
  getFeeHistoryByPlatform,
} from "@/data/fee-history";
import { PlatformId } from "@/data/platforms";
import { useI18n } from "@/components/LanguageProvider";
import { SinglePlatformFeeChart } from "@/components/FeeTrendChart";

function ChangeTypeBadge({ type }: { type: FeeChangeType }) {
  const { t } = useI18n();

  if (type === "increase") {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
        style={{ background: "var(--red-tint)", color: "var(--red-text)" }}
      >
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        {t.badgeIncrease}
      </span>
    );
  }
  if (type === "decrease") {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
        style={{ background: "var(--green-tint)", color: "var(--green-text)" }}
      >
        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        {t.badgeDecrease}
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
      style={{ background: "var(--orange-tint)", color: "var(--orange-text)" }}
    >
      <RefreshCw className="h-3 w-3" aria-hidden="true" />
      {t.badgeRestructure}
    </span>
  );
}

export function FeeHistoryTimeline({
  platformId,
  platformName,
}: {
  platformId: PlatformId;
  platformName: string;
}) {
  const { t } = useI18n();
  const events: FeeHistoryEvent[] = getFeeHistoryByPlatform(platformId);

  if (events.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
        <div>
          <h2
            className="text-[1.25rem] font-bold tracking-[-0.015em]"
            style={{ color: "var(--label)" }}
          >
            {platformName} — {t.historySectionTitle}
          </h2>
          <p
            className="text-[0.875rem] mt-0.5"
            style={{ color: "var(--label-2)" }}
          >
            {t.historySectionSubtitle}
          </p>
        </div>
        <Link
          href="/fee-history/"
          className="inline-flex items-center gap-1 text-[0.875rem] font-semibold hover:underline shrink-0"
          style={{ color: "var(--accent-text)" }}
        >
          {t.historyViewAll}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Stock-Style Interactive Historical Fee Trend Chart */}
      <SinglePlatformFeeChart platformId={platformId} />

      {/* Detailed Chronological Change Log */}
      <div className="apple-list">
        {events.map((ev, idx) => (
          <div
            key={ev.id}
            className={`p-5 sm:p-6 ${idx > 0 ? "apple-row-divider" : ""}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold font-mono-num"
                  style={{ color: "var(--label-2)" }}
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {ev.displayDate}
                </span>
                <ChangeTypeBadge type={ev.changeType} />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[0.8125rem] font-mono-num">
                <span
                  className="rounded-[8px] px-2.5 py-1 font-medium line-through decoration-1"
                  style={{
                    background: "var(--bg-2)",
                    color: "var(--label-2)",
                  }}
                >
                  {t.beforeLabel}: {ev.previousRate}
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
                  {t.afterLabel}: {ev.newRate}
                </span>
              </div>
            </div>

            <h3
              className="mt-3 text-[1rem] font-semibold"
              style={{ color: "var(--label)" }}
            >
              {ev.headline}
            </h3>
            <p
              className="mt-1.5 text-[0.875rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {ev.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
