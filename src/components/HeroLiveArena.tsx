"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Globe2,
  RotateCcw,
  Star,
  Trophy,
} from "lucide-react";
import {
  FLAGSHIP_US_PLATFORMS,
  PAYMENT_PLATFORMS,
  PLATFORM_LIST,
  PlatformConfig,
  RESALE_US_PLATFORMS,
  UK_PLATFORMS,
} from "@/data/platforms";
import { calculateFees } from "@/lib/fee-engine";
import {
  calculateCrossBorderEconomics,
  calculateReturnAdjustedProfit,
} from "@/lib/real-world-profit";
import { PlatformBadge } from "@/components/PlatformBadge";
import { useI18n } from "@/components/LanguageProvider";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

interface ArchetypePreset {
  id: string;
  usPrice: number;
  usCost: number;
  usShip: number;
  ukPrice: number;
  ukCost: number;
  ukShip: number;
  retPct: number;
}

const PRESETS: ArchetypePreset[] = [
  {
    id: "apparel",
    usPrice: 42,
    usCost: 11,
    usShip: 5.2,
    ukPrice: 34,
    ukCost: 9,
    ukShip: 3.4,
    retPct: 14,
  },
  {
    id: "sneakers",
    usPrice: 220,
    usCost: 145,
    usShip: 9.5,
    ukPrice: 175,
    ukCost: 115,
    ukShip: 6.5,
    retPct: 4,
  },
  {
    id: "pod",
    usPrice: 34.99,
    usCost: 12.5,
    usShip: 4.8,
    ukPrice: 27.99,
    ukCost: 10,
    ukShip: 3.5,
    retPct: 5,
  },
  {
    id: "electronics",
    usPrice: 129,
    usCost: 62,
    usShip: 6.8,
    ukPrice: 105,
    ukCost: 50,
    ukShip: 4.5,
    retPct: 8,
  },
  {
    id: "cliff",
    usPrice: 15.0,
    usCost: 4.5,
    usShip: 3.9,
    ukPrice: 12.0,
    ukCost: 3.5,
    ukShip: 2.8,
    retPct: 0,
  },
];

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

type ArenaGroup = "flagship" | "resale" | "uk" | "payments" | "pinned";

export function HeroLiveArena() {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const { defaults } = useSellerWorkspace();

  const [arenaGroup, setArenaGroup] = useState<ArenaGroup>("flagship");
  const [activePreset, setActivePreset] = useState<string>("apparel");
  const [salePrice, setSalePrice] = useState<number>(42);
  const [unitCost, setUnitCost] = useState<number>(11);
  const [shipCost, setShipCost] = useState<number>(5.2);
  const [returnRate, setReturnRate] = useState<number>(14);
  const [crossBorder, setCrossBorder] = useState<boolean>(false);

  const isUkMode = arenaGroup === "uk";
  const sym = isUkMode ? "£" : "$";
  const fx = isUkMode ? defaults.fxGbpToCny : defaults.fxUsdToCny;

  const platforms: PlatformConfig[] = useMemo(() => {
    if (arenaGroup === "uk") return UK_PLATFORMS;
    if (arenaGroup === "resale") return RESALE_US_PLATFORMS;
    if (arenaGroup === "payments") return PAYMENT_PLATFORMS;
    if (arenaGroup === "pinned") {
      const pinnedList = PLATFORM_LIST.filter(
        (p) =>
          defaults.pinnedPlatforms.includes(p.id) && p.country === "US"
      );
      return pinnedList.length > 0 ? pinnedList : FLAGSHIP_US_PLATFORMS;
    }
    return FLAGSHIP_US_PLATFORMS;
  }, [arenaGroup, defaults.pinnedPlatforms]);

  const applyPreset = (p: ArchetypePreset, uk = isUkMode) => {
    setActivePreset(p.id);
    if (!uk) {
      setSalePrice(p.usPrice);
      setUnitCost(p.usCost);
      setShipCost(p.usShip);
    } else {
      setSalePrice(p.ukPrice);
      setUnitCost(p.ukCost);
      setShipCost(p.ukShip);
    }
    setReturnRate(p.retPct);
  };

  const switchArenaGroup = (next: ArenaGroup) => {
    const wasUk = arenaGroup === "uk";
    const nextUk = next === "uk";
    setArenaGroup(next);
    if (wasUk !== nextUk) {
      const found = PRESETS.find((p) => p.id === activePreset) ?? PRESETS[0];
      applyPreset(found, nextUk);
    }
  };

  const region = isUkMode ? "UK" : "US";

  const ranked = useMemo(() => {
    const taxRate = region === "US" ? 7 : 0;

    return platforms
      .map((plat) => {
        // Use sneaker category on eBay US when sneaker preset or $150+ sneaker range is active
        const catId =
          plat.id === "ebay" && activePreset === "sneakers" && salePrice >= 150
            ? "sneakers-150"
            : plat.defaultCategoryId;

        // On FBA/WFS, outbound fulfillment covers last-mile shipping; StockX & GOAT bundle $5 label
        const effectiveSellerShip =
          plat.id === "amazon-fba" || plat.id === "amazon-uk"
            ? Math.min(1.5, shipCost * 0.25)
            : plat.id === "stockx" || plat.id === "goat"
            ? 0
            : shipCost;

        const base = calculateFees(plat.id, {
          salePrice,
          buyerShipping: 0,
          sellerShippingCost: effectiveSellerShip,
          itemCost: unitCost,
          salesTaxRate: taxRate,
          shippingMode: "free_shipping",
          categoryId: catId,
        });

        let finalNet = base.netProfit;
        let finalNetCny = base.netProfit * fx;

        if (crossBorder) {
          const cb = calculateCrossBorderEconomics(base, {
            sourcingCny: unitCost * fx,
            weightGrams: 350,
            firstLegRateCnyPerKg: 48,
            fxCnyPerUnit: fx,
            importTariffPct: region === "US" ? 10 : 0,
            outputVatPct: region === "UK" ? 20 : 0,
            payoutFxSpreadPct: 0.7,
            localFulfillmentCost: effectiveSellerShip,
          });
          finalNet = cb.netProfitMarket;
          finalNetCny = cb.netProfitCny;
        }

        if (returnRate > 0) {
          // Adjust base result with cross-border profit if active
          const adjustedBase = crossBorder
            ? { ...base, netProfit: finalNet }
            : base;
          const ret = calculateReturnAdjustedProfit(
            adjustedBase,
            unitCost,
            effectiveSellerShip,
            {
              returnRatePct: returnRate,
              returnShippingCost:
                plat.id === "amazon-fba" ? 0 : effectiveSellerShip * 0.85,
              unsellableWriteOffPct: 20,
            }
          );
          finalNet = ret.expectedNetProfit;
          finalNetCny = finalNet * fx;
        }

        const marginPct = salePrice > 0 ? (finalNet / salePrice) * 100 : 0;

        const qs = new URLSearchParams({
          p: salePrice.toFixed(2),
          c: unitCost.toFixed(2),
          ss: effectiveSellerShip.toFixed(2),
          bs: "0",
          sm: "free_shipping",
        });

        return {
          platform: plat,
          totalFees: base.totalFees,
          effectiveFeePct: base.effectiveFeeRatePct,
          netProfit: finalNet,
          netProfitCny: finalNetCny,
          marginPct,
          href: `/calculators/${plat.slug}/?${qs.toString()}`,
        };
      })
      .sort((a, b) => b.netProfit - a.netProfit);
  }, [platforms, region, salePrice, unitCost, shipCost, returnRate, crossBorder, activePreset, fx]);

  const best = ranked[0];
  const worst = ranked[ranked.length - 1];
  const spread = best && worst ? best.netProfit - worst.netProfit : 0;
  const maxAbsProfit = Math.max(
    1,
    ...ranked.map((r) => Math.abs(r.netProfit))
  );

  const showPoshmarkCliff =
    region === "US" && salePrice >= 15.0 && salePrice <= 15.05;
  const showSneakerTier =
    region === "US" && activePreset === "sneakers" && salePrice >= 150;

  const presetLabels: Record<string, string> = {
    apparel: st.arenaPresetApparel,
    sneakers: st.arenaPresetSneakers,
    pod: st.arenaPresetPod,
    electronics: st.arenaPresetElectronics,
    cliff: st.arenaPresetCliff,
  };

  return (
    <div className="apple-card overflow-hidden">
      {/* Top Studio Bar: Badge + Presets + US/UK Switch */}
      <div
        className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
        style={{
          background: "var(--bg-2)",
          borderBottom: "1px solid var(--separator)",
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em]"
            style={{
              background: "var(--green-tint)",
              color: "var(--green-text)",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)]" />
            {st.arenaBadge}
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((p) => {
              const isActive = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="rounded-full px-3 py-1 text-[0.75rem] font-semibold transition-colors cursor-pointer"
                  style={{
                    background: isActive
                      ? "var(--btn-primary-bg)"
                      : "var(--bg-cell)",
                    color: isActive ? "var(--btn-primary-fg)" : "var(--label-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {presetLabels[p.id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 26-Channel Category Group Switcher */}
        <div
          className="flex flex-wrap rounded-full p-0.5 text-[0.73rem] font-semibold gap-0.5"
          style={{
            background: "var(--segment-track)",
            border: "1px solid var(--border)",
          }}
        >
          {(
            [
              { id: "flagship", label: st.groupFlagship },
              { id: "resale", label: st.groupResale },
              { id: "uk", label: st.groupUk },
              { id: "payments", label: st.groupPayments },
              { id: "pinned", label: st.groupPinned, star: true },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => switchArenaGroup(g.id)}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors cursor-pointer"
              style={{
                background:
                  arenaGroup === g.id
                    ? "var(--segment-selected)"
                    : "transparent",
                color:
                  arenaGroup === g.id ? "var(--label)" : "var(--label-2)",
              }}
            >
              {"star" in g && g.star && (
                <Star className="h-3 w-3 fill-current" style={{ color: "var(--accent-text)" }} />
              )}
              <span>{g.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Left Interactive Controls (5 cols) | Right Live Ranked Bar Race (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div
          className="lg:col-span-5 p-5 sm:p-6 space-y-4 border-b lg:border-b-0 lg:border-r flex flex-col justify-between"
          style={{ borderColor: "var(--separator)" }}
        >
          <div className="space-y-4">
            <div>
              <h2
                className="text-[1.125rem] font-bold tracking-[-0.015em]"
                style={{ color: "var(--label)" }}
              >
                {st.arenaTitle}
              </h2>
              <p
                className="mt-1 text-[0.8125rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {st.arenaSubtitle}
              </p>
            </div>

            {/* Sale Price Slider + Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[0.8125rem] font-semibold">
                <label htmlFor="arena-sale-price" style={{ color: "var(--label)" }}>
                  {st.arenaSalePrice} ({sym})
                </label>
                <span
                  className="font-mono-num text-[1rem] font-bold"
                  style={{ color: "var(--accent-text)" }}
                >
                  {fmtMoney(salePrice, sym)}
                </span>
              </div>
              <input
                id="arena-sale-price"
                type="range"
                min={8}
                max={350}
                step={0.5}
                value={Math.min(350, salePrice)}
                onChange={(e) => {
                  setActivePreset("custom");
                  setSalePrice(parseFloat(e.target.value));
                }}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            {/* Cost & Shipping Compact 2-Col */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="arena-unit-cost"
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.arenaUnitCost} ({sym})
                </label>
                <input
                  id="arena-unit-cost"
                  type="number"
                  min={0}
                  step={0.5}
                  value={unitCost}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setUnitCost(Math.max(0, parseFloat(e.target.value) || 0));
                  }}
                  className="apple-field !min-h-[38px] !text-[0.875rem] font-mono-num"
                />
              </div>
              <div>
                <label
                  htmlFor="arena-ship-cost"
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.arenaShipCost} ({sym})
                </label>
                <input
                  id="arena-ship-cost"
                  type="number"
                  min={0}
                  step={0.25}
                  value={shipCost}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setShipCost(Math.max(0, parseFloat(e.target.value) || 0));
                  }}
                  className="apple-field !min-h-[38px] !text-[0.875rem] font-mono-num"
                />
              </div>
            </div>

            {/* Return Rate Stress Slider */}
            <div
              className="rounded-[14px] p-3.5 space-y-1.5"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center justify-between text-[0.8125rem] font-semibold">
                <label
                  htmlFor="arena-return-rate"
                  className="inline-flex items-center gap-1.5"
                  style={{ color: "var(--label)" }}
                >
                  <RotateCcw
                    className="h-3.5 w-3.5"
                    style={{
                      color:
                        returnRate >= 15
                          ? "var(--red-text)"
                          : "var(--accent-text)",
                    }}
                    aria-hidden="true"
                  />
                  {st.arenaReturnRate}
                </label>
                <span
                  className="font-mono-num font-bold"
                  style={{
                    color:
                      returnRate >= 15
                        ? "var(--red-text)"
                        : returnRate > 0
                        ? "var(--orange-text)"
                        : "var(--label-2)",
                  }}
                >
                  {returnRate}%
                </span>
              </div>
              <input
                id="arena-return-rate"
                type="range"
                min={0}
                max={35}
                step={1}
                value={returnRate}
                onChange={(e) => setReturnRate(parseInt(e.target.value, 10))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            {/* Cross-Border Toggle */}
            <label
              className="flex items-start gap-2.5 rounded-[14px] p-3.5 cursor-pointer transition-colors"
              style={{
                background: crossBorder ? "var(--green-tint)" : "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              <input
                type="checkbox"
                checked={crossBorder}
                onChange={(e) => setCrossBorder(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--accent)] cursor-pointer"
              />
              <div className="min-w-0 text-[0.78125rem] leading-snug">
                <span
                  className="font-semibold flex items-start gap-1.5"
                  style={{ color: "var(--label)" }}
                >
                  <Globe2
                    className="h-3.5 w-3.5 shrink-0 mt-0.5"
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                  <span>{st.arenaCrossBorderToggle}</span>
                </span>
                {crossBorder && (
                  <p
                    className="mt-1 text-[0.71875rem]"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.arenaCrossBorderHint}
                  </p>
                )}
              </div>
            </label>
          </div>

          {/* Dynamic Spread & Cliff Alerts */}
          <div className="space-y-2 pt-2">
            {showPoshmarkCliff && (
              <div
                className="rounded-[12px] px-3 py-2 text-[0.75rem] font-medium flex items-start gap-2"
                style={{
                  background: "var(--orange-tint)",
                  color: "var(--orange-text)",
                }}
              >
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{st.arenaCliffPoshmark}</span>
              </div>
            )}
            {showSneakerTier && (
              <div
                className="rounded-[12px] px-3 py-2 text-[0.75rem] font-medium flex items-start gap-2"
                style={{
                  background: "var(--green-tint)",
                  color: "var(--green-text)",
                }}
              >
                <Trophy className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{st.arenaCliffEbaySneaker}</span>
              </div>
            )}
            {best && worst && (
              <div
                className="rounded-[12px] px-3.5 py-2.5 text-[0.78125rem] leading-snug"
                style={{
                  background: "var(--bg-2)",
                  color: "var(--label-2)",
                }}
              >
                <strong style={{ color: "var(--label)" }}>
                  {st.arenaSpreadPrefix} {best.platform.shortName}
                </strong>{" "}
                {st.arenaSpreadMid}{" "}
                <strong
                  className="font-mono-num"
                  style={{ color: "var(--green-text)" }}
                >
                  +{fmtMoney(spread, sym)}
                </strong>{" "}
                {st.arenaSpreadMonthly}{" "}
                <strong
                  className="font-mono-num"
                  style={{ color: "var(--label)" }}
                >
                  +{fmtMoney(spread * 100, sym)}
                </strong>
                )
              </div>
            )}
          </div>
        </div>

        {/* Right Ranked Profit Bar Race */}
        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
          <div className="space-y-2">
            {ranked.map((item, idx) => {
              const barPct = Math.max(
                6,
                Math.min(100, (Math.abs(item.netProfit) / maxAbsProfit) * 100)
              );
              const isWinner = idx === 0 && item.netProfit > 0;
              const isNeg = item.netProfit < 0;

              return (
                <Link
                  key={item.platform.id}
                  href={item.href}
                  className="group block rounded-[12px] px-3 py-2 transition-colors hover:bg-[var(--bg-2)]"
                  style={{
                    border: isWinner
                      ? "1px solid var(--accent)"
                      : "1px solid transparent",
                    background: isWinner ? "var(--green-tint)" : undefined,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-4 text-[0.71875rem] font-bold font-mono-num shrink-0"
                        style={{
                          color: isWinner
                            ? "var(--green-text)"
                            : "var(--label-3)",
                        }}
                      >
                        {idx + 1}
                      </span>
                      <PlatformBadge platform={item.platform} size="sm" />
                      <span
                        className="font-semibold truncate"
                        style={{ color: "var(--label)" }}
                      >
                        {item.platform.shortName}
                      </span>
                      {isWinner && (
                        <span
                          className="hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[0.6875rem] font-bold"
                          style={{
                            background: "var(--bg-cell)",
                            color: "var(--green-text)",
                          }}
                        >
                          {st.arenaBestBadge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 font-mono-num">
                      <span
                        className="hidden sm:inline text-[0.71875rem]"
                        style={{ color: "var(--label-2)" }}
                      >
                        {item.effectiveFeePct.toFixed(1)}% {st.arenaEffectiveFee}
                      </span>
                      {crossBorder && (
                        <span
                          className="text-[0.75rem] font-semibold"
                          style={{ color: "var(--label-2)" }}
                        >
                          ¥{item.netProfitCny.toFixed(1)}
                        </span>
                      )}
                      <span
                        className="w-[74px] text-right text-[0.9375rem] font-bold"
                        style={{
                          color: isNeg
                            ? "var(--red-text)"
                            : isWinner
                            ? "var(--green-text)"
                            : "var(--label)",
                        }}
                      >
                        {fmtMoney(item.netProfit, sym)}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 transition-opacity"
                        style={{ color: "var(--accent-text)" }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Proportional Animated Bar */}
                  <div
                    className="mt-1.5 h-1.5 w-full rounded-full overflow-hidden"
                    style={{ background: "var(--fill-2)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${barPct}%`,
                        background: isNeg
                          ? "var(--red)"
                          : isWinner
                          ? "var(--green)"
                          : "var(--accent)",
                      }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          <div
            className="mt-3 pt-2.5 apple-row-divider flex flex-wrap items-center justify-between gap-2 text-[0.75rem]"
            style={{ color: "var(--label-2)" }}
          >
            <span>{st.arenaOpenCalcHint}</span>
            {returnRate > 0 && (
              <span
                className="font-mono-num font-semibold"
                style={{ color: "var(--orange-text)" }}
              >
                {returnRate}% {st.arenaReturnAdjustedNote}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
