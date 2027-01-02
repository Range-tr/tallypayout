"use client";

import { useEffect, useMemo, useState } from "react";
import { Globe2, RotateCcw, ShieldAlert } from "lucide-react";
import { PlatformConfig } from "@/data/platforms";
import { CalculationResult } from "@/lib/fee-engine";
import {
  calculateCrossBorderEconomics,
  calculateReturnAdjustedProfit,
} from "@/lib/real-world-profit";
import { useI18n } from "@/components/LanguageProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function RealWorldStressPanel({
  platform,
  result,
  itemCost,
  sellerShipping,
}: {
  platform: PlatformConfig;
  result: CalculationResult;
  itemCost: number;
  sellerShipping: number;
}) {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const sym = platform.currencySymbol;
  const isUk = platform.country === "UK";
  const defaultFx = isUk ? 9.15 : 7.2;

  const [tab, setTab] = useState<"returns" | "crossborder">("returns");

  // Tab 1: Return stress state
  const [returnRate, setReturnRate] = useState<number>(12);
  const [returnShip, setReturnShip] = useState<string>(
    platform.id === "amazon-fba" ? "0" : isUk ? "3.20" : "4.50"
  );
  const [writeOffPct, setWriteOffPct] = useState<number>(25);

  // Tab 2: Cross-border state
  const [sourcingCny, setSourcingCny] = useState<string>(() =>
    Math.max(1, itemCost * defaultFx).toFixed(0)
  );
  const [weightG, setWeightG] = useState<string>("350");
  const [freightPerKg, setFreightPerKg] = useState<string>("48");
  const [fxRate, setFxRate] = useState<string>(defaultFx.toFixed(2));
  const [tariffPct, setTariffPct] = useState<string>(isUk ? "0" : "10");
  const [vatPct, setVatPct] = useState<string>(isUk ? "20" : "0");
  const [fxSpreadPct, setFxSpreadPct] = useState<string>("0.7");

  useEffect(() => {
    setSourcingCny(Math.max(0, itemCost * defaultFx).toFixed(0));
  }, [itemCost, defaultFx]);

  const retReport = useMemo(
    () =>
      calculateReturnAdjustedProfit(result, itemCost, sellerShipping, {
        returnRatePct: returnRate,
        returnShippingCost: Math.max(0, parseFloat(returnShip) || 0),
        unsellableWriteOffPct: writeOffPct,
      }),
    [result, itemCost, sellerShipping, returnRate, returnShip, writeOffPct]
  );

  const cbReport = useMemo(
    () =>
      calculateCrossBorderEconomics(result, {
        sourcingCny: Math.max(0, parseFloat(sourcingCny) || 0),
        weightGrams: Math.max(0, parseFloat(weightG) || 0),
        firstLegRateCnyPerKg: Math.max(0, parseFloat(freightPerKg) || 0),
        fxCnyPerUnit: Math.max(0.1, parseFloat(fxRate) || defaultFx),
        importTariffPct: Math.max(0, parseFloat(tariffPct) || 0),
        outputVatPct: Math.max(0, parseFloat(vatPct) || 0),
        payoutFxSpreadPct: Math.max(0, parseFloat(fxSpreadPct) || 0),
        localFulfillmentCost: sellerShipping,
      }),
    [
      result,
      sourcingCny,
      weightG,
      freightPerKg,
      fxRate,
      defaultFx,
      tariffPct,
      vatPct,
      fxSpreadPct,
      sellerShipping,
    ]
  );

  return (
    <section className="apple-card overflow-hidden">
      {/* Header + Mode Tabs */}
      <div
        className="px-6 py-4 flex flex-wrap items-center justify-between gap-4"
        style={{
          background: "var(--bg-2)",
          borderBottom: "1px solid var(--separator)",
        }}
      >
        <div>
          <span
            className="text-[0.6875rem] font-bold uppercase tracking-[0.07em]"
            style={{ color: "var(--accent-text)" }}
          >
            {st.stressBadge}
          </span>
          <h3
            className="text-[1.0625rem] font-bold tracking-[-0.015em]"
            style={{ color: "var(--label)" }}
          >
            {st.stressTitle}
          </h3>
        </div>

        <div
          className="inline-flex rounded-full p-1 text-[0.8125rem] font-semibold"
          style={{
            background: "var(--segment-track)",
            border: "1px solid var(--border)",
          }}
        >
          <button
            type="button"
            onClick={() => setTab("returns")}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer"
            style={{
              background:
                tab === "returns" ? "var(--segment-selected)" : "transparent",
              color: tab === "returns" ? "var(--label)" : "var(--label-2)",
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {st.stressTabReturns}
          </button>
          <button
            type="button"
            onClick={() => setTab("crossborder")}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer"
            style={{
              background:
                tab === "crossborder"
                  ? "var(--segment-selected)"
                  : "transparent",
              color: tab === "crossborder" ? "var(--label)" : "var(--label-2)",
            }}
          >
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            {st.stressTabCrossBorder}
          </button>
        </div>
      </div>

      {tab === "returns" ? (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-4">
            <p
              className="text-[0.84375rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {st.stressSubtitle}
            </p>

            {/* Return Rate Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[0.84375rem] font-semibold">
                <label htmlFor="stress-ret-rate" style={{ color: "var(--label)" }}>
                  {st.retRateLabel}
                </label>
                <span
                  className="font-mono-num text-[1rem] font-bold"
                  style={{
                    color:
                      returnRate >= 18
                        ? "var(--red-text)"
                        : "var(--accent-text)",
                  }}
                >
                  {returnRate}%
                </span>
              </div>
              <input
                id="stress-ret-rate"
                type="range"
                min={0}
                max={40}
                step={1}
                value={returnRate}
                onChange={(e) => setReturnRate(parseInt(e.target.value, 10))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="stress-ret-ship"
                  className="block text-[0.78125rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.retShipLabel} ({sym})
                </label>
                <input
                  id="stress-ret-ship"
                  type="number"
                  min={0}
                  step={0.25}
                  value={returnShip}
                  onChange={(e) => setReturnShip(e.target.value)}
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[0.78125rem] font-semibold mb-1">
                  <label
                    htmlFor="stress-writeoff"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.retWriteOffLabel}
                  </label>
                  <span
                    className="font-mono-num"
                    style={{ color: "var(--label)" }}
                  >
                    {writeOffPct}%
                  </span>
                </div>
                <input
                  id="stress-writeoff"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={writeOffPct}
                  onChange={(e) => setWriteOffPct(parseInt(e.target.value, 10))}
                  className="w-full mt-2 accent-[var(--accent)] cursor-pointer"
                />
              </div>
            </div>

            {/* Platform Specific Return Penalty Callout */}
            <div
              className="rounded-[12px] px-3.5 py-2.5 text-[0.8125rem] flex items-start gap-2"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
                color: "var(--label-2)",
              }}
            >
              <ShieldAlert
                className="h-4 w-4 shrink-0 mt-0.5"
                style={{ color: "var(--orange-text)" }}
                aria-hidden="true"
              />
              <div>
                <strong style={{ color: "var(--label)" }}>
                  {st.retPlatformRuleLabel}
                </strong>{" "}
                {retReport.nonRefundedRuleNote} (
                <span className="font-mono-num font-semibold">
                  -{fmtMoney(retReport.nonRefundedPlatformFee, sym)}
                </span>
                )
              </div>
            </div>
          </div>

          {/* Right Impact KPIs */}
          <div
            className="lg:col-span-5 rounded-[16px] p-5 space-y-3.5"
            style={{
              background: "var(--bg-2)",
              border: "1px solid var(--border)",
            }}
          >
            <div>
              <span
                className="text-[0.78125rem] font-semibold"
                style={{ color: "var(--label-2)" }}
              >
                {st.retBlendedProfit}
              </span>
              <div
                className="mt-1 text-[2rem] font-bold leading-none font-mono-num"
                style={{
                  color:
                    retReport.expectedNetProfit >= 0
                      ? "var(--green-text)"
                      : "var(--red-text)",
                }}
              >
                {fmtMoney(retReport.expectedNetProfit, sym)}
              </div>
            </div>

            <div className="pt-3 apple-row-divider space-y-2 text-[0.8125rem] font-mono-num">
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--label-2)" }}>
                  {st.retLossPerReturn}
                </span>
                <strong style={{ color: "var(--red-text)" }}>
                  -{fmtMoney(retReport.lossOnReturnedOrder, sym)}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--label-2)" }}>
                  {st.retProfitEroded}
                </span>
                <strong style={{ color: "var(--orange-text)" }}>
                  -{fmtMoney(retReport.profitDropPerOrder, sym)}
                  {retReport.profitDropPct !== null
                    ? ` (-${retReport.profitDropPct.toFixed(1)}%)`
                    : ""}
                </strong>
              </div>
              {retReport.maxBreakEvenReturnRatePct !== null && (
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--label-2)" }}>
                    {st.retMaxCeiling}
                  </span>
                  <strong style={{ color: "var(--label)" }}>
                    {retReport.maxBreakEvenReturnRatePct.toFixed(1)}%
                  </strong>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Cross-Border Inputs */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="cb-sourcing"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbSourcingCny}
              </label>
              <input
                id="cb-sourcing"
                type="number"
                min={0}
                step={1}
                value={sourcingCny}
                onChange={(e) => setSourcingCny(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="cb-weight"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbWeightG}
              </label>
              <input
                id="cb-weight"
                type="number"
                min={0}
                step={25}
                value={weightG}
                onChange={(e) => setWeightG(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="cb-freight"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbFreightPerKg}
              </label>
              <input
                id="cb-freight"
                type="number"
                min={0}
                step={2}
                value={freightPerKg}
                onChange={(e) => setFreightPerKg(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="cb-fx"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbExchangeRate}
              </label>
              <input
                id="cb-fx"
                type="number"
                min={0.5}
                step={0.05}
                value={fxRate}
                onChange={(e) => setFxRate(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="cb-tariff"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbTariffPct}
              </label>
              <input
                id="cb-tariff"
                type="number"
                min={0}
                max={150}
                step={1}
                value={tariffPct}
                onChange={(e) => setTariffPct(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="cb-vat"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbVatPct}
              </label>
              <input
                id="cb-vat"
                type="number"
                min={0}
                max={30}
                step={1}
                value={vatPct}
                onChange={(e) => setVatPct(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>

            <div className="col-span-2 sm:col-span-3">
              <label
                htmlFor="cb-spread"
                className="block text-[0.75rem] font-semibold mb-1"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbFxSpreadPct} (~0.5%–1.2%)
              </label>
              <input
                id="cb-spread"
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={fxSpreadPct}
                onChange={(e) => setFxSpreadPct(e.target.value)}
                className="apple-field !min-h-[40px] font-mono-num"
              />
            </div>
          </div>

          {/* Right Cross-Border RMB & Local Output */}
          <div
            className="lg:col-span-5 rounded-[16px] p-5 space-y-3.5"
            style={{
              background: "var(--bg-2)",
              border: "1px solid var(--border)",
            }}
          >
            <div>
              <span
                className="text-[0.78125rem] font-semibold"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbNetRmb}
              </span>
              <div
                className="mt-1 text-[2rem] font-bold leading-none font-mono-num"
                style={{
                  color:
                    cbReport.netProfitCny >= 0
                      ? "var(--green-text)"
                      : "var(--red-text)",
                }}
              >
                {fmtMoney(cbReport.netProfitCny, "¥")}
              </div>
              <p
                className="mt-1.5 text-[0.8125rem] font-mono-num"
                style={{ color: "var(--label-2)" }}
              >
                {st.cbNetLocal}:{" "}
                <strong style={{ color: "var(--label)" }}>
                  {fmtMoney(cbReport.netProfitMarket, sym)}
                </strong>{" "}
                ({cbReport.trueMarginPct.toFixed(1)}%)
              </p>
            </div>

            <div className="pt-3 apple-row-divider space-y-2 text-[0.8125rem] font-mono-num">
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--label-2)" }}>
                  {st.cbLandedCost}
                </span>
                <strong style={{ color: "var(--label)" }}>
                  -{fmtMoney(cbReport.totalLandedCostMarket, sym)}
                </strong>
              </div>
              {cbReport.vatMarket > 0 && (
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--label-2)" }}>
                    {st.cbVatExtracted}
                  </span>
                  <strong style={{ color: "var(--orange-text)" }}>
                    -{fmtMoney(cbReport.vatMarket, sym)}
                  </strong>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--label-2)" }}>{st.cbFxFee}</span>
                <strong style={{ color: "var(--label-2)" }}>
                  -{fmtMoney(cbReport.payoutFxFeeMarket, sym)}
                </strong>
              </div>
              {cbReport.landedRoiPct !== null && (
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--label-2)" }}>
                    {st.cbLandedRoi}
                  </span>
                  <strong style={{ color: "var(--accent-text)" }}>
                    {cbReport.landedRoiPct.toFixed(1)}%
                  </strong>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
