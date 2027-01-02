"use client";

import { useMemo, useState } from "react";
import {
  ArrowRightLeft,
  Bookmark,
  Check,
  PackageCheck,
  Ruler,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { PlatformConfig } from "@/data/platforms";
import {
  AmazonFbaTier,
  CalculationResult,
  ShippingMode,
} from "@/lib/fee-engine";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import { useI18n } from "@/components/LanguageProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

/* -------------------------------------------------------------------------- */
/* 1. Top Personal Store Bar inside Every Calculator                          */
/* -------------------------------------------------------------------------- */
export function CalculatorPersonalBar({
  platform,
  activeResult,
  itemCost,
  sellerShipping,
  buyerShipping,
  shippingMode,
  onApplyStoreDefaults,
  defaultsApplied,
}: {
  platform: PlatformConfig;
  activeResult: CalculationResult;
  itemCost: number;
  sellerShipping: number;
  buyerShipping: number;
  shippingMode: ShippingMode;
  onApplyStoreDefaults: () => void;
  defaultsApplied: boolean;
}) {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const {
    defaults,
    isPinned,
    togglePinPlatform,
    addVaultSku,
    setActiveDrawer,
  } = useSellerWorkspace();

  const [saveOpen, setSaveOpen] = useState(false);
  const [skuTitle, setSkuTitle] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  const pinned = isPinned(platform.id);
  const fx =
    platform.currency === "GBP" ? defaults.fxGbpToCny : defaults.fxUsdToCny;
  const floorDiff = activeResult.profitMarginPct - defaults.targetMarginFloorPct;

  const commitSave = () => {
    const title =
      skuTitle.trim() ||
      `${platform.shortName} ${platform.currencySymbol}${activeResult.salePrice.toFixed(
        2
      )}`;
    addVaultSku({
      title,
      platformId: platform.id,
      salePrice: activeResult.salePrice,
      itemCost,
      sellerShipping,
      buyerShipping,
      shippingMode,
      totalFees: activeResult.totalFees,
      netProfit: activeResult.netProfit,
      netProfitCny: activeResult.netProfit * fx,
      marginPct: activeResult.profitMarginPct,
      currencySymbol: platform.currencySymbol,
    });
    setSkuTitle("");
    setSaveOpen(false);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2400);
  };

  return (
    <div
      className="px-6 py-3 flex flex-wrap items-center justify-between gap-2.5"
      style={{
        background: "var(--bg-2)",
        borderBottom: "1px solid var(--separator)",
      }}
    >
      {/* Left: Pin Platform + Apply My Store Defaults + Margin Floor Indicator */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => togglePinPlatform(platform.id)}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold transition-colors cursor-pointer"
          style={{
            background: pinned ? "var(--btn-primary-bg)" : "var(--bg-cell)",
            color: pinned ? "var(--btn-primary-fg)" : "var(--label-2)",
            border: "1px solid var(--border)",
          }}
        >
          <Star className={`h-3 w-3 ${pinned ? "fill-current" : ""}`} />
          <span>{pinned ? st.calcPinned : st.calcPinPlatform}</span>
        </button>

        <button
          type="button"
          onClick={onApplyStoreDefaults}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold transition-colors cursor-pointer hover:opacity-90"
          style={{
            background: defaultsApplied ? "var(--green-tint)" : "var(--bg-cell)",
            color: defaultsApplied ? "var(--green-text)" : "var(--label)",
            border: "1px solid var(--border)",
          }}
        >
          <SlidersHorizontal className="h-3 w-3" />
          <span>
            {defaultsApplied ? st.calcDefaultsActive : st.calcApplyDefaults}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveDrawer("defaults")}
          className="hidden sm:inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.71875rem] font-semibold cursor-pointer"
          style={{
            background:
              floorDiff >= 0 ? "var(--green-tint)" : "var(--red-tint)",
            color: floorDiff >= 0 ? "var(--green-text)" : "var(--red-text)",
          }}
        >
          <span>
            {floorDiff >= 0 ? "+" : ""}
            {floorDiff.toFixed(1)}%{" "}
            {floorDiff >= 0 ? st.calcFloorAbove : st.calcFloorBelow} (
            {defaults.targetMarginFloorPct}%)
          </span>
        </button>
      </div>

      {/* Right: Save to My SKU Profit Vault */}
      <div className="flex items-center gap-2">
        {saveOpen ? (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={skuTitle}
              onChange={(e) => setSkuTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitSave();
                }
              }}
              placeholder={st.vaultSkuPlaceholder}
              className="apple-field !min-h-[32px] !w-44 sm:!w-52 !px-3 !text-[0.78125rem] !bg-[var(--bg-cell)]"
            />
            <button
              type="button"
              onClick={commitSave}
              className="apple-btn apple-btn--prominent !min-h-[32px] !px-3.5 !text-[0.75rem]"
            >
              OK
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (justSaved) {
                setActiveDrawer("vault");
              } else {
                setSaveOpen(true);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78125rem] font-semibold transition-transform active:scale-95 cursor-pointer"
            style={{
              background: justSaved
                ? "var(--green-tint)"
                : "var(--btn-primary-bg)",
              color: justSaved
                ? "var(--green-text)"
                : "var(--btn-primary-fg)",
            }}
          >
            {justSaved ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{st.vaultSavedToast}</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                <span>{st.vaultSaveSkuBtn}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Inline ¥ RMB ↔ $/£ & cm/g ↔ inch/lb + Auto 2027 FBA Tier Converter      */
/* -------------------------------------------------------------------------- */
export function InlineUnitAndCurrencyConverter({
  platform,
  onFillCost,
  onSelectFbaTier,
  onFillUkFbaFee,
}: {
  platform: PlatformConfig;
  onFillCost: (convertedCost: string) => void;
  onSelectFbaTier?: (tier: AmazonFbaTier) => void;
  onFillUkFbaFee?: (feeGbp: number) => void;
}) {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const { defaults } = useSellerWorkspace();

  const [open, setOpen] = useState(false);
  const [cnyInput, setCnyInput] = useState<string>("58");
  const [lenCm, setLenCm] = useState<string>("28");
  const [widCm, setWidCm] = useState<string>("20");
  const [heiCm, setHeiCm] = useState<string>("4");
  const [weightG, setWeightG] = useState<string>("360");

  const sym = platform.currencySymbol;
  const fx =
    platform.currency === "GBP" ? defaults.fxGbpToCny : defaults.fxUsdToCny;

  const convertedCost = useMemo(() => {
    const cny = Math.max(0, parseFloat(cnyInput) || 0);
    const packInMarket =
      platform.currency === "GBP"
        ? defaults.packagingCostUsd * 0.8
        : defaults.packagingCostUsd;
    return (cny / fx + packInMarket).toFixed(2);
  }, [cnyInput, defaults.packagingCostUsd, fx, platform.currency]);

  const parcel = useMemo(() => {
    const lIn = (Math.max(0, parseFloat(lenCm) || 0)) / 2.54;
    const wIn = (Math.max(0, parseFloat(widCm) || 0)) / 2.54;
    const hIn = (Math.max(0, parseFloat(heiCm) || 0)) / 2.54;
    const g = Math.max(0, parseFloat(weightG) || 0);
    const oz = g / 28.3495;
    const lb = g / 453.592;
    const dimLb = (lIn * wIn * hIn) / 139;
    const billableLb = Math.max(lb, dimLb);

    const dimsSorted = [lIn, wIn, hIn].sort((a, b) => b - a);
    const isSmallStd =
      dimsSorted[0] <= 15 &&
      dimsSorted[1] <= 12 &&
      dimsSorted[2] <= 0.75 &&
      oz <= 16;

    let fbaTier: AmazonFbaTier = "large-std-3lb";
    let fbaLabel = "Large Std 2–3 lb ($6.87)";
    let ukFbaFee = 3.85;

    if (isSmallStd) {
      fbaTier = "small-std";
      fbaLabel = "Small Standard ≤16 oz ($3.70)";
      ukFbaFee = 2.48;
    } else if (billableLb <= 1) {
      fbaTier = "large-std-1lb";
      fbaLabel = "Large Standard ≤1 lb ($4.77)";
      ukFbaFee = 3.05;
    } else if (billableLb <= 2) {
      fbaTier = "large-std-2lb";
      fbaLabel = "Large Standard 1–2 lb ($6.22)";
      ukFbaFee = 3.85;
    }

    return {
      lIn,
      wIn,
      hIn,
      oz,
      lb,
      dimLb,
      fbaTier,
      fbaLabel,
      ukFbaFee,
    };
  }, [heiCm, lenCm, weightG, widCm]);

  return (
    <div
      className="rounded-[18px] p-3.5 transition-colors"
      style={{
        background: "var(--bg-2)",
        border: "1px solid var(--border)",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-2 text-left text-[0.8125rem] font-semibold cursor-pointer"
        style={{ color: "var(--accent-text)" }}
      >
        <span className="inline-flex items-center gap-2">
          <ArrowRightLeft className="h-3.5 w-3.5 shrink-0" />
          <span>{st.convToggleBtn}</span>
        </span>
        <span className="text-[0.75rem]" style={{ color: "var(--label-3)" }}>
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="tp-panel-animate mt-3.5 pt-3.5 apple-row-divider grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: ¥ RMB -> $/£ Cost Quick Converter */}
          <div
            className="rounded-[14px] p-3.5 space-y-2.5"
            style={{ background: "var(--bg-cell)" }}
          >
            <div className="flex items-center justify-between text-[0.75rem] font-semibold">
              <span style={{ color: "var(--label)" }}>{st.convRmbLabel}</span>
              <span
                className="font-mono-num"
                style={{ color: "var(--label-3)" }}
              >
                1 {sym} = ¥{fx.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span
                  className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[0.875rem] font-semibold"
                  style={{ color: "var(--label-2)" }}
                >
                  ¥
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={cnyInput}
                  onChange={(e) => setCnyInput(e.target.value)}
                  className="apple-field !min-h-[38px] !pl-7 !text-[0.875rem] font-mono-num"
                />
              </div>

              <button
                type="button"
                onClick={() => onFillCost(convertedCost)}
                className="apple-btn apple-btn--prominent !min-h-[38px] !px-3.5 !text-[0.75rem] shrink-0"
              >
                {st.convApplyCost} {sym}
                {convertedCost}
              </button>
            </div>
          </div>

          {/* Right: cm / g -> inch / lb·oz + Auto FBA Tier Matcher */}
          <div
            className="rounded-[14px] p-3.5 space-y-2.5"
            style={{ background: "var(--bg-cell)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[0.75rem] font-semibold">
              <span
                className="inline-flex items-center gap-1"
                style={{ color: "var(--label)" }}
              >
                <Ruler className="h-3.5 w-3.5 shrink-0" />
                <span>{st.convDimLabel}</span>
              </span>
              <span
                className="font-mono-num"
                style={{ color: "var(--accent-text)" }}
              >
                {parcel.oz.toFixed(1)} oz ({parcel.lb.toFixed(2)} lb)
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <input
                type="number"
                min={0}
                value={lenCm}
                onChange={(e) => setLenCm(e.target.value)}
                aria-label="Length cm"
                placeholder="L"
                className="apple-field !min-h-[34px] !px-2 !text-[0.78125rem] text-center font-mono-num"
              />
              <input
                type="number"
                min={0}
                value={widCm}
                onChange={(e) => setWidCm(e.target.value)}
                aria-label="Width cm"
                placeholder="W"
                className="apple-field !min-h-[34px] !px-2 !text-[0.78125rem] text-center font-mono-num"
              />
              <input
                type="number"
                min={0}
                value={heiCm}
                onChange={(e) => setHeiCm(e.target.value)}
                aria-label="Height cm"
                placeholder="H"
                className="apple-field !min-h-[34px] !px-2 !text-[0.78125rem] text-center font-mono-num"
              />
              <input
                type="number"
                min={0}
                value={weightG}
                onChange={(e) => setWeightG(e.target.value)}
                aria-label="Weight grams"
                placeholder="g"
                className="apple-field !min-h-[34px] !px-2 !text-[0.78125rem] text-center font-mono-num"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[0.71875rem]">
              <span
                className="font-mono-num"
                style={{ color: "var(--label-2)" }}
              >
                {parcel.lIn.toFixed(1)}×{parcel.wIn.toFixed(1)}×
                {parcel.hIn.toFixed(1)} in · {parcel.fbaLabel}
              </span>

              {platform.id === "amazon-fba" && onSelectFbaTier && (
                <button
                  type="button"
                  onClick={() => onSelectFbaTier(parcel.fbaTier)}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold cursor-pointer"
                  style={{
                    background: "var(--green-tint)",
                    color: "var(--green-text)",
                  }}
                >
                  <PackageCheck className="h-3 w-3" />
                  {st.convApplyTier}
                </button>
              )}

              {platform.id === "amazon-uk" && onFillUkFbaFee && (
                <button
                  type="button"
                  onClick={() => onFillUkFbaFee(parcel.ukFbaFee)}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold cursor-pointer"
                  style={{
                    background: "var(--green-tint)",
                    color: "var(--green-text)",
                  }}
                >
                  <PackageCheck className="h-3 w-3" />
                  £{parcel.ukFbaFee.toFixed(2)} FBA
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
