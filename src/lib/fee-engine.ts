import { PlatformId, PLATFORMS } from "@/data/platforms";

export type ShippingMode = "buyer_pays" | "free_shipping";

export type EtsyOffsiteAdsMode = "none" | "under10k" | "over10k";
export type ShopifyCardType = "standard" | "premium";
export type AmazonFbaTier =
  | "small-std"
  | "large-std-1lb"
  | "large-std-2lb"
  | "large-std-3lb"
  | "fbm";

// 2027 US FBA Standard-Size baseline ($10–$50 price band, eff. Jan 15, 2027: +$0.40 Small Std, +$0.12 Large Std)
export const AMAZON_FBA_TIER_FEES: Record<AmazonFbaTier, number> = {
  "small-std": 3.7,
  "large-std-1lb": 4.77,
  "large-std-2lb": 6.22,
  "large-std-3lb": 6.87,
  fbm: 0,
};

export interface PlatformAddons {
  // TikTok Shop (US & UK)
  tiktokAffiliateRate?: number; // % of item sale price
  // Etsy (US & UK)
  etsyOffsiteAds?: EtsyOffsiteAdsMode;
  etsyListingRenewals?: number; // default 1 ($0.20 US / £0.16 UK)
  etsyUkCurrencyConversion?: boolean; // +2.5% FX fee if listing != GBP
  // Depop (US & UK)
  depopBoosted?: boolean; // 12%
  // eBay (US & UK)
  ebayPromotedRate?: number; // % of total sale amount
  // Poshmark
  poshmarkShippingDiscount?: number; // $ seller-funded shipping discount
  // Mercari
  mercariInstantPay?: boolean; // $3.00 flat
  // Shopify
  shopifyCardType?: ShopifyCardType;
  shopifyInternational?: boolean; // +1.0%
  shopifyThirdPartyGateway?: boolean; // +2% / 1% / 0.6%
  // Amazon FBA (US)
  amazonFbaTier?: AmazonFbaTier;
  amazonPeakSurcharge?: boolean; // +3.5% fuel & logistics surcharge + peak buffer
  amazonPpcRate?: number; // % of item sale price (TACoS)
  // StockX (US)
  stockxInboundShipping?: boolean; // $5.00 standard US seller shipping (default true)
  // Vinted (UK)
  vintedPromoSpend?: number; // optional Bump / Spotlight (£)
}

export interface CalculatorInput {
  salePrice: number;
  buyerShipping: number;
  sellerShippingCost: number;
  itemCost: number;
  salesTaxRate: number; // e.g. 7 for 7%
  shippingMode: ShippingMode;
  categoryId?: string;
  addons?: PlatformAddons;
}

export interface FeeLineItem {
  label: string;
  amount: number;
  detail: string;
}

export interface CalculationResult {
  platformId: PlatformId;
  currencySymbol: "$" | "£";
  salePrice: number;
  effectiveBuyerShipping: number;
  orderSubtotal: number;
  estimatedSalesTax: number;
  grossOrderWithTax: number;
  grossRevenueToSeller: number;
  feeItems: FeeLineItem[];
  totalFees: number;
  effectiveFeeRatePct: number;
  payoutBeforeCosts: number;
  totalSellerCosts: number;
  netProfit: number;
  profitMarginPct: number;
  roiPct: number | null;
}

export interface ReversePricingResult {
  feasible: boolean;
  requiredSalePrice: number;
  calculation: CalculationResult | null;
  reason?: string;
}

function clampNonNegative(val: number): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return val;
}

export function roundCurrency(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

function getCategoryRate(platformId: PlatformId, categoryId?: string): number {
  const platform = PLATFORMS[platformId];
  const found =
    platform.categories.find((c) => c.id === categoryId) ??
    platform.categories.find((c) => c.id === platform.defaultCategoryId) ??
    platform.categories[0];
  return found ? found.rate : 0;
}

export function calculateFees(
  platformId: PlatformId,
  rawInput: CalculatorInput
): CalculationResult {
  const platform = PLATFORMS[platformId];
  const sym = platform.currencySymbol;
  const salePrice = clampNonNegative(rawInput.salePrice);
  const effectiveBuyerShipping =
    rawInput.shippingMode === "free_shipping"
      ? 0
      : clampNonNegative(rawInput.buyerShipping);
  const sellerShippingCost = clampNonNegative(rawInput.sellerShippingCost);
  const itemCost = clampNonNegative(rawInput.itemCost);
  const salesTaxRate = clampNonNegative(rawInput.salesTaxRate);
  const addons = rawInput.addons ?? {};

  const orderSubtotal = salePrice + effectiveBuyerShipping;
  const estimatedSalesTax = orderSubtotal * (salesTaxRate / 100);
  const grossOrderWithTax = orderSubtotal + estimatedSalesTax;
  const grossRevenueToSeller = orderSubtotal;

  const feeItems: FeeLineItem[] = [];

  if (salePrice > 0 || effectiveBuyerShipping > 0) {
    switch (platformId) {
      case "tiktok-shop": {
        const rate = getCategoryRate("tiktok-shop", rawInput.categoryId);
        const referralFee = orderSubtotal * (rate / 100);
        feeItems.push({
          label: "Referral Fee",
          amount: referralFee,
          detail: `${rate}% of ${sym}${orderSubtotal.toFixed(2)} (item + buyer shipping, excl. tax)`,
        });

        const affRate = clampNonNegative(addons.tiktokAffiliateRate ?? 0);
        if (affRate > 0) {
          const affFee = salePrice * (affRate / 100);
          feeItems.push({
            label: "Creator Affiliate Commission",
            amount: affFee,
            detail: `${affRate}% of ${sym}${salePrice.toFixed(2)} item price`,
          });
        }
        break;
      }

      case "tiktok-shop-uk": {
        const rate = getCategoryRate("tiktok-shop-uk", rawInput.categoryId);
        const commissionFee = orderSubtotal * (rate / 100);
        feeItems.push({
          label: "UK Platform Commission",
          amount: commissionFee,
          detail: `${rate}% of ${sym}${orderSubtotal.toFixed(2)} (VAT-inclusive subtotal + postage)`,
        });

        const affRate = clampNonNegative(addons.tiktokAffiliateRate ?? 0);
        if (affRate > 0) {
          const affFee = salePrice * (affRate / 100);
          feeItems.push({
            label: "Creator Affiliate Commission",
            amount: affFee,
            detail: `${affRate}% of ${sym}${salePrice.toFixed(2)} item price`,
          });
        }
        break;
      }

      case "etsy": {
        const renewals = Math.max(
          0,
          Math.floor(addons.etsyListingRenewals ?? 1)
        );
        const listingFee = renewals * 0.2;
        if (listingFee > 0) {
          feeItems.push({
            label: "Listing Fee",
            amount: listingFee,
            detail: `$0.20 × ${renewals} listing ${renewals === 1 ? "unit" : "units"}`,
          });
        }

        const txFee = orderSubtotal * 0.065;
        feeItems.push({
          label: "Transaction Fee",
          amount: txFee,
          detail: `6.5% of $${orderSubtotal.toFixed(2)} (item + buyer shipping)`,
        });

        const processingFee = grossOrderWithTax * 0.03 + 0.25;
        feeItems.push({
          label: "Etsy Payments Processing",
          amount: processingFee,
          detail: `3.0% of $${grossOrderWithTax.toFixed(2)} (incl. tax) + $0.25`,
        });

        const offsiteMode = addons.etsyOffsiteAds ?? "none";
        if (offsiteMode !== "none") {
          const offsiteRate = offsiteMode === "over10k" ? 12 : 15;
          const rawOffsite = orderSubtotal * (offsiteRate / 100);
          const cappedOffsite = Math.min(rawOffsite, 100);
          feeItems.push({
            label: `Offsite Ads (${offsiteRate}%)`,
            amount: cappedOffsite,
            detail:
              rawOffsite > 100
                ? `${offsiteRate}% capped at $100.00 max per order`
                : `${offsiteRate}% of $${orderSubtotal.toFixed(2)}`,
          });
        }
        break;
      }

      case "etsy-uk": {
        const renewals = Math.max(
          0,
          Math.floor(addons.etsyListingRenewals ?? 1)
        );
        const listingFee = renewals * 0.16;
        if (listingFee > 0) {
          feeItems.push({
            label: "Listing Fee (~$0.20 USD)",
            amount: listingFee,
            detail: `£0.16 × ${renewals} listing ${renewals === 1 ? "unit" : "units"}`,
          });
        }

        const txFee = orderSubtotal * 0.065;
        feeItems.push({
          label: "Transaction Fee",
          amount: txFee,
          detail: `6.5% of £${orderSubtotal.toFixed(2)} (item + postage)`,
        });

        const processingFee = grossOrderWithTax * 0.04 + 0.2;
        feeItems.push({
          label: "Etsy Payments UK Processing",
          amount: processingFee,
          detail: `4.0% of £${grossOrderWithTax.toFixed(2)} + £0.20`,
        });

        const regFee = orderSubtotal * 0.0048;
        feeItems.push({
          label: "UK Regulatory Operating Fee",
          amount: regFee,
          detail: `0.48% of £${orderSubtotal.toFixed(2)}`,
        });

        const offsiteMode = addons.etsyOffsiteAds ?? "none";
        if (offsiteMode !== "none") {
          const offsiteRate = offsiteMode === "over10k" ? 12 : 15;
          const rawOffsite = orderSubtotal * (offsiteRate / 100);
          const cappedOffsite = Math.min(rawOffsite, 80); // ~$100 USD cap approx £80
          feeItems.push({
            label: `Offsite Ads (${offsiteRate}%)`,
            amount: cappedOffsite,
            detail:
              rawOffsite > 80
                ? `${offsiteRate}% capped at ~£80.00 ($100 USD equivalent)`
                : `${offsiteRate}% of £${orderSubtotal.toFixed(2)}`,
          });
        }

        if (addons.etsyUkCurrencyConversion) {
          const fxFee = orderSubtotal * 0.025;
          feeItems.push({
            label: "Currency Conversion Fee",
            amount: fxFee,
            detail: `2.5% of £${orderSubtotal.toFixed(2)} (non-GBP listing currency)`,
          });
        }
        break;
      }

      case "whatnot": {
        const rate = getCategoryRate("whatnot", rawInput.categoryId);
        const commissionablePrice = Math.min(salePrice, 1500);
        const commissionFee = commissionablePrice * (rate / 100);
        feeItems.push({
          label: "Seller Commission",
          amount: commissionFee,
          detail:
            salePrice > 1500
              ? `${rate}% on first $1,500 (0% on portion above $1,500; excl. shipping & tax)`
              : `${rate}% of $${salePrice.toFixed(2)} item price (excl. shipping & tax)`,
        });

        const processingFee = grossOrderWithTax * 0.029 + 0.3;
        feeItems.push({
          label: "Payment Processing",
          amount: processingFee,
          detail: `2.9% of $${grossOrderWithTax.toFixed(2)} (incl. shipping & tax) + $0.30`,
        });
        break;
      }

      case "depop": {
        feeItems.push({
          label: "Depop Selling Fee (US)",
          amount: 0,
          detail: "0% selling commission for US sellers",
        });

        const processingFee = grossOrderWithTax * 0.033 + 0.45;
        feeItems.push({
          label: "Depop Payments Processing",
          amount: processingFee,
          detail: `3.3% of $${grossOrderWithTax.toFixed(2)} (incl. shipping & tax) + $0.45`,
        });

        if (addons.depopBoosted) {
          const boostFee = orderSubtotal * 0.12;
          feeItems.push({
            label: "Boosted Listing Fee",
            amount: boostFee,
            detail: `12.0% of $${orderSubtotal.toFixed(2)}`,
          });
        }
        break;
      }

      case "depop-uk": {
        feeItems.push({
          label: "Depop Selling Fee (UK)",
          amount: 0,
          detail: "0% selling commission for UK sellers",
        });

        const processingFee = grossOrderWithTax * 0.029 + 0.3;
        feeItems.push({
          label: "Depop Payments UK Processing",
          amount: processingFee,
          detail: `2.9% of £${grossOrderWithTax.toFixed(2)} (item + postage) + £0.30`,
        });

        if (addons.depopBoosted) {
          const boostFee = orderSubtotal * 0.12;
          feeItems.push({
            label: "Boosted Listing Fee",
            amount: boostFee,
            detail: `12.0% of £${orderSubtotal.toFixed(2)}`,
          });
        }
        break;
      }

      case "ebay": {
        const rate = getCategoryRate("ebay", rawInput.categoryId);
        const firstTierAmount = Math.min(grossOrderWithTax, 7500);
        const excessAmount = Math.max(grossOrderWithTax - 7500, 0);
        const fvfFee =
          firstTierAmount * (rate / 100) + excessAmount * 0.0235;
        feeItems.push({
          label: "Final Value Fee",
          amount: fvfFee,
          detail:
            excessAmount > 0
              ? `${rate}% on first $7,500 + 2.35% on $${excessAmount.toFixed(2)} excess`
              : `${rate}% of $${grossOrderWithTax.toFixed(2)} (incl. shipping & tax)`,
        });

        const perOrderFee = grossOrderWithTax <= 10 ? 0.3 : 0.4;
        feeItems.push({
          label: "Per-Order Fee",
          amount: perOrderFee,
          detail:
            grossOrderWithTax <= 10
              ? "$0.30 for total orders $10.00 or less"
              : "$0.40 for total orders over $10.00",
        });

        const promotedRate = clampNonNegative(addons.ebayPromotedRate ?? 0);
        if (promotedRate > 0) {
          const adFee = grossOrderWithTax * (promotedRate / 100);
          feeItems.push({
            label: "Promoted Listings Ad Fee",
            amount: adFee,
            detail: `${promotedRate}% of $${grossOrderWithTax.toFixed(2)} total sale`,
          });
        }
        break;
      }

      case "ebay-uk": {
        const catId = rawInput.categoryId ?? "business-standard";
        const rate = getCategoryRate("ebay-uk", catId);
        const isPrivate = catId === "private-free";

        if (isPrivate) {
          feeItems.push({
            label: "UK Private Seller Fee",
            amount: 0,
            detail: "£0.00 FVF & £0.00 Regulatory Fee (UK Private Seller, non-Motors)",
          });
        } else {
          const fvfFee = grossOrderWithTax * (rate / 100);
          feeItems.push({
            label: "Business Final Value Fee",
            amount: fvfFee,
            detail: `${rate}% of £${grossOrderWithTax.toFixed(2)} (item + postage)`,
          });

          const perOrderFee = grossOrderWithTax <= 10 ? 0.3 : 0.4;
          feeItems.push({
            label: "Business Per-Order Fee",
            amount: perOrderFee,
            detail:
              grossOrderWithTax <= 10
                ? "£0.30 for orders £10.00 or less"
                : "£0.40 for orders over £10.00",
          });

          const regFee = grossOrderWithTax * 0.0035;
          feeItems.push({
            label: "UK Regulatory Operating Fee",
            amount: regFee,
            detail: `0.35% of £${grossOrderWithTax.toFixed(2)}`,
          });
        }

        const promotedRate = clampNonNegative(addons.ebayPromotedRate ?? 0);
        if (promotedRate > 0) {
          const adFee = grossOrderWithTax * (promotedRate / 100);
          feeItems.push({
            label: "Promoted Listings Ad Fee",
            amount: adFee,
            detail: `${promotedRate}% of £${grossOrderWithTax.toFixed(2)} total sale`,
          });
        }
        break;
      }

      case "poshmark": {
        let commission = 0;
        let detail = "";
        if (salePrice > 0 && salePrice < 15) {
          commission = 2.95;
          detail = "Flat $2.95 fee for sales under $15.00";
        } else if (salePrice >= 15) {
          commission = salePrice * 0.2;
          detail = `20.0% of $${salePrice.toFixed(2)} item price (excl. shipping & tax)`;
        }
        feeItems.push({
          label: "Poshmark Selling Fee",
          amount: commission,
          detail,
        });

        const shippingDiscount = clampNonNegative(
          addons.poshmarkShippingDiscount ?? 0
        );
        if (shippingDiscount > 0) {
          feeItems.push({
            label: "Seller Shipping Discount",
            amount: shippingDiscount,
            detail: "Optional shipping discount offered to buyer",
          });
        }
        break;
      }

      case "mercari": {
        const sellingFee = orderSubtotal * 0.1;
        feeItems.push({
          label: "Mercari Selling Fee",
          amount: sellingFee,
          detail: `10.0% of $${orderSubtotal.toFixed(2)} (item + buyer shipping, excl. tax)`,
        });

        if (addons.mercariInstantPay) {
          feeItems.push({
            label: "Instant Pay Withdrawal Fee",
            amount: 3.0,
            detail: "$3.00 per Instant Pay transfer (ACH deposit is $0)",
          });
        }
        break;
      }

      case "shopify": {
        const planId = rawInput.categoryId ?? "basic";
        const baseRate = getCategoryRate("shopify", planId);
        const premiumAddon = addons.shopifyCardType === "premium" ? 0.6 : 0;
        const intlAddon = addons.shopifyInternational ? 1.0 : 0;
        const totalCardRate = baseRate + premiumAddon + intlAddon;

        const processingFee = grossOrderWithTax * (totalCardRate / 100) + 0.3;
        feeItems.push({
          label: "Shopify Payments Processing",
          amount: processingFee,
          detail: `${totalCardRate.toFixed(1)}% of $${grossOrderWithTax.toFixed(2)} (incl. tax) + $0.30`,
        });

        if (addons.shopifyThirdPartyGateway) {
          const thirdPartyRate =
            planId === "advanced" ? 0.6 : planId === "grow" ? 1.0 : 2.0;
          const thirdPartyFee = orderSubtotal * (thirdPartyRate / 100);
          feeItems.push({
            label: "Third-Party Gateway Fee",
            amount: thirdPartyFee,
            detail: `${thirdPartyRate}% surcharge when not using Shopify Payments`,
          });
        }
        break;
      }

      case "amazon-fba": {
        const rate = getCategoryRate("amazon-fba", rawInput.categoryId);
        const rawReferral = orderSubtotal * (rate / 100);
        const referralFee = Math.max(0.3, rawReferral);
        feeItems.push({
          label: "Amazon Referral Fee",
          amount: referralFee,
          detail:
            rawReferral < 0.3
              ? `$0.30 minimum referral fee (${rate}% = $${rawReferral.toFixed(2)})`
              : `${rate}% of $${orderSubtotal.toFixed(2)} (excl. sales tax)`,
        });

        const tier: AmazonFbaTier = addons.amazonFbaTier ?? "large-std-1lb";
        const baseFba = AMAZON_FBA_TIER_FEES[tier] ?? 4.77;
        if (baseFba > 0) {
          feeItems.push({
            label: "FBA Fulfillment Fee",
            amount: baseFba,
            detail: `2027 Standard-Size tier (${tier}, eff. Jan 15, 2027)`,
          });
          if (addons.amazonPeakSurcharge) {
            const surcharge = baseFba * 0.035 + 0.35;
            feeItems.push({
              label: "Fuel & Peak Logistics Surcharge",
              amount: surcharge,
              detail: `3.5% fuel surcharge + $0.35 peak adjustment`,
            });
          }
        }

        const ppcRate = clampNonNegative(addons.amazonPpcRate ?? 0);
        if (ppcRate > 0) {
          const ppcFee = salePrice * (ppcRate / 100);
          feeItems.push({
            label: "Amazon PPC Ad Spend",
            amount: ppcFee,
            detail: `${ppcRate}% TACoS of $${salePrice.toFixed(2)}`,
          });
        }
        break;
      }

      case "stockx": {
        const rate = getCategoryRate("stockx", rawInput.categoryId);
        const rawTx = salePrice * (rate / 100);
        const txFee = Math.max(5.0, rawTx);
        feeItems.push({
          label: "StockX Transaction Fee",
          amount: txFee,
          detail:
            rawTx < 5.0
              ? `$5.00 US minimum fee (${rate}% = $${rawTx.toFixed(2)})`
              : `${rate}% of $${salePrice.toFixed(2)}`,
        });

        const processingFee = salePrice * 0.03;
        feeItems.push({
          label: "Payment Processing Fee",
          amount: processingFee,
          detail: `3.0% of $${salePrice.toFixed(2)}`,
        });

        const includeShip = addons.stockxInboundShipping ?? true;
        if (includeShip) {
          feeItems.push({
            label: "Inbound Seller Shipping",
            amount: 5.0,
            detail: "$5.00 standard US seller shipping to StockX",
          });
        }
        break;
      }

      case "vinted-uk": {
        feeItems.push({
          label: "Vinted Selling Commission",
          amount: 0,
          detail: "£0 seller fee — buyer pays Buyer Protection at checkout",
        });

        const promo = clampNonNegative(addons.vintedPromoSpend ?? 0);
        if (promo > 0) {
          feeItems.push({
            label: "Optional Bump / Spotlight",
            amount: promo,
            detail: `£${promo.toFixed(2)} optional listing visibility boost`,
          });
        }
        break;
      }
    }
  }

  const totalFees = feeItems.reduce((sum, item) => sum + item.amount, 0);
  const payoutBeforeCosts = grossRevenueToSeller - totalFees;
  const totalSellerCosts = itemCost + sellerShippingCost;
  const netProfit = payoutBeforeCosts - totalSellerCosts;

  const effectiveFeeRatePct =
    grossRevenueToSeller > 0 ? (totalFees / grossRevenueToSeller) * 100 : 0;
  const profitMarginPct =
    grossRevenueToSeller > 0 ? (netProfit / grossRevenueToSeller) * 100 : 0;
  const roiPct =
    totalSellerCosts > 0 ? (netProfit / totalSellerCosts) * 100 : null;

  return {
    platformId,
    currencySymbol: sym,
    salePrice,
    effectiveBuyerShipping,
    orderSubtotal,
    estimatedSalesTax,
    grossOrderWithTax,
    grossRevenueToSeller,
    feeItems,
    totalFees,
    effectiveFeeRatePct,
    payoutBeforeCosts,
    totalSellerCosts,
    netProfit,
    profitMarginPct,
    roiPct,
  };
}

export function solveRequiredSalePrice(
  platformId: PlatformId,
  baseInput: Omit<CalculatorInput, "salePrice">,
  mode: "profit" | "margin",
  targetValue: number
): ReversePricingResult {
  if (mode === "margin" && (targetValue >= 98 || targetValue < 0)) {
    return {
      feasible: false,
      requiredSalePrice: 0,
      calculation: null,
      reason:
        "Target profit margin must be between 0% and 97% (and lower than 100% minus effective platform fees).",
    };
  }

  const target = Math.max(0, targetValue);
  const MAX_PRICE = 250000;

  const meetsTarget = (price: number): boolean => {
    const res = calculateFees(platformId, { ...baseInput, salePrice: price });
    if (mode === "profit") {
      return res.netProfit >= target - 1e-6;
    }
    return res.profitMarginPct >= target - 1e-6;
  };

  if (!meetsTarget(MAX_PRICE)) {
    return {
      feasible: false,
      requiredSalePrice: 0,
      calculation: null,
      reason:
        mode === "margin"
          ? "Target profit margin exceeds the maximum achievable margin after platform fees and tax impact."
          : "Target profit could not be solved within the 250,000 upper bound.",
    };
  }

  let lo = 0.01;
  let hi = MAX_PRICE;

  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (meetsTarget(mid)) {
      hi = mid;
    } else {
      lo = mid;
    }
  }

  let candidate = Math.ceil(hi * 100) / 100;
  let finalCalc = calculateFees(platformId, {
    ...baseInput,
    salePrice: candidate,
  });

  let safetySteps = 0;
  while (
    safetySteps < 100 &&
    ((mode === "profit" && finalCalc.netProfit < target - 0.005) ||
      (mode === "margin" && finalCalc.profitMarginPct < target - 0.01))
  ) {
    candidate = roundCurrency(candidate + 0.01);
    finalCalc = calculateFees(platformId, {
      ...baseInput,
      salePrice: candidate,
    });
    safetySteps++;
  }

  return {
    feasible: true,
    requiredSalePrice: candidate,
    calculation: finalCalc,
  };
}
