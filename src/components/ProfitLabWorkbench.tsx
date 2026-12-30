"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Layers,
  Percent,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  PlatformId,
  PLATFORMS,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { ShippingMode } from "@/lib/fee-engine";
import {
  computeBundleComparison,
  computeDiscountCurve,
} from "@/lib/profit-intelligence";
import { useI18n } from "@/components/LanguageProvider";

function fmt(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parseNum(raw: string): number {
  const n = parseFloat(raw);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function ProfitLabWorkbench() {
  const { t } = useI18n();
  const [platformId, setPlatformId] = useState<PlatformId>("etsy");
  const [salePriceStr, setSalePriceStr] = useState("39.99");
  const [itemCostStr, setItemCostStr] = useState("11");
  const [sellerShipStr, setSellerShipStr] = useState("5.5");
  const [buyerShipStr, setBuyerShipStr] = useState("0");
  const [shippingMode, setShippingMode] =
    useState<ShippingMode>("free_shipping");
  const [salesTaxStr, setSalesTaxStr] = useState("7");
  const [activeDiscount, setActiveDiscount] = useState(15);
  const [pack2Discount, setPack2Discount] = useState(10);
  const [pack3Discount, setPack3Discount] = useState(15);
  const [extraShipStr, setExtraShipStr] = useState("1.25");

  const platform = PLATFORMS[platformId];
  const sym = platform.currencySymbol;

  const handlePlatformChange = (nextId: PlatformId) => {
    setPlatformId(nextId);
    const p = PLATFORMS[nextId];
    setSalesTaxStr(String(p.defaultTaxRate));
    if (p.country === "UK") {
      setSalePriceStr("29.99");
      setItemCostStr("8.5");
      setSellerShipStr("3.35");
      setExtraShipStr("0.85");
    } else {
      setSalePriceStr("39.99");
      setItemCostStr("11");
      setSellerShipStr("5.5");
      setExtraShipStr("1.25");
    }
  };

  const baseInput = useMemo(
    () => ({
      salePrice: parseNum(salePriceStr),
      buyerShipping: parseNum(buyerShipStr),
      sellerShippingCost: parseNum(sellerShipStr),
      itemCost: parseNum(itemCostStr),
      salesTaxRate: parseNum(salesTaxStr),
      shippingMode,
      categoryId: platform.defaultCategoryId,
    }),
    [
      salePriceStr,
      buyerShipStr,
      sellerShipStr,
      itemCostStr,
      salesTaxStr,
      shippingMode,
      platform.defaultCategoryId,
    ]
  );

  const discountCurve = useMemo(
    () => computeDiscountCurve(platformId, baseInput),
    [platformId, baseInput]
  );

  const activeDiscountRow = useMemo(() => {
    return (
      computeDiscountCurve(platformId, baseInput, [activeDiscount])[0] ??
      discountCurve[0]
    );
  }, [platformId, baseInput, activeDiscount, discountCurve]);

  const bundles = useMemo(
    () =>
      computeBundleComparison(
        platformId,
        baseInput,
        { pack2: pack2Discount, pack3: pack3Discount },
        parseNum(extraShipStr)
      ),
    [platformId, baseInput, pack2Discount, pack3Discount, extraShipStr]
  );

  // Clean SVG Discount-vs-Profit Chart
  const W = 620;
  const H = 210;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const profits = discountCurve.map((d) => d.netProfit);
  const minP = Math.min(0, ...profits);
  const maxP = Math.max(1, ...profits) * 1.1;
  const spanP = Math.max(1, maxP - minP);

  const toX = (disc: number) => padL + (disc / 40) * plotW;
  const toY = (val: number) => padT + (1 - (val - minP) / spanP) * plotH;
  const zeroY = toY(0);

  const curvePath = discountCurve
    .map(
      (d, idx) =>
        `${idx === 0 ? "M" : "L"} ${toX(d.discountPct).toFixed(1)} ${toY(d.netProfit).toFixed(1)}`
    )
    .join(" ");

  const activeX = toX(activeDiscount);
  const activeY = toY(activeDiscountRow.netProfit);

  const extraUnitsNeededPct =
    activeDiscountRow.requiredVolumeMultiplier !== null
      ? Math.round((activeDiscountRow.requiredVolumeMultiplier - 1) * 100)
      : null;

  return (
    <div className="space-y-8">
      {/* Shared Economics Input Strip */}
      <div className="apple-card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label
              htmlFor="lab-platform"
              className="block text-[0.8125rem] font-semibold mb-1.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.bulkTargetMarketplace}
            </label>
            <select
              id="lab-platform"
              value={platformId}
              onChange={(e) =>
                handlePlatformChange(e.target.value as PlatformId)
              }
              className="apple-field cursor-pointer"
            >
              <optgroup label={t.bulkUsGroup}>
                {US_PLATFORMS.map((p) => (
                  <option
                    key={p.id}
                    value={p.id}
                    style={{
                      background: "var(--bg-cell)",
                      color: "var(--label)",
                    }}
                  >
                    {p.name} — {p.shortRateSummary}
                  </option>
                ))}
              </optgroup>
              <optgroup label={t.bulkUkGroup}>
                {UK_PLATFORMS.map((p) => (
                  <option
                    key={p.id}
                    value={p.id}
                    style={{
                      background: "var(--bg-cell)",
                      color: "var(--label)",
                    }}
                  >
                    {p.name} — {p.shortRateSummary}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="lab-price"
              className="block text-[0.8125rem] font-semibold mb-1.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.salePriceShort} ({sym})
            </label>
            <input
              id="lab-price"
              type="number"
              min="0"
              step="0.5"
              value={salePriceStr}
              onChange={(e) => setSalePriceStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="lab-cost"
              className="block text-[0.8125rem] font-semibold mb-1.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.itemCostShort} ({sym})
            </label>
            <input
              id="lab-cost"
              type="number"
              min="0"
              step="0.5"
              value={itemCostStr}
              onChange={(e) => setItemCostStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="lab-ship"
              className="block text-[0.8125rem] font-semibold mb-1.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.sellerShipShort} ({sym})
            </label>
            <input
              id="lab-ship"
              type="number"
              min="0"
              step="0.25"
              value={sellerShipStr}
              onChange={(e) => setSellerShipStr(e.target.value)}
              className="apple-field tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <span
              className="block text-[0.8125rem] font-semibold mb-1.5"
              style={{ color: "var(--label-2)" }}
            >
              {t.bulkShippingSetup}
            </span>
            <div className="apple-segmented w-full grid grid-cols-2">
              <button
                type="button"
                aria-pressed={shippingMode === "free_shipping"}
                onClick={() => setShippingMode("free_shipping")}
                className="!px-2 !text-[0.75rem]"
              >
                {t.bulkFreeShip}
              </button>
              <button
                type="button"
                aria-pressed={shippingMode === "buyer_pays"}
                onClick={() => {
                  setShippingMode("buyer_pays");
                  if (parseNum(buyerShipStr) === 0) {
                    setBuyerShipStr(platform.country === "UK" ? "3.5" : "5.99");
                  }
                }}
                className="!px-2 !text-[0.75rem]"
              >
                {t.bulkBuyerPays}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Interactive Discount Trap Simulator */}
      <section className="apple-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div
              className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--red-text)" }}
            >
              <Percent className="h-3.5 w-3.5" aria-hidden="true" />
              {t.labDiscountBadge}
            </div>
            <h2
              className="text-[1.375rem] font-bold tracking-[-0.015em]"
              style={{ color: "var(--label)" }}
            >
              {t.labDiscountTitle}
            </h2>
            <p
              className="text-[0.875rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.labDiscountSubtitle}
            </p>
          </div>

          <div className="min-w-[230px] space-y-1.5">
            <div className="flex items-center justify-between text-[0.9375rem]">
              <label htmlFor="lab-discount-slider" className="font-semibold">
                {t.labPromoDiscount}
              </label>
              <span
                className="text-[1.125rem] font-bold tabular-nums"
                style={{ color: "var(--red-text)" }}
              >
                -{activeDiscount}% OFF
              </span>
            </div>
            <input
              id="lab-discount-slider"
              type="range"
              min="0"
              max="40"
              step="1"
              value={activeDiscount}
              onChange={(e) => setActiveDiscount(Number(e.target.value))}
              className="w-full"
              style={{ accentColor: "var(--accent)" }}
            />
          </div>
        </div>

        {/* Shock Metric Callout + SVG Curve */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div
              className="rounded-[16px] p-5 space-y-2"
              style={{
                background:
                  activeDiscountRow.netProfit <= 0
                    ? "var(--red-tint)"
                    : "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              <span
                className="text-[0.8125rem] font-medium"
                style={{ color: "var(--label-2)" }}
              >
                {t.labPromoPrice}:{" "}
                <strong style={{ color: "var(--label)" }}>
                  {fmt(activeDiscountRow.discountedPrice, sym)}
                </strong>
              </span>
              <div
                className="text-[2.25rem] font-bold leading-none tabular-nums"
                style={{
                  color:
                    activeDiscountRow.netProfit > 0
                      ? "var(--green-text)"
                      : "var(--red-text)",
                }}
              >
                {fmt(activeDiscountRow.netProfit, sym)}
                <span
                  className="ml-2 text-[0.9375rem] font-semibold"
                  style={{ color: "var(--label-2)" }}
                >
                  ({activeDiscountRow.profitMarginPct.toFixed(1)}%)
                </span>
              </div>

              {activeDiscount > 0 && (
                <div className="pt-2 apple-row-divider text-[0.875rem] leading-snug">
                  {extraUnitsNeededPct !== null ? (
                    <p style={{ color: "var(--label)" }}>
                      <AlertTriangle
                        className="inline h-4 w-4 mr-1 -mt-0.5"
                        style={{ color: "var(--orange-text)" }}
                        aria-hidden="true"
                      />
                      {t.labTrapSentence1}{" "}
                      <strong style={{ color: "var(--red-text)" }}>
                        {Math.abs(activeDiscountRow.profitDropPct).toFixed(0)}%
                      </strong>
                      {t.labTrapSentence2}{" "}
                      <strong style={{ color: "var(--accent-text)" }}>
                        +{extraUnitsNeededPct}%
                      </strong>{" "}
                      {t.labTrapSentence3}
                    </p>
                  ) : (
                    <p
                      className="font-semibold"
                      style={{ color: "var(--red-text)" }}
                    >
                      {t.labUnprofitableDiscount}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-[0.875rem]">
              <div
                className="rounded-[12px] p-3.5"
                style={{ background: "var(--bg-2)" }}
              >
                <span
                  className="block text-[0.75rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {t.colTotalFees}
                </span>
                <strong
                  className="tabular-nums"
                  style={{ color: "var(--red-text)" }}
                >
                  -{fmt(activeDiscountRow.totalFees, sym)}
                </strong>
              </div>
              <div
                className="rounded-[12px] p-3.5"
                style={{ background: "var(--bg-2)" }}
              >
                <span
                  className="block text-[0.75rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {t.breakEvenRoasLabel}
                </span>
                <strong className="tabular-nums" style={{ color: "var(--label)" }}>
                  {activeDiscountRow.breakEvenRoas !== null
                    ? `${activeDiscountRow.breakEvenRoas.toFixed(2)}×`
                    : "—"}
                </strong>
              </div>
            </div>
          </div>

          {/* Interactive Profit Decay Curve */}
          <div className="lg:col-span-7">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto select-none overflow-visible"
              role="img"
              aria-label={t.labDiscountTitle}
            >
              {/* Zero Profit Break-Even Line */}
              <line
                x1={padL}
                x2={W - padR}
                y1={zeroY}
                y2={zeroY}
                stroke="var(--red-text)"
                strokeDasharray="4 4"
                strokeWidth="1.25"
                opacity="0.7"
              />
              <text
                x={padL - 8}
                y={zeroY + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--red-text)"
                className="tabular-nums"
              >
                {sym}0
              </text>

              {/* Top Grid */}
              <line
                x1={padL}
                x2={W - padR}
                y1={padT}
                y2={padT}
                stroke="var(--separator)"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 8}
                y={padT + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--label-2)"
                className="tabular-nums"
              >
                {sym}
                {maxP.toFixed(0)}
              </text>

              {/* Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Active Vertical Marker */}
              <line
                x1={activeX}
                x2={activeX}
                y1={padT}
                y2={padT + plotH}
                stroke="var(--label-3)"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={activeY}
                r="6"
                fill={
                  activeDiscountRow.netProfit > 0
                    ? "var(--green)"
                    : "var(--red)"
                }
                stroke="var(--bg-cell)"
                strokeWidth="2.5"
              />

              {/* X-Axis Discount Labels */}
              {[0, 10, 20, 30, 40].map((d) => (
                <text
                  key={d}
                  x={toX(d)}
                  y={H - 6}
                  textAnchor="middle"
                  fontSize="11.5"
                  fill="var(--label-2)"
                  className="tabular-nums"
                >
                  -{d}%
                </text>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2: 1-Pack vs. 2-Pack vs. 3-Pack Bundle Profit Builder */}
      <section className="apple-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div
              className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--green-text)" }}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {t.labBundleBadge}
            </div>
            <h2
              className="text-[1.375rem] font-bold tracking-[-0.015em]"
              style={{ color: "var(--label)" }}
            >
              {t.labBundleTitle}
            </h2>
            <p
              className="text-[0.875rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.labBundleSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:max-w-sm">
            <div>
              <label
                htmlFor="pack2-disc"
                className="block text-[0.75rem] font-medium mb-1"
                style={{ color: "var(--label-2)" }}
              >
                2× {t.labPackUnit} (-%)
              </label>
              <input
                id="pack2-disc"
                type="number"
                min="0"
                max="40"
                value={pack2Discount}
                onChange={(e) => setPack2Discount(Number(e.target.value) || 0)}
                className="apple-field !min-h-[38px] !px-2.5 tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="pack3-disc"
                className="block text-[0.75rem] font-medium mb-1"
                style={{ color: "var(--label-2)" }}
              >
                3× {t.labPackUnit} (-%)
              </label>
              <input
                id="pack3-disc"
                type="number"
                min="0"
                max="50"
                value={pack3Discount}
                onChange={(e) => setPack3Discount(Number(e.target.value) || 0)}
                className="apple-field !min-h-[38px] !px-2.5 tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="extra-ship"
                className="block text-[0.75rem] font-medium mb-1"
                style={{ color: "var(--label-2)" }}
              >
                +{t.labExtraShip} ({sym})
              </label>
              <input
                id="extra-ship"
                type="number"
                min="0"
                step="0.25"
                value={extraShipStr}
                onChange={(e) => setExtraShipStr(e.target.value)}
                className="apple-field !min-h-[38px] !px-2.5 tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bundles.map((b) => {
            const isHero = b.packSize === 2;
            return (
              <div
                key={b.packSize}
                className="rounded-[18px] p-5 flex flex-col justify-between space-y-4"
                style={{
                  background: isHero ? "var(--green-tint)" : "var(--bg-2)",
                  border: isHero
                    ? "1.5px solid var(--green)"
                    : "1px solid var(--border)",
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[1rem] font-bold"
                      style={{ color: "var(--label)" }}
                    >
                      {b.packSize}× {t.labPackUnit}
                    </span>
                    {b.bundleDiscountPct > 0 && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                        style={{
                          background: "var(--bg-cell)",
                          color: "var(--accent-text)",
                        }}
                      >
                        -{b.bundleDiscountPct}% OFF
                      </span>
                    )}
                  </div>

                  <div>
                    <span
                      className="text-[0.8125rem]"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.labBundlePrice}:{" "}
                      <strong style={{ color: "var(--label)" }}>
                        {fmt(b.bundlePrice, sym)}
                      </strong>
                    </span>
                    <div
                      className="mt-1 text-[2rem] font-bold leading-none tabular-nums"
                      style={{
                        color:
                          b.netProfit > 0
                            ? "var(--green-text)"
                            : "var(--red-text)",
                      }}
                    >
                      {fmt(b.netProfit, sym)}
                    </div>
                    {b.packSize > 1 && b.profitLiftPct > 0 && (
                      <span
                        className="mt-1.5 inline-flex items-center gap-1 text-[0.8125rem] font-semibold"
                        style={{ color: "var(--green-text)" }}
                      >
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                        +{b.profitLiftPct.toFixed(0)}% {t.labVsSinglePack}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className="pt-3 apple-row-divider space-y-1.5 text-[0.8125rem] tabular-nums"
                  style={{ color: "var(--label-2)" }}
                >
                  <div className="flex justify-between">
                    <span>{t.marginLabel}</span>
                    <strong style={{ color: "var(--label)" }}>
                      {b.profitMarginPct.toFixed(1)}%
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.sankeyShipping}</span>
                    <strong style={{ color: "var(--label)" }}>
                      {fmt(b.combinedShippingCost, sym)}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.colTotalFees}</span>
                    <strong style={{ color: "var(--red-text)" }}>
                      -{fmt(b.totalFees, sym)}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.breakEvenRoasLabel}</span>
                    <strong style={{ color: "var(--label)" }}>
                      {b.breakEvenRoas !== null
                        ? `${b.breakEvenRoas.toFixed(2)}×`
                        : "—"}
                    </strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="flex items-center gap-2 text-[0.8125rem]"
          style={{ color: "var(--label-2)" }}
        >
          <ShieldCheck
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--green-text)" }}
            aria-hidden="true"
          />
          {t.localPrivacyBadge}
        </div>
      </section>
    </div>
  );
}
