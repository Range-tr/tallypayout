"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Award, Loader2, Sparkles } from "lucide-react";
import { PLATFORMS } from "@/data/platforms";
import { calculateFees, CalculationResult } from "@/lib/fee-engine";
import { ParsedProfitQuery, runAiProfitQuery } from "@/lib/ai-client";
import { PlatformBadge } from "@/components/PlatformBadge";
import { useI18n } from "@/components/LanguageProvider";

function fmt(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function AiSpotlightBar({ initialQuery }: { initialQuery?: string }) {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [parsed, setParsed] = useState<ParsedProfitQuery | null>(null);
  const [results, setResults] = useState<
    { id: ParsedProfitQuery["platforms"][number]; calc: CalculationResult }[]
  >([]);

  const runQuery = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setQuery(trimmed);
      setLoading(true);
      try {
        const p = await runAiProfitQuery(trimmed, locale);
        const computed = p.platforms
          .map((id) => {
            const plat = PLATFORMS[id];
            const calc = calculateFees(id, {
              salePrice: p.salePrice,
              itemCost: p.itemCost,
              sellerShippingCost: p.sellerShippingCost,
              buyerShipping: p.freeShipping ? 0 : p.buyerShipping,
              salesTaxRate: plat.defaultTaxRate,
              shippingMode: p.freeShipping ? "free_shipping" : "buyer_pays",
              categoryId: plat.defaultCategoryId,
              addons: {
                tiktokAffiliateRate: p.tiktokAffiliateRate,
                ebayPromotedRate: p.ebayPromotedRate,
              },
            });
            return { id, calc };
          })
          .sort((a, b) => b.calc.netProfit - a.calc.netProfit);

        setParsed(p);
        setResults(computed);
      } finally {
        setLoading(false);
      }
    },
    [locale]
  );

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      runQuery(initialQuery);
    }
  }, [initialQuery, runQuery]);

  const buildDeepLink = (slug: string, p: ParsedProfitQuery) => {
    const sp = new URLSearchParams();
    sp.set("p", String(p.salePrice));
    sp.set("c", String(p.itemCost));
    sp.set("ss", String(p.sellerShippingCost));
    sp.set("bs", String(p.freeShipping ? 0 : p.buyerShipping));
    sp.set("sm", p.freeShipping ? "free_shipping" : "buyer_pays");
    if (p.tiktokAffiliateRate > 0) sp.set("aff", String(p.tiktokAffiliateRate));
    if (p.ebayPromotedRate > 0) sp.set("pr", String(p.ebayPromotedRate));
    return `/calculators/${slug}/?${sp.toString()}`;
  };

  return (
    <div className="apple-card p-5 sm:p-7 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-1.5 text-[0.84375rem] font-semibold"
          style={{ color: "var(--accent-text)" }}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {t.aiSpotlightTitle}
        </div>
        <span
          className="text-[0.75rem]"
          style={{ color: "var(--label-2)" }}
        >
          {t.aiSpotlightBadge}
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runQuery(query);
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.aiSpotlightPlaceholder}
          aria-label={t.aiSpotlightTitle}
          className="apple-field !min-h-[46px] !rounded-full !px-5 flex-1"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="apple-btn apple-btn--prominent !min-h-[46px] shrink-0"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          )}
          {loading ? t.aiThinking : t.aiSpotlightBtn}
        </button>
      </form>

      {/* 1-Click Demo Prompts */}
      <div className="flex flex-wrap items-center gap-2 text-[0.75rem]">
        <span style={{ color: "var(--label-2)" }}>{t.aiTryExamples}</span>
        {[t.aiExample1, t.aiExample2, t.aiExample3].map((ex, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => runQuery(ex)}
            className="max-w-full rounded-[14px] sm:rounded-full px-3.5 py-1.5 sm:py-1 text-left leading-snug whitespace-normal break-words transition-colors hover:bg-[var(--fill)] cursor-pointer"
            style={{
              background: "var(--bg-2)",
              border: "1px solid var(--border)",
              color: "var(--label)",
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      {/* Instant Deterministic Result Cards */}
      {parsed && results.length > 0 && (
        <div className="tp-panel-animate pt-4 apple-row-divider space-y-4">
          {parsed.advice && (
            <div
              className="rounded-[16px] px-4 py-3 text-[0.875rem] leading-relaxed flex flex-wrap items-center justify-between gap-2"
              style={{
                background: "var(--bg-2)",
                color: "var(--label)",
              }}
            >
              <span>{parsed.advice}</span>
              <span
                className="text-[0.6875rem] font-semibold rounded-full px-2.5 py-0.5 shrink-0"
                style={{
                  background: "var(--bg-cell)",
                  color: "var(--label-2)",
                  border: "1px solid var(--border)",
                }}
              >
                {parsed.source === "workers-ai"
                  ? t.aiBadgeEdge
                  : t.aiBadgeSmartLocal}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {results.map(({ id, calc }, idx) => {
              const plat = PLATFORMS[id];
              const isBest = idx === 0;
              return (
                <Link
                  key={id}
                  href={buildDeepLink(plat.slug, parsed)}
                  className="rounded-[18px] p-4 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                  style={{
                    background: isBest ? "var(--green-tint)" : "var(--bg-2)",
                    border: isBest
                      ? "1.5px solid var(--green)"
                      : "1px solid var(--border)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <PlatformBadge platform={plat} size="sm" />
                        <span
                          className="font-semibold text-[0.875rem] truncate"
                          style={{ color: "var(--label)" }}
                        >
                          {plat.shortName}
                        </span>
                      </div>
                      {isBest && (
                        <Award
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--green-text)" }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div
                      className="mt-3 text-[1.5rem] font-bold tabular-nums leading-none"
                      style={{
                        color:
                          calc.netProfit >= 0
                            ? "var(--green-text)"
                            : "var(--red-text)",
                      }}
                    >
                      {fmt(calc.netProfit, plat.currencySymbol)}
                    </div>
                    <div
                      className="mt-1.5 text-[0.75rem] tabular-nums"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.colTotalFees}: -{fmt(calc.totalFees, plat.currencySymbol)} ·{" "}
                      {t.marginLabel}: {calc.profitMarginPct.toFixed(1)}%
                    </div>
                  </div>

                  <span
                    className="mt-3 inline-flex items-center gap-1 text-[0.75rem] font-semibold"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {t.aiOpenPrefilled}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
