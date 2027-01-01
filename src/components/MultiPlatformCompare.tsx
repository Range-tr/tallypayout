"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Award, ChevronRight, Info, ShieldCheck } from "lucide-react";
import {
  MarketRegion,
  PlatformId,
  PLATFORMS,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { calculateFees, ShippingMode } from "@/lib/fee-engine";
import { PlatformBadge } from "@/components/PlatformBadge";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/components/LanguageProvider";

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  const formatted = Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${sym}${formatted}`;
}

function parseNum(raw: string): number {
  const n = parseFloat(raw);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function MultiPlatformCompare({
  platformIds,
  defaultSalePrice = 45,
  defaultBuyerShipping = 6,
  defaultSellerShipping = 6,
  defaultItemCost = 14,
  compact = false,
}: {
  platformIds?: PlatformId[];
  defaultSalePrice?: number;
  defaultBuyerShipping?: number;
  defaultSellerShipping?: number;
  defaultItemCost?: number;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const inferredRegion: MarketRegion =
    platformIds && platformIds.length > 0
      ? PLATFORMS[platformIds[0]].country
      : "US";

  const [region, setRegion] = useState<MarketRegion>(inferredRegion);
  const [salePriceStr, setSalePriceStr] = useState(String(defaultSalePrice));
  const [buyerShippingStr, setBuyerShippingStr] = useState(
    String(defaultBuyerShipping)
  );
  const [sellerShippingStr, setSellerShippingStr] = useState(
    String(defaultSellerShipping)
  );
  const [itemCostStr, setItemCostStr] = useState(String(defaultItemCost));
  const [salesTaxStr, setSalesTaxStr] = useState(
    inferredRegion === "UK" ? "0" : "7"
  );
  const [shippingMode, setShippingMode] = useState<ShippingMode>("buyer_pays");
  const [sortBy, setSortBy] = useState<"profit" | "fees">("profit");

  const activePlatforms = useMemo(() => {
    if (platformIds && platformIds.length > 0) {
      return platformIds.map((id) => PLATFORMS[id]);
    }
    return region === "UK" ? UK_PLATFORMS : US_PLATFORMS;
  }, [platformIds, region]);

  const sym = activePlatforms[0]?.currencySymbol ?? "$";

  const handleRegionChange = (nextRegion: MarketRegion) => {
    setRegion(nextRegion);
    setSalesTaxStr(nextRegion === "UK" ? "0" : "7");
  };

  const rows = useMemo(() => {
    const computed = activePlatforms.map((platform) => {
      const result = calculateFees(platform.id, {
        salePrice: parseNum(salePriceStr),
        buyerShipping: parseNum(buyerShippingStr),
        sellerShippingCost: parseNum(sellerShippingStr),
        itemCost: parseNum(itemCostStr),
        salesTaxRate: parseNum(salesTaxStr),
        shippingMode,
        categoryId: platform.defaultCategoryId,
      });
      return { platform, result };
    });

    return computed.sort((a, b) =>
      sortBy === "profit"
        ? b.result.netProfit - a.result.netProfit
        : a.result.totalFees - b.result.totalFees
    );
  }, [
    activePlatforms,
    salePriceStr,
    buyerShippingStr,
    sellerShippingStr,
    itemCostStr,
    salesTaxStr,
    shippingMode,
    sortBy,
  ]);

  const bestProfit = rows.length > 0 ? rows[0].result.netProfit : 0;

  return (
    <div className="apple-card overflow-hidden">
      {/* Shared Input Controls */}
      <div
        className="p-5 sm:p-6"
        style={{ borderBottom: "0.5px solid var(--separator)" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2
              className="text-[1.0625rem] font-semibold"
              style={{ color: "var(--label)" }}
            >
              {t.compareInputTitle}
            </h2>
            <p
              className="text-[0.8125rem] mt-0.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.compareInputSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            {(!platformIds || platformIds.length === 0) && (
              <div className="apple-segmented">
                <button
                  type="button"
                  aria-pressed={region === "US"}
                  onClick={() => handleRegionChange("US")}
                >
                  US ($ • 10)
                </button>
                <button
                  type="button"
                  aria-pressed={region === "UK"}
                  onClick={() => handleRegionChange("UK")}
                >
                  UK (£ • 5)
                </button>
              </div>
            )}
            <div className="apple-segmented">
              <button
                type="button"
                aria-pressed={shippingMode === "buyer_pays"}
                onClick={() => setShippingMode("buyer_pays")}
              >
                {t.buyerPaysShipping}
              </button>
              <button
                type="button"
                aria-pressed={shippingMode === "free_shipping"}
                onClick={() => setShippingMode("free_shipping")}
              >
                {t.freeShippingSellerPays}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div>
            <label
              className="block text-[0.75rem] font-medium mb-1"
              style={{ color: "var(--label-2)" }}
            >
              {t.salePriceShort} ({sym})
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={salePriceStr}
              onChange={(e) => setSalePriceStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>
          <div>
            <label
              className="block text-[0.75rem] font-medium mb-1"
              style={{ color: "var(--label-2)" }}
            >
              {t.itemCostShort} ({sym})
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={itemCostStr}
              onChange={(e) => setItemCostStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>
          <div>
            <label
              className="block text-[0.75rem] font-medium mb-1"
              style={{ color: "var(--label-2)" }}
            >
              {t.buyerShipShort} ({sym})
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              disabled={shippingMode === "free_shipping"}
              value={shippingMode === "free_shipping" ? "0" : buyerShippingStr}
              onChange={(e) => setBuyerShippingStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>
          <div>
            <label
              className="block text-[0.75rem] font-medium mb-1"
              style={{ color: "var(--label-2)" }}
            >
              {t.sellerShipShort} ({sym})
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={sellerShippingStr}
              onChange={(e) => setSellerShippingStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label
              className="block text-[0.75rem] font-medium mb-1"
              style={{ color: "var(--label-2)" }}
            >
              {t.taxShort}
            </label>
            <input
              type="number"
              min="0"
              max="25"
              step="0.5"
              value={salesTaxStr}
              onChange={(e) => setSalesTaxStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* Sort Bar */}
      {!compact && activePlatforms.length > 2 && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[0.8125rem]"
          style={{
            background: "var(--bg-2)",
            borderBottom: "0.5px solid var(--separator)",
            color: "var(--label-2)",
          }}
        >
          <span>
            2027 {region} ({sym})
          </span>
          <div className="apple-segmented">
            <button
              type="button"
              aria-pressed={sortBy === "profit"}
              onClick={() => setSortBy("profit")}
              className="!text-[0.75rem] !min-h-[30px]"
            >
              {t.sortProfit}
            </button>
            <button
              type="button"
              aria-pressed={sortBy === "fees"}
              onClick={() => setSortBy("fees")}
              className="!text-[0.75rem] !min-h-[30px]"
            >
              {t.sortFees}
            </button>
          </div>
        </div>
      )}

      {/* Results Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr
              className="text-[0.75rem] font-semibold uppercase tracking-[0.03em]"
              style={{
                color: "var(--label-2)",
                borderBottom: "0.5px solid var(--separator)",
              }}
            >
              <th className="py-3 pl-5 pr-3">{t.colPlatform}</th>
              <th className="py-3 px-3 text-right">{t.colTotalFees}</th>
              <th className="py-3 px-3 text-right">{t.colEffFee}</th>
              <th className="py-3 px-3 text-right">{t.colNetProfit}</th>
              <th className="py-3 px-3 text-right hidden sm:table-cell">
                {t.colMargin}
              </th>
              <th className="py-3 pl-3 pr-5 text-right">{t.colAction}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ platform, result }, index) => {
              const isBest = index === 0;
              const diffFromBest = result.netProfit - bestProfit;
              return (
                <tr
                  key={platform.id}
                  className={index > 0 ? "apple-row-divider" : ""}
                  style={{
                    background: isBest ? "var(--green-tint)" : "transparent",
                  }}
                >
                  <td className="py-3.5 pl-5 pr-3">
                    <div className="flex items-center gap-3">
                      <PlatformBadge platform={platform} size="sm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-semibold text-[0.9375rem]"
                            style={{ color: "var(--label)" }}
                          >
                            {platform.shortName}
                          </span>
                          {isBest && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold"
                              style={{
                                background: "var(--bg-cell)",
                                color: "var(--green-text)",
                              }}
                            >
                              <Award className="h-3 w-3" aria-hidden="true" />
                              {t.bestPayoutBadge}
                            </span>
                          )}
                        </div>
                        <span
                          className="text-[0.75rem] block"
                          style={{ color: "var(--label-2)" }}
                        >
                          {
                            platform.categories.find(
                              (c) => c.id === platform.defaultCategoryId
                            )?.label
                          }
                        </span>
                      </div>
                    </div>
                  </td>
                  <td
                    className="py-3.5 px-3 text-right font-semibold tabular-nums text-[0.9375rem]"
                    style={{ color: "var(--red-text)" }}
                  >
                    -{fmtMoney(result.totalFees, sym)}
                  </td>
                  <td
                    className="py-3.5 px-3 text-right tabular-nums text-[0.875rem]"
                    style={{ color: "var(--label-2)" }}
                  >
                    {result.effectiveFeeRatePct.toFixed(1)}%
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <span
                      className="font-bold tabular-nums block text-[0.9375rem]"
                      style={{
                        color:
                          result.netProfit >= 0
                            ? "var(--green-text)"
                            : "var(--red-text)",
                      }}
                    >
                      {fmtMoney(result.netProfit, sym)}
                    </span>
                    {!isBest && (
                      <span
                        className="text-[0.75rem] tabular-nums"
                        style={{ color: "var(--label-2)" }}
                      >
                        {fmtMoney(diffFromBest, sym)} {t.vsBest}
                      </span>
                    )}
                  </td>
                  <td
                    className="py-3.5 px-3 text-right font-medium tabular-nums text-[0.875rem] hidden sm:table-cell"
                    style={{ color: "var(--label)" }}
                  >
                    {result.profitMarginPct.toFixed(1)}%
                  </td>
                  <td className="py-3.5 pl-3 pr-5 text-right">
                    <Link
                      href={`/calculators/${platform.slug}/`}
                      className="inline-flex items-center gap-0.5 min-h-[36px] rounded-[10px] px-3 text-[0.8125rem] font-semibold transition-opacity hover:opacity-80"
                      style={{
                        background: "var(--fill-2)",
                        color: "var(--accent-text)",
                      }}
                    >
                      {t.customizeBtn}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <div
        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.75rem]"
        style={{
          background: "var(--bg-2)",
          borderTop: "0.5px solid var(--separator)",
          color: "var(--label-2)",
        }}
      >
        <span className="flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {t.compareFooterBaseline} ({region})
        </span>
        <span
          className="inline-flex items-center gap-1 font-medium shrink-0"
          style={{ color: "var(--green-text)" }}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {SITE_CONFIG.name} · {t.compareFooterEngine}
        </span>
      </div>
    </div>
  );
}
