"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  Link2,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { PlatformConfig } from "@/data/platforms";
import {
  AmazonFbaTier,
  calculateFees,
  EtsyOffsiteAdsMode,
  PlatformAddons,
  ShippingMode,
  ShopifyCardType,
  solveRequiredSalePrice,
} from "@/lib/fee-engine";
import { computeAdAndImpactMetrics } from "@/lib/bulk-csv";
import { evaluateProfitHealth } from "@/lib/profit-intelligence";
import { MoneyFlowSankey } from "@/components/MoneyFlowSankey";
import { ProfitHealthDoctor } from "@/components/ProfitHealthDoctor";
import { RealWorldStressPanel } from "@/components/RealWorldStressPanel";
import {
  CalculatorPersonalBar,
  InlineUnitAndCurrencyConverter,
} from "@/components/InlineSellerTools";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/components/LanguageProvider";

export interface FeeCalculatorInitialValues {
  salePrice?: number;
  buyerShipping?: number;
  sellerShippingCost?: number;
  itemCost?: number;
  salesTaxRate?: number;
  shippingMode?: ShippingMode;
  categoryId?: string;
  addons?: PlatformAddons;
}

interface SavedPreset {
  id: string;
  name: string;
  salePrice: string;
  buyerShipping: string;
  sellerShipping: string;
  itemCost: string;
  shippingMode: ShippingMode;
}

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

function AppleSwitchRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span
        className="text-[0.9375rem] font-medium"
        style={{ color: "var(--label)" }}
      >
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className="apple-switch"
      />
    </div>
  );
}

export function FeeCalculator({
  platform,
  initialValues,
  embedded = false,
}: {
  platform: PlatformConfig;
  initialValues?: FeeCalculatorInitialValues;
  embedded?: boolean;
}) {
  const { t } = useI18n();
  const { defaults } = useSellerWorkspace();
  const sym = platform.currencySymbol;
  const isUk = platform.country === "UK";
  const presetStorageKey = `tallypayout_presets_${platform.id}`;
  const [defaultsApplied, setDefaultsApplied] = useState(false);

  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const [reverseType, setReverseType] = useState<"profit" | "margin">("profit");
  const [targetValue, setTargetValue] = useState<string>("15");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedImpact, setCopiedImpact] = useState(false);
  const [showFormulaDetail, setShowFormulaDetail] = useState(false);
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>([]);
  const [savingPresetOpen, setSavingPresetOpen] = useState(false);
  const [presetNameInput, setPresetNameInput] = useState("");

  const defaultSale = initialValues?.salePrice ?? (isUk ? 29.99 : 39.99);
  const defaultBuyerShip = initialValues?.buyerShipping ?? (isUk ? 3.5 : 5.99);
  const defaultSellerShip =
    initialValues?.sellerShippingCost ?? (isUk ? 3.35 : 5.5);
  const defaultCost = initialValues?.itemCost ?? (isUk ? 9.0 : 12.0);
  const defaultTax = initialValues?.salesTaxRate ?? platform.defaultTaxRate;
  const defaultShipMode: ShippingMode =
    initialValues?.shippingMode ?? "buyer_pays";
  const defaultCategory =
    initialValues?.categoryId ?? platform.defaultCategoryId;

  const [salePriceStr, setSalePriceStr] = useState<string>(String(defaultSale));
  const [buyerShippingStr, setBuyerShippingStr] = useState<string>(
    String(defaultBuyerShip)
  );
  const [sellerShippingStr, setSellerShippingStr] = useState<string>(
    String(defaultSellerShip)
  );
  const [itemCostStr, setItemCostStr] = useState<string>(String(defaultCost));
  const [salesTaxStr, setSalesTaxStr] = useState<string>(String(defaultTax));
  const [shippingMode, setShippingMode] =
    useState<ShippingMode>(defaultShipMode);
  const [categoryId, setCategoryId] = useState<string>(defaultCategory);

  const [tiktokAffiliateStr, setTiktokAffiliateStr] = useState<string>(
    String(initialValues?.addons?.tiktokAffiliateRate ?? 0)
  );
  const [etsyOffsiteAds, setEtsyOffsiteAds] = useState<EtsyOffsiteAdsMode>(
    initialValues?.addons?.etsyOffsiteAds ?? "none"
  );
  const [etsyRenewalsStr, setEtsyRenewalsStr] = useState<string>(
    String(initialValues?.addons?.etsyListingRenewals ?? 1)
  );
  const [etsyUkFx, setEtsyUkFx] = useState<boolean>(
    initialValues?.addons?.etsyUkCurrencyConversion ?? false
  );
  const [depopBoosted, setDepopBoosted] = useState<boolean>(
    initialValues?.addons?.depopBoosted ?? false
  );
  const [ebayPromotedStr, setEbayPromotedStr] = useState<string>(
    String(initialValues?.addons?.ebayPromotedRate ?? 0)
  );
  const [poshShipDiscountStr, setPoshShipDiscountStr] = useState<string>(
    String(initialValues?.addons?.poshmarkShippingDiscount ?? 0)
  );
  const [mercariInstantPay, setMercariInstantPay] = useState<boolean>(
    initialValues?.addons?.mercariInstantPay ?? false
  );
  const [shopifyCardType, setShopifyCardType] = useState<ShopifyCardType>(
    initialValues?.addons?.shopifyCardType ?? "standard"
  );
  const [shopifyIntl, setShopifyIntl] = useState<boolean>(
    initialValues?.addons?.shopifyInternational ?? false
  );
  const [shopifyThirdParty, setShopifyThirdParty] = useState<boolean>(
    initialValues?.addons?.shopifyThirdPartyGateway ?? false
  );
  const [amazonFbaTier, setAmazonFbaTier] = useState<AmazonFbaTier>(
    initialValues?.addons?.amazonFbaTier ?? "large-std-1lb"
  );
  const [amazonPeak, setAmazonPeak] = useState<boolean>(
    initialValues?.addons?.amazonPeakSurcharge ?? false
  );
  const [amazonPpcStr, setAmazonPpcStr] = useState<string>(
    String(initialValues?.addons?.amazonPpcRate ?? 0)
  );
  const [stockxShip, setStockxShip] = useState<boolean>(
    initialValues?.addons?.stockxInboundShipping ?? true
  );
  const [vintedPromoStr, setVintedPromoStr] = useState<string>(
    String(initialValues?.addons?.vintedPromoSpend ?? 0)
  );
  const [walmartWfsFee, setWalmartWfsFee] = useState<number>(
    initialValues?.addons?.walmartWfsFee ?? 0
  );
  const [amazonUkFbaFee, setAmazonUkFbaFee] = useState<number>(
    initialValues?.addons?.amazonUkFbaFee ?? 3.05
  );
  const [goatCashout, setGoatCashout] = useState<boolean>(
    initialValues?.addons?.goatCashout ?? true
  );
  const [paypalIntl, setPaypalIntl] = useState<boolean>(
    initialValues?.addons?.paypalInternational ?? false
  );
  const [paypalFx, setPaypalFx] = useState<boolean>(
    initialValues?.addons?.paypalFxConversion ?? false
  );
  const [stripeIntl, setStripeIntl] = useState<boolean>(
    initialValues?.addons?.stripeInternational ?? false
  );
  const [stripeFx, setStripeFx] = useState<boolean>(
    initialValues?.addons?.stripeCurrencyConversion ?? false
  );

  const applyMyStoreDefaults = () => {
    const shipInMarket = isUk
      ? (defaults.defaultShipUsd * 0.78).toFixed(2)
      : defaults.defaultShipUsd.toFixed(2);
    const packAddon = isUk
      ? defaults.packagingCostUsd * 0.78
      : defaults.packagingCostUsd;
    setSellerShippingStr(shipInMarket);
    setItemCostStr((prev) =>
      (Math.max(0, parseFloat(prev) || defaultCost) + packAddon).toFixed(2)
    );
    setDefaultsApplied(true);
  };

  // Hydrate shared URL query parameters & local saved presets on mount
  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      if (sp.has("p")) setSalePriceStr(sp.get("p") ?? String(defaultSale));
      if (sp.has("c")) setItemCostStr(sp.get("c") ?? String(defaultCost));
      if (sp.has("bs"))
        setBuyerShippingStr(sp.get("bs") ?? String(defaultBuyerShip));
      if (sp.has("ss"))
        setSellerShippingStr(sp.get("ss") ?? String(defaultSellerShip));
      if (sp.has("tx")) setSalesTaxStr(sp.get("tx") ?? String(defaultTax));
      const sm = sp.get("sm");
      if (sm === "buyer_pays" || sm === "free_shipping") setShippingMode(sm);
      const cat = sp.get("cat");
      if (cat && platform.categories.some((x) => x.id === cat)) {
        setCategoryId(cat);
      }
      const m = sp.get("m");
      if (m === "reverse" || m === "forward") setMode(m);
      if (sp.has("tv")) setTargetValue(sp.get("tv") ?? "15");
      if (sp.has("aff")) setTiktokAffiliateStr(sp.get("aff") ?? "0");
      if (sp.has("pr")) setEbayPromotedStr(sp.get("pr") ?? "0");
    } catch {
      // Ignore query parsing errors
    }

    if (!embedded) {
      const sp = new URLSearchParams(window.location.search);
      if (!sp.has("ss") && defaults.autoApplyDefaults && defaults.customized) {
        const shipInMarket = isUk
          ? (defaults.defaultShipUsd * 0.78).toFixed(2)
          : defaults.defaultShipUsd.toFixed(2);
        setSellerShippingStr(shipInMarket);
        setDefaultsApplied(true);
      }
      try {
        const raw = window.localStorage.getItem(presetStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setSavedPresets(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform.id]);

  const addons: PlatformAddons = useMemo(
    () => ({
      tiktokAffiliateRate: parseNum(tiktokAffiliateStr),
      etsyOffsiteAds,
      etsyListingRenewals: Math.max(0, Math.floor(parseNum(etsyRenewalsStr))),
      etsyUkCurrencyConversion: etsyUkFx,
      depopBoosted,
      ebayPromotedRate: parseNum(ebayPromotedStr),
      poshmarkShippingDiscount: parseNum(poshShipDiscountStr),
      mercariInstantPay,
      shopifyCardType,
      shopifyInternational: shopifyIntl,
      shopifyThirdPartyGateway: shopifyThirdParty,
      amazonFbaTier,
      amazonPeakSurcharge: amazonPeak,
      amazonPpcRate: parseNum(amazonPpcStr),
      stockxInboundShipping: stockxShip,
      vintedPromoSpend: parseNum(vintedPromoStr),
      walmartWfsFee,
      amazonUkFbaFee,
      goatCashout,
      paypalInternational: paypalIntl,
      paypalFxConversion: paypalFx,
      stripeInternational: stripeIntl,
      stripeCurrencyConversion: stripeFx,
    }),
    [
      tiktokAffiliateStr,
      etsyOffsiteAds,
      etsyRenewalsStr,
      etsyUkFx,
      depopBoosted,
      ebayPromotedStr,
      poshShipDiscountStr,
      mercariInstantPay,
      shopifyCardType,
      shopifyIntl,
      shopifyThirdParty,
      amazonFbaTier,
      amazonPeak,
      amazonPpcStr,
      stockxShip,
      vintedPromoStr,
      walmartWfsFee,
      amazonUkFbaFee,
      goatCashout,
      paypalIntl,
      paypalFx,
      stripeIntl,
      stripeFx,
    ]
  );

  const baseInput = useMemo(
    () => ({
      buyerShipping: parseNum(buyerShippingStr),
      sellerShippingCost: parseNum(sellerShippingStr),
      itemCost: parseNum(itemCostStr),
      salesTaxRate: parseNum(salesTaxStr),
      shippingMode,
      categoryId,
      addons,
    }),
    [
      buyerShippingStr,
      sellerShippingStr,
      itemCostStr,
      salesTaxStr,
      shippingMode,
      categoryId,
      addons,
    ]
  );

  const forwardResult = useMemo(
    () =>
      calculateFees(platform.id, {
        ...baseInput,
        salePrice: parseNum(salePriceStr),
      }),
    [platform.id, baseInput, salePriceStr]
  );

  const breakEvenResult = useMemo(
    () => solveRequiredSalePrice(platform.id, baseInput, "profit", 0),
    [platform.id, baseInput]
  );

  const reverseResult = useMemo(
    () =>
      solveRequiredSalePrice(
        platform.id,
        baseInput,
        reverseType,
        parseNum(targetValue)
      ),
    [platform.id, baseInput, reverseType, targetValue]
  );

  const activeResult =
    mode === "forward"
      ? forwardResult
      : reverseResult.calculation ?? forwardResult;

  const adImpact = useMemo(
    () =>
      computeAdAndImpactMetrics(
        platform.id,
        activeResult.grossRevenueToSeller,
        activeResult.netProfit
      ),
    [platform.id, activeResult.grossRevenueToSeller, activeResult.netProfit]
  );

  const healthReport = useMemo(
    () =>
      evaluateProfitHealth(
        platform.id,
        {
          ...baseInput,
          salePrice: activeResult.salePrice,
        },
        activeResult
      ),
    [platform.id, baseInput, activeResult]
  );

  const handleReset = () => {
    setSalePriceStr(String(defaultSale));
    setBuyerShippingStr(String(defaultBuyerShip));
    setSellerShippingStr(String(defaultSellerShip));
    setItemCostStr(String(defaultCost));
    setSalesTaxStr(String(defaultTax));
    setShippingMode(defaultShipMode);
    setCategoryId(defaultCategory);
    setTiktokAffiliateStr(
      String(initialValues?.addons?.tiktokAffiliateRate ?? 0)
    );
    setEtsyOffsiteAds(initialValues?.addons?.etsyOffsiteAds ?? "none");
    setEtsyRenewalsStr(String(initialValues?.addons?.etsyListingRenewals ?? 1));
    setEtsyUkFx(initialValues?.addons?.etsyUkCurrencyConversion ?? false);
    setDepopBoosted(initialValues?.addons?.depopBoosted ?? false);
    setEbayPromotedStr(String(initialValues?.addons?.ebayPromotedRate ?? 0));
    setPoshShipDiscountStr(
      String(initialValues?.addons?.poshmarkShippingDiscount ?? 0)
    );
    setMercariInstantPay(initialValues?.addons?.mercariInstantPay ?? false);
    setShopifyCardType(initialValues?.addons?.shopifyCardType ?? "standard");
    setShopifyIntl(initialValues?.addons?.shopifyInternational ?? false);
    setShopifyThirdParty(
      initialValues?.addons?.shopifyThirdPartyGateway ?? false
    );
    setAmazonFbaTier(initialValues?.addons?.amazonFbaTier ?? "large-std-1lb");
    setAmazonPeak(initialValues?.addons?.amazonPeakSurcharge ?? false);
    setAmazonPpcStr(String(initialValues?.addons?.amazonPpcRate ?? 0));
    setStockxShip(initialValues?.addons?.stockxInboundShipping ?? true);
    setVintedPromoStr(String(initialValues?.addons?.vintedPromoSpend ?? 0));
  };

  const handleCopySummary = async () => {
    const lines = [
      `${platform.name} Profit Estimate (${SITE_CONFIG.domain})`,
      `Sale Price: ${fmtMoney(activeResult.salePrice, sym)} | Buyer Shipping: ${fmtMoney(activeResult.effectiveBuyerShipping, sym)}`,
      `Item Cost: ${fmtMoney(parseNum(itemCostStr), sym)} | Seller Shipping: ${fmtMoney(parseNum(sellerShippingStr), sym)}`,
      `Total Platform Fees: -${fmtMoney(activeResult.totalFees, sym)} (${activeResult.effectiveFeeRatePct.toFixed(2)}%)`,
      ...activeResult.feeItems.map(
        (f) => `  - ${f.label}: -${fmtMoney(f.amount, sym)}`
      ),
      `Net Profit: ${fmtMoney(activeResult.netProfit, sym)} (Margin: ${activeResult.profitMarginPct.toFixed(1)}%${adImpact.breakEvenRoas ? `, Break-Even ROAS: ${adImpact.breakEvenRoas.toFixed(2)}x` : ""})`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleShareLink = async () => {
    const sp = new URLSearchParams();
    sp.set("p", salePriceStr);
    sp.set("c", itemCostStr);
    sp.set("bs", buyerShippingStr);
    sp.set("ss", sellerShippingStr);
    sp.set("tx", salesTaxStr);
    sp.set("sm", shippingMode);
    sp.set("cat", categoryId);
    if (mode === "reverse") {
      sp.set("m", "reverse");
      sp.set("tv", targetValue);
    }
    if (parseNum(tiktokAffiliateStr) > 0) sp.set("aff", tiktokAffiliateStr);
    if (parseNum(ebayPromotedStr) > 0) sp.set("pr", ebayPromotedStr);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${sp.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyImpactStat = async () => {
    const verb = adImpact.perOrderDelta > 0 ? "costs an extra" : "saves";
    const statText = `On ${platform.name}, 2027 fees (${adImpact.currentRate.toFixed(2)}%) vs ${adImpact.historicalFirstLabel} (${adImpact.historicalFirstRate.toFixed(2)}%) ${verb} ${fmtMoney(Math.abs(adImpact.perOrderDelta), sym)}/order — or ${fmtMoney(Math.abs(adImpact.annualDeltaAt100Mo), sym)}/year at 100 sales/mo. Calculated on ${SITE_CONFIG.url}/calculators/${platform.slug}/`;
    try {
      await navigator.clipboard.writeText(statText);
      setCopiedImpact(true);
      setTimeout(() => setCopiedImpact(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSavePreset = () => {
    const trimmed = presetNameInput.trim() || `Preset #${savedPresets.length + 1}`;
    const next: SavedPreset[] = [
      {
        id: `pr-${Date.now()}`,
        name: trimmed,
        salePrice: salePriceStr,
        buyerShipping: buyerShippingStr,
        sellerShipping: sellerShippingStr,
        itemCost: itemCostStr,
        shippingMode,
      },
      ...savedPresets,
    ].slice(0, 8);
    setSavedPresets(next);
    setPresetNameInput("");
    setSavingPresetOpen(false);
    try {
      window.localStorage.setItem(presetStorageKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDeletePreset = (id: string) => {
    const next = savedPresets.filter((p) => p.id !== id);
    setSavedPresets(next);
    try {
      window.localStorage.setItem(presetStorageKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const barDenominator = Math.max(activeResult.grossRevenueToSeller, 0.01);
  const cogsPct = Math.min(
    100,
    (parseNum(itemCostStr) / barDenominator) * 100
  );
  const shipPct = Math.min(
    100 - cogsPct,
    (parseNum(sellerShippingStr) / barDenominator) * 100
  );
  const feePct = Math.min(
    100 - cogsPct - shipPct,
    (activeResult.totalFees / barDenominator) * 100
  );
  const profitPct = Math.max(0, 100 - cogsPct - shipPct - feePct);

  const isTiktok =
    platform.id === "tiktok-shop" || platform.id === "tiktok-shop-uk";
  const isEtsy = platform.id === "etsy" || platform.id === "etsy-uk";
  const isDepop = platform.id === "depop" || platform.id === "depop-uk";
  const isEbay = platform.id === "ebay" || platform.id === "ebay-uk";
  const hasSignificantHistoryDelta = Math.abs(adImpact.perOrderDelta) >= 0.05;

  return (
    <div className="space-y-6">
    <div className="apple-card overflow-hidden">
      {!embedded && (
        <CalculatorPersonalBar
          platform={platform}
          activeResult={activeResult}
          itemCost={parseNum(itemCostStr)}
          sellerShipping={parseNum(sellerShippingStr)}
          buyerShipping={parseNum(buyerShippingStr)}
          shippingMode={shippingMode}
          onApplyStoreDefaults={applyMyStoreDefaults}
          defaultsApplied={defaultsApplied}
        />
      )}
      {/* Clean Mode Toolbar */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4"
        style={{ borderBottom: "1px solid var(--separator)" }}
      >
        <div
          role="tablist"
          aria-label="Calculator mode"
          className="apple-segmented self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "forward"}
            onClick={() => setMode("forward")}
          >
            {t.tabForward}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "reverse"}
            onClick={() => setMode("reverse")}
          >
            {t.tabReverse}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {!embedded && (
            <button
              type="button"
              onClick={handleShareLink}
              className="apple-btn apple-btn--tinted !min-h-[36px] !px-3.5 !text-[0.8125rem]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.linkCopied}
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.shareLink}
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopySummary}
            className="apple-btn apple-btn--tinted !min-h-[36px] !px-3.5 !text-[0.8125rem]"
          >
            {copiedSummary ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {t.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {t.copySummary}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={t.reset}
            title={t.reset}
            className="apple-btn apple-btn--plain !min-h-[36px] !px-2.5 !text-[0.8125rem]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Spacious Input Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          {mode === "forward" ? (
            <div>
              <label
                htmlFor="sale-price"
                className="block text-[0.9375rem] font-semibold mb-2"
                style={{ color: "var(--label)" }}
              >
                {t.itemSalePrice} ({sym})
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[1.125rem] font-medium"
                  style={{ color: "var(--label-2)" }}
                >
                  {sym}
                </span>
                <input
                  id="sale-price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={salePriceStr}
                  onChange={(e) => setSalePriceStr(e.target.value)}
                  className="apple-field !pl-9 !text-[1.25rem] !font-bold !min-h-[52px] tabular-nums"
                />
              </div>
            </div>
          ) : (
            <div
              className="rounded-[16px] p-5 space-y-3"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[0.9375rem] font-semibold"
                  style={{ color: "var(--label)" }}
                >
                  {t.reverseTargetTitle}
                </span>
                <div className="apple-segmented">
                  <button
                    type="button"
                    aria-pressed={reverseType === "profit"}
                    onClick={() => {
                      setReverseType("profit");
                      setTargetValue("15");
                    }}
                  >
                    {t.targetProfitBtn} ({sym})
                  </button>
                  <button
                    type="button"
                    aria-pressed={reverseType === "margin"}
                    onClick={() => {
                      setReverseType("margin");
                      setTargetValue("30");
                    }}
                  >
                    {t.targetMarginBtn}
                  </button>
                </div>
              </div>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-semibold"
                  style={{ color: "var(--accent-text)" }}
                >
                  {reverseType === "profit" ? sym : "%"}
                </span>
                <input
                  aria-label={
                    reverseType === "profit"
                      ? t.targetProfitBtn
                      : t.targetMarginBtn
                  }
                  type="number"
                  min="0"
                  step={reverseType === "profit" ? "0.5" : "1"}
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                  className="apple-field !bg-[var(--bg-cell)] !pl-9 !text-[1.25rem] !font-bold tabular-nums"
                />
              </div>
            </div>
          )}

          {/* Shipping Segmented Control */}
          <div>
            <span
              className="block text-[0.875rem] font-medium mb-2"
              style={{ color: "var(--label-2)" }}
            >
              {t.shippingSetup}
            </span>
            <div className="apple-segmented w-full grid grid-cols-2">
              <button
                type="button"
                aria-pressed={shippingMode === "buyer_pays"}
                onClick={() => setShippingMode("buyer_pays")}
                className="w-full"
              >
                {t.buyerPaysShipping}
              </button>
              <button
                type="button"
                aria-pressed={shippingMode === "free_shipping"}
                onClick={() => setShippingMode("free_shipping")}
                className="w-full"
              >
                {t.freeShippingSellerPays}
              </button>
            </div>
          </div>

          {/* 4 Core Numeric Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="item-cost"
                className="block text-[0.875rem] font-medium mb-1.5"
                style={{ color: "var(--label-2)" }}
              >
                {t.itemCogsCost} ({sym})
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[0.9375rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {sym}
                </span>
                <input
                  id="item-cost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={itemCostStr}
                  onChange={(e) => setItemCostStr(e.target.value)}
                  className="apple-field !pl-8 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="seller-shipping"
                className="block text-[0.875rem] font-medium mb-1.5"
                style={{ color: "var(--label-2)" }}
              >
                {t.sellerShippingCost} ({sym})
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[0.9375rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {sym}
                </span>
                <input
                  id="seller-shipping"
                  type="number"
                  min="0"
                  step="0.01"
                  value={sellerShippingStr}
                  onChange={(e) => setSellerShippingStr(e.target.value)}
                  className="apple-field !pl-8 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="buyer-shipping"
                className="block text-[0.875rem] font-medium mb-1.5"
                style={{ color: "var(--label-2)" }}
              >
                {t.buyerShippingCharge} ({sym})
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[0.9375rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {sym}
                </span>
                <input
                  id="buyer-shipping"
                  type="number"
                  min="0"
                  step="0.01"
                  disabled={shippingMode === "free_shipping"}
                  value={shippingMode === "free_shipping" ? "0" : buyerShippingStr}
                  onChange={(e) => setBuyerShippingStr(e.target.value)}
                  className="apple-field !pl-8 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="sales-tax"
                className="block text-[0.875rem] font-medium mb-1.5"
                style={{ color: "var(--label-2)" }}
                title={
                  platform.chargesFeeOnSalesTax
                    ? `${platform.shortName} calculates fees on tax-inclusive total.`
                    : `${platform.shortName} excludes sales tax from seller fees.`
                }
              >
                {isUk ? t.addedCheckoutTax : t.estSalesTax}
              </label>
              <div className="relative">
                <input
                  id="sales-tax"
                  type="number"
                  min="0"
                  max="25"
                  step="0.25"
                  value={salesTaxStr}
                  onChange={(e) => setSalesTaxStr(e.target.value)}
                  className="apple-field !pr-8 tabular-nums"
                />
                <span
                  className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-[0.9375rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  %
                </span>
              </div>
            </div>
          </div>

          {!embedded && (
            <InlineUnitAndCurrencyConverter
              platform={platform}
              onFillCost={(c) => setItemCostStr(c)}
              onSelectFbaTier={(tier) => setAmazonFbaTier(tier)}
              onFillUkFbaFee={(fee) => setAmazonUkFbaFee(fee)}
            />
          )}

          {/* Category / Tier Picker */}
          {platform.categories.length > 1 && (
            <div>
              <label
                htmlFor="platform-category"
                className="block text-[0.875rem] font-medium mb-1.5"
                style={{ color: "var(--label-2)" }}
              >
                {t.categoryTier}
              </label>
              <select
                id="platform-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="apple-field cursor-pointer"
              >
                {platform.categories.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.id}
                    style={{
                      background: "var(--bg-cell)",
                      color: "var(--label)",
                    }}
                  >
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Platform-Specific Optional Setting */}
          {![
            "whatnot",
            "temu-us",
            "grailed",
            "reverb",
            "tcgplayer",
            "faire",
            "gumroad",
          ].includes(platform.id) && (
            <div
              className="rounded-[14px] p-4 space-y-3"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              {isTiktok && (
                <div>
                  <div className="flex items-center justify-between text-[0.9375rem]">
                    <label htmlFor="tiktok-aff" className="font-medium">
                      {t.addonTiktokAffiliate}
                    </label>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {parseNum(tiktokAffiliateStr)}%
                    </span>
                  </div>
                  <input
                    id="tiktok-aff"
                    type="range"
                    min="0"
                    max="30"
                    step="1"
                    value={parseNum(tiktokAffiliateStr)}
                    onChange={(e) => setTiktokAffiliateStr(e.target.value)}
                    className="mt-2.5 w-full"
                    style={{ accentColor: "var(--accent)" }}
                  />
                </div>
              )}

              {isEtsy && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="etsy-offsite"
                        className="block text-[0.875rem] font-medium mb-1.5"
                        style={{ color: "var(--label-2)" }}
                      >
                        {t.addonEtsyOffsite}
                      </label>
                      <select
                        id="etsy-offsite"
                        value={etsyOffsiteAds}
                        onChange={(e) =>
                          setEtsyOffsiteAds(e.target.value as EtsyOffsiteAdsMode)
                        }
                        className="apple-field !bg-[var(--bg-cell)]"
                      >
                        <option value="none">{t.addonEtsyOffsiteNone}</option>
                        <option value="under10k">
                          {t.addonEtsyOffsiteUnder10k}
                        </option>
                        <option value="over10k">
                          {t.addonEtsyOffsiteOver10k}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="etsy-renewals"
                        className="block text-[0.875rem] font-medium mb-1.5"
                        style={{ color: "var(--label-2)" }}
                      >
                        {t.addonEtsyRenewals} ({isUk ? "£0.16" : "$0.20"})
                      </label>
                      <input
                        id="etsy-renewals"
                        type="number"
                        min="0"
                        max="50"
                        step="1"
                        value={etsyRenewalsStr}
                        onChange={(e) => setEtsyRenewalsStr(e.target.value)}
                        className="apple-field !bg-[var(--bg-cell)] tabular-nums"
                      />
                    </div>
                  </div>
                  {platform.id === "etsy-uk" && (
                    <AppleSwitchRow
                      label={t.addonEtsyUkFx}
                      checked={etsyUkFx}
                      onChange={setEtsyUkFx}
                    />
                  )}
                </div>
              )}

              {isDepop && (
                <AppleSwitchRow
                  label={t.addonDepopBoosted}
                  checked={depopBoosted}
                  onChange={setDepopBoosted}
                />
              )}

              {isEbay && (
                <div>
                  <div className="flex items-center justify-between text-[0.9375rem]">
                    <label htmlFor="ebay-promoted" className="font-medium">
                      {t.addonEbayPromoted}
                    </label>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {parseNum(ebayPromotedStr)}%
                    </span>
                  </div>
                  <input
                    id="ebay-promoted"
                    type="range"
                    min="0"
                    max="20"
                    step="0.5"
                    value={parseNum(ebayPromotedStr)}
                    onChange={(e) => setEbayPromotedStr(e.target.value)}
                    className="mt-2.5 w-full"
                    style={{ accentColor: "var(--accent)" }}
                  />
                </div>
              )}

              {platform.id === "poshmark" && (
                <div className="space-y-2">
                  <span
                    className="block text-[0.875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    {t.addonPoshShipDiscount}
                  </span>
                  <div className="apple-segmented flex-wrap">
                    {[0, 2, 3, 7.97].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        aria-pressed={parseNum(poshShipDiscountStr) === amt}
                        onClick={() => setPoshShipDiscountStr(String(amt))}
                      >
                        {amt === 0
                          ? "$0"
                          : amt === 7.97
                          ? t.addonPoshFreeShip
                          : `-$${amt}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {platform.id === "mercari" && (
                <AppleSwitchRow
                  label={t.addonMercariInstantPay}
                  checked={mercariInstantPay}
                  onChange={setMercariInstantPay}
                />
              )}

              {platform.id === "shopify" && (
                <div className="space-y-2">
                  <div className="apple-segmented w-full grid grid-cols-2 mb-1">
                    <button
                      type="button"
                      aria-pressed={shopifyCardType === "standard"}
                      onClick={() => setShopifyCardType("standard")}
                    >
                      {t.addonShopifyStandard}
                    </button>
                    <button
                      type="button"
                      aria-pressed={shopifyCardType === "premium"}
                      onClick={() => setShopifyCardType("premium")}
                    >
                      {t.addonShopifyPremium}
                    </button>
                  </div>
                  <AppleSwitchRow
                    label={t.addonShopifyIntl}
                    checked={shopifyIntl}
                    onChange={setShopifyIntl}
                  />
                  <AppleSwitchRow
                    label={t.addonShopifyThirdParty}
                    checked={shopifyThirdParty}
                    onChange={setShopifyThirdParty}
                  />
                </div>
              )}

              {platform.id === "amazon-fba" && (
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="amazon-fba-tier"
                      className="block text-[0.875rem] font-medium mb-1.5"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.addonAmazonFbaTier}
                    </label>
                    <select
                      id="amazon-fba-tier"
                      value={amazonFbaTier}
                      onChange={(e) =>
                        setAmazonFbaTier(e.target.value as AmazonFbaTier)
                      }
                      className="apple-field !bg-[var(--bg-cell)] cursor-pointer"
                    >
                      <option value="small-std">
                        Small Standard ≤ 1 lb ($3.70 · 2027)
                      </option>
                      <option value="large-std-1lb">
                        Large Standard ≤ 1 lb ($4.77 · 2027)
                      </option>
                      <option value="large-std-2lb">
                        Large Standard 1–2 lb ($6.22 · 2027)
                      </option>
                      <option value="large-std-3lb">
                        Large Standard 2–3 lb ($6.87 · 2027)
                      </option>
                      <option value="fbm">FBM Self-Fulfilled ($0 FBA)</option>
                    </select>
                  </div>
                  <AppleSwitchRow
                    label={t.addonAmazonPeak}
                    checked={amazonPeak}
                    onChange={setAmazonPeak}
                  />
                  <div>
                    <div className="flex items-center justify-between text-[0.9375rem]">
                      <label htmlFor="amazon-ppc" className="font-medium">
                        {t.addonAmazonPpc}
                      </label>
                      <span
                        className="font-bold tabular-nums"
                        style={{ color: "var(--accent-text)" }}
                      >
                        {parseNum(amazonPpcStr)}%
                      </span>
                    </div>
                    <input
                      id="amazon-ppc"
                      type="range"
                      min="0"
                      max="30"
                      step="1"
                      value={parseNum(amazonPpcStr)}
                      onChange={(e) => setAmazonPpcStr(e.target.value)}
                      className="mt-2 w-full"
                      style={{ accentColor: "var(--accent)" }}
                    />
                  </div>
                </div>
              )}

              {platform.id === "stockx" && (
                <AppleSwitchRow
                  label={t.addonStockxShip}
                  checked={stockxShip}
                  onChange={setStockxShip}
                />
              )}

              {platform.id === "vinted-uk" && (
                <div className="space-y-2">
                  <span
                    className="block text-[0.875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    {t.addonVintedPromo}
                  </span>
                  <div className="apple-segmented flex-wrap">
                    {[
                      { val: 0, label: t.addonVintedNone },
                      { val: 1.15, label: "3d Bump (£1.15)" },
                      { val: 2.3, label: "7d Bump (£2.30)" },
                      { val: 6.95, label: "Spotlight (£6.95)" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        aria-pressed={parseNum(vintedPromoStr) === opt.val}
                        onClick={() => setVintedPromoStr(String(opt.val))}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {platform.id === "walmart" && (
                <div className="space-y-2">
                  <span
                    className="block text-[0.875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    Walmart Fulfillment Services (WFS · 2027)
                  </span>
                  <div className="apple-segmented flex-wrap">
                    {[
                      { val: 0, label: "Seller-Fulfilled ($0)" },
                      { val: 3.45, label: "WFS ≤1 lb ($3.45)" },
                      { val: 4.95, label: "WFS ≤2 lb ($4.95)" },
                      { val: 5.45, label: "WFS ≤3 lb ($5.45)" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        aria-pressed={walmartWfsFee === opt.val}
                        onClick={() => setWalmartWfsFee(opt.val)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {platform.id === "amazon-uk" && (
                <div className="space-y-2">
                  <span
                    className="block text-[0.875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    Amazon UK FBA Parcel Tier (2027)
                  </span>
                  <div className="apple-segmented flex-wrap">
                    {[
                      { val: 2.48, label: "Small (£2.48)" },
                      { val: 3.05, label: "Std ≤1kg (£3.05)" },
                      { val: 3.85, label: "Std ≤2kg (£3.85)" },
                      { val: 0, label: "FBM (£0)" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        aria-pressed={amazonUkFbaFee === opt.val}
                        onClick={() => setAmazonUkFbaFee(opt.val)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {platform.id === "goat" && (
                <AppleSwitchRow
                  label="Include 2.9% Cash-Out Bank Withdrawal Fee"
                  checked={goatCashout}
                  onChange={setGoatCashout}
                />
              )}

              {platform.id === "paypal" && (
                <div className="space-y-2">
                  <AppleSwitchRow
                    label="International Cross-Border Buyer (+1.5%)"
                    checked={paypalIntl}
                    onChange={setPaypalIntl}
                  />
                  <AppleSwitchRow
                    label="PayPal Currency Conversion Spread (+3.0%)"
                    checked={paypalFx}
                    onChange={setPaypalFx}
                  />
                </div>
              )}

              {platform.id === "stripe" && (
                <div className="space-y-2">
                  <AppleSwitchRow
                    label="International Non-US Card (+1.5%)"
                    checked={stripeIntl}
                    onChange={setStripeIntl}
                  />
                  <AppleSwitchRow
                    label="Settlement Currency Conversion (+1.0%)"
                    checked={stripeFx}
                    onChange={setStripeFx}
                  />
                </div>
              )}
            </div>
          )}

          {/* Local Saved Product Presets (Workflow Stickiness, Zero Clutter!) */}
          {!embedded && (
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {!savingPresetOpen ? (
                <button
                  type="button"
                  onClick={() => setSavingPresetOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-medium transition-colors hover:bg-[var(--fill-2)] cursor-pointer"
                  style={{
                    border: "1px solid var(--border-strong)",
                    color: "var(--label-2)",
                  }}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.savePreset}
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    placeholder={t.savePresetPlaceholder}
                    value={presetNameInput}
                    onChange={(e) => setPresetNameInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSavePreset();
                    }}
                    className="apple-field !min-h-[34px] !w-36 !px-3 !text-[0.8125rem] !rounded-full"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleSavePreset}
                    className="apple-btn apple-btn--prominent !min-h-[34px] !px-3.5 !text-[0.8125rem]"
                  >
                    {t.saveBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSavingPresetOpen(false)}
                    aria-label={t.cancelLabel}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--fill-2)] cursor-pointer"
                    style={{ color: "var(--label-2)" }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {savedPresets.map((preset) => (
                <span
                  key={preset.id}
                  className="inline-flex items-center gap-1 rounded-full pl-3 pr-1.5 py-1 text-[0.8125rem] font-medium"
                  style={{
                    background: "var(--bg-2)",
                    border: "1px solid var(--border)",
                    color: "var(--label)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSalePriceStr(preset.salePrice);
                      setBuyerShippingStr(preset.buyerShipping);
                      setSellerShippingStr(preset.sellerShipping);
                      setItemCostStr(preset.itemCost);
                      setShippingMode(preset.shippingMode);
                    }}
                    className="cursor-pointer hover:underline"
                  >
                    {preset.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePreset(preset.id)}
                    aria-label={`Remove ${preset.name}`}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer"
                    style={{ color: "var(--label-3)" }}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right: Clean, Spacious Financial Summary */}
        <div
          className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between lg:border-l border-t lg:border-t-0"
          style={{
            background: "var(--bg-2)",
            borderColor: "var(--separator)",
          }}
        >
          <div className="space-y-5">
            {/* Unified Hero Result Card */}
            <div
              className="rounded-[18px] p-5 space-y-4"
              style={{
                background: "var(--bg-cell)",
                border: "1px solid var(--border)",
              }}
            >
              {mode === "reverse" ? (
                <div>
                  <span
                    className="text-[0.8125rem] font-semibold"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {t.recommendedPrice}
                  </span>
                  {reverseResult.feasible ? (
                    <>
                      <div
                        className="mt-1 text-[2.625rem] font-bold tracking-[-0.02em] leading-none tabular-nums"
                        style={{ color: "var(--label)" }}
                      >
                        {fmtMoney(reverseResult.requiredSalePrice, sym)}
                      </div>
                      <p
                        className="mt-2 text-[0.875rem]"
                        style={{ color: "var(--label-2)" }}
                      >
                        {t.estNetProfit}:{" "}
                        <strong style={{ color: "var(--green-text)" }}>
                          {fmtMoney(activeResult.netProfit, sym)}
                        </strong>{" "}
                        ({activeResult.profitMarginPct.toFixed(1)}%)
                      </p>
                    </>
                  ) : (
                    <p
                      className="mt-2 text-[0.875rem] font-medium"
                      style={{ color: "var(--red-text)" }}
                    >
                      {reverseResult.reason}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <span
                    className="text-[0.8125rem] font-semibold"
                    style={{ color: "var(--label-2)" }}
                  >
                    {t.estNetProfit}
                  </span>
                  <div
                    className="mt-1 text-[2.625rem] font-bold tracking-[-0.02em] leading-none tabular-nums"
                    style={{
                      color:
                        activeResult.netProfit >= 0
                          ? "var(--green-text)"
                          : "var(--red-text)",
                    }}
                  >
                    {fmtMoney(activeResult.netProfit, sym)}
                  </div>
                  <div
                    className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.875rem] font-medium tabular-nums"
                    style={{ color: "var(--label-2)" }}
                  >
                    <span>
                      {t.marginLabel}{" "}
                      <strong style={{ color: "var(--label)" }}>
                        {activeResult.profitMarginPct.toFixed(1)}%
                      </strong>
                    </span>
                    {activeResult.roiPct !== null && (
                      <span>
                        {t.roiLabel}{" "}
                        <strong style={{ color: "var(--label)" }}>
                          {activeResult.roiPct.toFixed(0)}%
                        </strong>
                      </span>
                    )}
                    {breakEvenResult.feasible && (
                      <span>
                        {t.breakEvenLabel}{" "}
                        <strong style={{ color: "var(--label)" }}>
                          {fmtMoney(breakEvenResult.requiredSalePrice, sym)}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Slim Visual Ratio Bar */}
              <div
                className="h-2 w-full rounded-full overflow-hidden flex"
                style={{ background: "var(--fill-2)" }}
              >
                <div style={{ width: `${cogsPct}%`, background: "#007aff" }} />
                <div style={{ width: `${shipPct}%`, background: "#f59e0b" }} />
                <div style={{ width: `${feePct}%`, background: "#ef4444" }} />
                <div
                  style={{ width: `${profitPct}%`, background: "#22c55e" }}
                />
              </div>

              {/* Clean 2-Column Totals Strip */}
              <div className="grid grid-cols-2 gap-4 pt-3 apple-row-divider">
                <div>
                  <span
                    className="block text-[0.8125rem]"
                    style={{ color: "var(--label-2)" }}
                  >
                    {t.totalPlatformFees}
                  </span>
                  <span
                    className="mt-0.5 block text-[1.125rem] font-bold tabular-nums"
                    style={{ color: "var(--red-text)" }}
                  >
                    -{fmtMoney(activeResult.totalFees, sym)}
                    <span
                      className="ml-1.5 text-[0.8125rem] font-normal"
                      style={{ color: "var(--label-2)" }}
                    >
                      ({activeResult.effectiveFeeRatePct.toFixed(1)}%)
                    </span>
                  </span>
                </div>
                <div>
                  <span
                    className="block text-[0.8125rem]"
                    style={{ color: "var(--label-2)" }}
                  >
                    {t.payoutBeforeCosts}
                  </span>
                  <span
                    className="mt-0.5 block text-[1.125rem] font-bold tabular-nums"
                    style={{ color: "var(--label)" }}
                  >
                    {fmtMoney(activeResult.payoutBeforeCosts, sym)}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Itemized Fee Ledger */}
            <div
              className="rounded-[18px] overflow-hidden"
              style={{
                background: "var(--bg-cell)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="flex items-center justify-between px-5 py-3"
                style={{ borderBottom: "1px solid var(--separator)" }}
              >
                <span
                  className="text-[0.875rem] font-semibold"
                  style={{ color: "var(--label)" }}
                >
                  {t.itemizedFeeBreakdown}
                </span>
                <button
                  type="button"
                  onClick={() => setShowFormulaDetail((v) => !v)}
                  className="text-[0.8125rem] font-medium cursor-pointer hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {showFormulaDetail ? t.hideMath : t.showMath}
                </button>
              </div>
              <ul className="px-5">
                {activeResult.feeItems.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start justify-between gap-3 py-3 text-[0.9375rem] ${
                      idx > 0 ? "apple-row-divider" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className="font-medium block"
                        style={{ color: "var(--label)" }}
                      >
                        {item.label}
                      </span>
                      {showFormulaDetail && (
                        <span
                          className="text-[0.8125rem] block mt-0.5"
                          style={{ color: "var(--label-2)" }}
                        >
                          {item.detail}
                        </span>
                      )}
                    </div>
                    <span
                      className="font-semibold tabular-nums shrink-0"
                      style={{ color: "var(--red-text)" }}
                    >
                      -{fmtMoney(item.amount, sym)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro Seller Disclosure: Break-Even ROAS, Max CPA, Monthly Goals & Historical Fee Impact */}
            <details
              className="group rounded-[18px] px-5 py-3.5"
              style={{
                background: "var(--bg-cell)",
                border: "1px solid var(--border)",
              }}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between text-[0.875rem] font-semibold"
                style={{ color: "var(--label)" }}
              >
                <span className="inline-flex items-center gap-2">
                  <TrendingUp
                    className="h-4 w-4"
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                  {t.proMetricsTitle}
                </span>
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  style={{ color: "var(--label-2)" }}
                  aria-hidden="true"
                />
              </summary>

              <div className="mt-3.5 pt-3.5 apple-row-divider space-y-4">
                {/* Break-Even ROAS & Max Ad CPA */}
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-[12px] p-3"
                    style={{ background: "var(--bg-2)" }}
                  >
                    <span
                      className="block text-[0.75rem]"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.maxAdCpaLabel}
                    </span>
                    <span
                      className="block text-[1.0625rem] font-bold tabular-nums mt-0.5"
                      style={{ color: "var(--label)" }}
                    >
                      {fmtMoney(adImpact.maxCpa, sym)}
                    </span>
                  </div>
                  <div
                    className="rounded-[12px] p-3"
                    style={{ background: "var(--bg-2)" }}
                  >
                    <span
                      className="block text-[0.75rem]"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.breakEvenRoasLabel}
                    </span>
                    <span
                      className="block text-[1.0625rem] font-bold tabular-nums mt-0.5"
                      style={{ color: "var(--label)" }}
                    >
                      {adImpact.breakEvenRoas !== null
                        ? `${adImpact.breakEvenRoas.toFixed(2)}×`
                        : "—"}
                    </span>
                  </div>
                </div>

                {/* Monthly Profit Volume Targets */}
                {activeResult.netProfit > 0.05 && (
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[1000, 3000, 5000].map((goal) => {
                      const units = Math.ceil(goal / activeResult.netProfit);
                      return (
                        <div
                          key={goal}
                          className="rounded-[12px] px-2 py-2"
                          style={{ background: "var(--bg-2)" }}
                        >
                          <span
                            className="block text-[0.75rem]"
                            style={{ color: "var(--label-2)" }}
                          >
                            {sym}
                            {goal.toLocaleString()}
                            {t.perMonthUnit}
                          </span>
                          <span
                            className="block text-[0.9375rem] font-bold tabular-nums mt-0.5"
                            style={{ color: "var(--label)" }}
                          >
                            {units.toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Historical Fee Hike / Cut Annual Impact */}
                {hasSignificantHistoryDelta && (
                  <div
                    className="rounded-[12px] p-3.5 space-y-2 text-[0.8125rem]"
                    style={{
                      background:
                        adImpact.perOrderDelta > 0
                          ? "var(--red-tint)"
                          : "var(--green-tint)",
                    }}
                  >
                    <p
                      className="leading-snug"
                      style={{ color: "var(--label)" }}
                    >
                      {t.impactComparedTo}{" "}
                      <strong>
                        {adImpact.historicalFirstLabel} (
                        {adImpact.historicalFirstRate.toFixed(1)}%)
                      </strong>
                      ,{" "}
                      {adImpact.perOrderDelta > 0
                        ? t.impactFeesVerbExtra
                        : t.impactFeesVerbSave}{" "}
                      <strong
                        style={{
                          color:
                            adImpact.perOrderDelta > 0
                              ? "var(--red-text)"
                              : "var(--green-text)",
                        }}
                      >
                        {fmtMoney(Math.abs(adImpact.perOrderDelta), sym)}
                        {t.impactPerOrder}
                      </strong>{" "}
                      {t.impactOrAnnual}{" "}
                      <strong
                        style={{
                          color:
                            adImpact.perOrderDelta > 0
                              ? "var(--red-text)"
                              : "var(--green-text)",
                        }}
                      >
                        {fmtMoney(Math.abs(adImpact.annualDeltaAt100Mo), sym)}
                      </strong>{" "}
                      {t.impactPerYearAt100}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyImpactStat}
                      className="inline-flex items-center gap-1 text-[0.75rem] font-semibold hover:underline cursor-pointer"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {copiedImpact ? (
                        <>
                          <Check className="h-3 w-3" />
                          {t.copiedStat}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          {t.copyImpactStat}
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </details>
          </div>

          {/* Single Quiet Trust Line */}
          <div
            className="mt-6 pt-4 flex items-center gap-2 text-[0.8125rem]"
            style={{
              borderTop: "1px solid var(--separator)",
              color: "var(--label-2)",
            }}
          >
            <ShieldCheck
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--green-text)" }}
              aria-hidden="true"
            />
            <span>{t.localPrivacyBadge}</span>
          </div>
        </div>
      </div>
    </div>

    {/* Visual Intelligence Strip: Live Cashflow Sankey + Profit Health Doctor + Real-World Return/Cross-Border Stress Lab */}
    {!embedded && (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <MoneyFlowSankey
            currencySymbol={sym}
            buyerTotal={activeResult.grossOrderWithTax}
            salesTax={activeResult.estimatedSalesTax}
            platformFees={activeResult.totalFees}
            sellerShipping={parseNum(sellerShippingStr)}
            itemCost={parseNum(itemCostStr)}
            netProfit={activeResult.netProfit}
          />
          <ProfitHealthDoctor
            platform={platform}
            result={activeResult}
            report={healthReport}
            itemCost={parseNum(itemCostStr)}
            sellerShipping={parseNum(sellerShippingStr)}
            breakEvenPrice={
              breakEvenResult.feasible ? breakEvenResult.requiredSalePrice : null
            }
            onApplyPrice={(nextPrice) => {
              setMode("forward");
              setSalePriceStr(nextPrice.toFixed(2));
            }}
          />
        </div>
        <RealWorldStressPanel
          platform={platform}
          result={activeResult}
          itemCost={parseNum(itemCostStr)}
          sellerShipping={parseNum(sellerShippingStr)}
        />
      </div>
    )}
    </div>
  );
}
