"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { PlatformConfig } from "@/data/platforms";
import {
  calculateFees,
  EtsyOffsiteAdsMode,
  PlatformAddons,
  ShippingMode,
  ShopifyCardType,
  solveRequiredSalePrice,
} from "@/lib/fee-engine";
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

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toFixed(2)}`;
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
}: {
  platform: PlatformConfig;
  initialValues?: FeeCalculatorInitialValues;
}) {
  const { t } = useI18n();
  const sym = platform.currencySymbol;
  const isUk = platform.country === "UK";

  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const [reverseType, setReverseType] = useState<"profit" | "margin">("profit");
  const [targetValue, setTargetValue] = useState<string>("15");
  const [copied, setCopied] = useState(false);
  const [showFormulaDetail, setShowFormulaDetail] = useState(false);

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
      `Net Profit: ${fmtMoney(activeResult.netProfit, sym)} (Margin: ${activeResult.profitMarginPct.toFixed(1)}%${activeResult.roiPct !== null ? `, ROI: ${activeResult.roiPct.toFixed(1)}%` : ""})`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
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

  return (
    <div className="apple-card overflow-hidden">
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

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleCopySummary}
            className="apple-btn apple-btn--tinted !min-h-[38px] !px-4 !text-[0.875rem]"
          >
            {copied ? (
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
            className="apple-btn apple-btn--plain !min-h-[38px] !px-3 !text-[0.875rem]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t.reset}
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

          {/* Clean Platform-Specific Optional Setting */}
          {platform.id !== "whatnot" && (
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
                      Creator Affiliate Commission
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
                        Offsite Ads
                      </label>
                      <select
                        id="etsy-offsite"
                        value={etsyOffsiteAds}
                        onChange={(e) =>
                          setEtsyOffsiteAds(e.target.value as EtsyOffsiteAdsMode)
                        }
                        className="apple-field !bg-[var(--bg-cell)]"
                      >
                        <option value="none">None (0%)</option>
                        <option value="under10k">Under $10k/yr (15%)</option>
                        <option value="over10k">Over $10k/yr (12%)</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="etsy-renewals"
                        className="block text-[0.875rem] font-medium mb-1.5"
                        style={{ color: "var(--label-2)" }}
                      >
                        Listing Renewals ({isUk ? "£0.16" : "$0.20"})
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
                      label="Currency Conversion Fee (+2.5%)"
                      checked={etsyUkFx}
                      onChange={setEtsyUkFx}
                    />
                  )}
                </div>
              )}

              {isDepop && (
                <AppleSwitchRow
                  label="Boosted Listing (+12%)"
                  checked={depopBoosted}
                  onChange={setDepopBoosted}
                />
              )}

              {isEbay && (
                <div>
                  <div className="flex items-center justify-between text-[0.9375rem]">
                    <label htmlFor="ebay-promoted" className="font-medium">
                      Promoted Listings Ad Rate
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
                    Seller Shipping Discount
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
                          ? "Free ($7.97)"
                          : `-$${amt}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {platform.id === "mercari" && (
                <AppleSwitchRow
                  label="Instant Pay Withdrawal ($3.00)"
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
                      Standard Card
                    </button>
                    <button
                      type="button"
                      aria-pressed={shopifyCardType === "premium"}
                      onClick={() => setShopifyCardType("premium")}
                    >
                      Premium / Amex (+0.6%)
                    </button>
                  </div>
                  <AppleSwitchRow
                    label="International Card (+1.0%)"
                    checked={shopifyIntl}
                    onChange={setShopifyIntl}
                  />
                  <AppleSwitchRow
                    label="3rd-Party Payment Provider"
                    checked={shopifyThirdParty}
                    onChange={setShopifyThirdParty}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Clean, Spacious Financial Summary (Decluttered!) */}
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
                  {showFormulaDetail ? "Hide math" : "Show math"}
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

            {/* Collapsible Monthly Volume Planner (Zero Default Clutter!) */}
            {activeResult.netProfit > 0.05 && (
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
                      style={{ color: "var(--green-text)" }}
                      aria-hidden="true"
                    />
                    {t.monthlyPlannerTitle}
                  </span>
                  <ChevronDown
                    className="h-4 w-4 transition-transform group-open:rotate-180"
                    style={{ color: "var(--label-2)" }}
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-3 pt-3 apple-row-divider grid grid-cols-3 gap-2.5 text-center">
                  {[1000, 3000, 5000].map((goal) => {
                    const units = Math.ceil(goal / activeResult.netProfit);
                    return (
                      <div
                        key={goal}
                        className="rounded-[12px] px-2 py-2.5"
                        style={{ background: "var(--bg-2)" }}
                      >
                        <span
                          className="block text-[0.75rem]"
                          style={{ color: "var(--label-2)" }}
                        >
                          {sym}
                          {goal.toLocaleString()}/mo
                        </span>
                        <span
                          className="block text-[1rem] font-bold tabular-nums mt-0.5"
                          style={{ color: "var(--label)" }}
                        >
                          {units.toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </details>
            )}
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
  );
}
