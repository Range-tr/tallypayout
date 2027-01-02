import { describe, expect, it } from "vitest";
import {
  calculateFees,
  roundCurrency,
  solveRequiredSalePrice,
} from "@/lib/fee-engine";

describe("2026 Marketplace Fee Calculation Engine", () => {
  it("calculates TikTok Shop US 6% referral fee (excl. tax) + optional affiliate commission", () => {
    const res = calculateFees("tiktok-shop", {
      salePrice: 35,
      buyerShipping: 5.99,
      sellerShippingCost: 5.5,
      itemCost: 11,
      salesTaxRate: 8,
      shippingMode: "buyer_pays",
      categoryId: "standard",
      addons: { tiktokAffiliateRate: 15 },
    });

    // Referral: 6% of (35 + 5.99) = 2.4594
    // Affiliate: 15% of 35 = 5.25
    expect(roundCurrency(res.totalFees)).toBe(7.71);
    expect(roundCurrency(res.netProfit)).toBe(16.78);
  });

  it("calculates Etsy US organic fees including sales tax on Etsy Payments & $100 Offsite Ads cap", () => {
    const organic = calculateFees("etsy", {
      salePrice: 35,
      buyerShipping: 5,
      sellerShippingCost: 5.5,
      itemCost: 9,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      addons: { etsyOffsiteAds: "none", etsyListingRenewals: 1 },
    });

    // 0.20 + 6.5% of 40 (2.60) + (3% of 40 + 0.25 = 1.45) = 4.25
    expect(roundCurrency(organic.totalFees)).toBe(4.25);

    const capped = calculateFees("etsy", {
      salePrice: 1000,
      buyerShipping: 0,
      sellerShippingCost: 15,
      itemCost: 300,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      addons: { etsyOffsiteAds: "under10k", etsyListingRenewals: 1 },
    });

    const offsiteLine = capped.feeItems.find((f) =>
      f.label.includes("Offsite Ads")
    );
    expect(offsiteLine?.amount).toBe(100); // 15% of $1000 = $150, capped at $100
  });

  it("calculates Whatnot US 8% commission on item only, $1,500 cap, and 2.9% + $0.30 on full taxed order", () => {
    const highValue = calculateFees("whatnot", {
      salePrice: 2000,
      buyerShipping: 10,
      sellerShippingCost: 0,
      itemCost: 1200,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
      categoryId: "standard",
    });

    // Commission capped on first $1,500: 8% * 1500 = $120.00
    expect(roundCurrency(highValue.feeItems[0].amount)).toBe(120);
    // Processing on (2010 * 1.07 = 2150.70): 2.9% * 2150.70 + 0.30 = 62.6703
    expect(roundCurrency(highValue.feeItems[1].amount)).toBe(62.67);
  });

  it("calculates Depop US 0% selling fee, 3.3% + $0.45 processing, and 12% Boosted Listing", () => {
    const organic = calculateFees("depop", {
      salePrice: 40,
      buyerShipping: 6.99,
      sellerShippingCost: 0,
      itemCost: 12,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
      addons: { depopBoosted: false },
    });

    // Selling fee = 0; processing = 3.3% * (46.99 * 1.07) + 0.45 = 2.1092
    expect(organic.feeItems[0].amount).toBe(0);
    expect(roundCurrency(organic.totalFees)).toBe(2.11);

    const boosted = calculateFees("depop", {
      salePrice: 40,
      buyerShipping: 6.99,
      sellerShippingCost: 0,
      itemCost: 12,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
      addons: { depopBoosted: true },
    });

    // Adds 12% of 46.99 = 5.6388 -> total ~7.75
    expect(roundCurrency(boosted.totalFees)).toBe(7.75);
  });

  it("calculates eBay US 13.6% FVF, $0.30/$0.40 per-order threshold, and $7,500 tier step-down", () => {
    const smallOrder = calculateFees("ebay", {
      salePrice: 8,
      buyerShipping: 0,
      sellerShippingCost: 3,
      itemCost: 1,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      categoryId: "most",
    });
    expect(smallOrder.feeItems[1].amount).toBe(0.3);

    const regularOrder = calculateFees("ebay", {
      salePrice: 50,
      buyerShipping: 10,
      sellerShippingCost: 9.25,
      itemCost: 20,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
      categoryId: "most",
    });
    // Taxed total = 64.20; 13.6% = 8.7312; per-order = 0.40 -> 9.13
    expect(regularOrder.feeItems[1].amount).toBe(0.4);
    expect(roundCurrency(regularOrder.totalFees)).toBe(9.13);

    const luxuryOrder = calculateFees("ebay", {
      salePrice: 10000,
      buyerShipping: 0,
      sellerShippingCost: 25,
      itemCost: 6000,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      categoryId: "most",
    });
    // 13.6% * 7500 (1020) + 2.35% * 2500 (58.75) + 0.40 = 1079.15
    expect(roundCurrency(luxuryOrder.totalFees)).toBe(1079.15);
  });

  it("calculates Poshmark US $2.95 flat (<$15) vs 20% (>= $15) excluding shipping & tax", () => {
    const under15 = calculateFees("poshmark", {
      salePrice: 12,
      buyerShipping: 7.97,
      sellerShippingCost: 0,
      itemCost: 3,
      salesTaxRate: 8,
      shippingMode: "buyer_pays",
    });
    expect(under15.totalFees).toBe(2.95);

    const over15 = calculateFees("poshmark", {
      salePrice: 45,
      buyerShipping: 7.97,
      sellerShippingCost: 0,
      itemCost: 14,
      salesTaxRate: 8,
      shippingMode: "buyer_pays",
    });
    expect(over15.totalFees).toBe(9);
  });

  it("calculates Mercari US flat 10% selling fee with $0 payment processing and optional $3 Instant Pay", () => {
    const ach = calculateFees("mercari", {
      salePrice: 50,
      buyerShipping: 7.99,
      sellerShippingCost: 0,
      itemCost: 22,
      salesTaxRate: 8,
      shippingMode: "buyer_pays",
      addons: { mercariInstantPay: false },
    });
    expect(roundCurrency(ach.totalFees)).toBe(5.8);

    const instant = calculateFees("mercari", {
      salePrice: 50,
      buyerShipping: 7.99,
      sellerShippingCost: 0,
      itemCost: 22,
      salesTaxRate: 8,
      shippingMode: "buyer_pays",
      addons: { mercariInstantPay: true },
    });
    expect(roundCurrency(instant.totalFees)).toBe(8.8);
  });

  it("calculates Shopify US Basic/Grow/Advanced rates with Premium, International, and 3rd-party options", () => {
    const basicStd = calculateFees("shopify", {
      salePrice: 65,
      buyerShipping: 0,
      sellerShippingCost: 6.2,
      itemCost: 18,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "basic",
      addons: { shopifyCardType: "standard" },
    });
    // 2.9% of (65 * 1.07 = 69.55) + 0.30 = 2.31695 -> 2.32
    expect(roundCurrency(basicStd.totalFees)).toBe(2.32);

    const growPrem3p = calculateFees("shopify", {
      salePrice: 100,
      buyerShipping: 0,
      sellerShippingCost: 5,
      itemCost: 30,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      categoryId: "grow",
      addons: {
        shopifyCardType: "premium", // 2.7 + 0.6 = 3.3%
        shopifyInternational: true, // +1.0% -> 4.3%
        shopifyThirdPartyGateway: true, // +1.0% on Grow
      },
    });
    // 4.30 + 0.30 + 1.00 = 5.60
    expect(roundCurrency(growPrem3p.totalFees)).toBe(5.6);
  });

  it("solves Reverse Pricing accurately for target dollar profit and target margin across piecewise cliffs", () => {
    const etsyTargetProfit = solveRequiredSalePrice(
      "etsy",
      {
        buyerShipping: 0,
        sellerShippingCost: 5,
        itemCost: 12,
        salesTaxRate: 7,
        shippingMode: "free_shipping",
        addons: { etsyOffsiteAds: "under10k", etsyListingRenewals: 1 },
      },
      "profit",
      15
    );
    expect(etsyTargetProfit.feasible).toBe(true);
    expect(etsyTargetProfit.calculation).not.toBeNull();
    expect(etsyTargetProfit.calculation!.netProfit).toBeGreaterThanOrEqual(
      14.99
    );
    expect(etsyTargetProfit.calculation!.netProfit).toBeLessThan(15.1);

    // Test Poshmark right across the $15 cliff
    const poshCliff = solveRequiredSalePrice(
      "poshmark",
      {
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 2.02,
        salesTaxRate: 7,
        shippingMode: "free_shipping",
      },
      "profit",
      10
    );
    expect(poshCliff.feasible).toBe(true);
    expect(poshCliff.calculation!.netProfit).toBeGreaterThanOrEqual(9.99);

    // Test target margin mode on eBay
    const ebayTargetMargin = solveRequiredSalePrice(
      "ebay",
      {
        buyerShipping: 0,
        sellerShippingCost: 6,
        itemCost: 14,
        salesTaxRate: 7,
        shippingMode: "free_shipping",
        categoryId: "most",
      },
      "margin",
      35
    );
    expect(ebayTargetMargin.feasible).toBe(true);
    expect(
      ebayTargetMargin.calculation!.profitMarginPct
    ).toBeGreaterThanOrEqual(34.99);

    // Infeasible margin (e.g. 90% margin on Poshmark 20% fee)
    const impossible = solveRequiredSalePrice(
      "poshmark",
      {
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 10,
        salesTaxRate: 0,
        shippingMode: "free_shipping",
      },
      "margin",
      85
    );
    expect(impossible.feasible).toBe(false);
  });

  it("calculates TikTok Shop UK 9% commission (VAT-incl.) + creator affiliate in GBP", () => {
    const res = calculateFees("tiktok-shop-uk", {
      salePrice: 32,
      buyerShipping: 3.99,
      sellerShippingCost: 3.99,
      itemCost: 10,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      categoryId: "standard-uk",
      addons: { tiktokAffiliateRate: 15 },
    });
    expect(res.currencySymbol).toBe("£");
    // 9% of 35.99 (3.2391) + 15% of 32 (4.80) = 8.0391 -> 8.04
    expect(roundCurrency(res.totalFees)).toBe(8.04);
    expect(roundCurrency(res.netProfit)).toBe(13.96);
  });

  it("calculates Etsy UK fees including £0.16 listing, 6.5% tx, 4% + £0.20 payments, 0.48% regulatory fee, and 2.5% FX", () => {
    const organic = calculateFees("etsy-uk", {
      salePrice: 28,
      buyerShipping: 3.5,
      sellerShippingCost: 3.35,
      itemCost: 6,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      addons: {
        etsyOffsiteAds: "none",
        etsyListingRenewals: 1,
        etsyUkCurrencyConversion: false,
      },
    });
    // 0.16 + 6.5%*31.50 (2.0475) + (4%*31.50 + 0.20 = 1.46) + 0.48%*31.50 (0.1512) = 3.8187 -> 3.82
    expect(organic.currencySymbol).toBe("£");
    expect(roundCurrency(organic.totalFees)).toBe(3.82);

    const withFx = calculateFees("etsy-uk", {
      salePrice: 28,
      buyerShipping: 3.5,
      sellerShippingCost: 3.35,
      itemCost: 6,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      addons: {
        etsyOffsiteAds: "none",
        etsyListingRenewals: 1,
        etsyUkCurrencyConversion: true,
      },
    });
    // Adds 2.5% of 31.50 = 0.7875 -> 4.6062 -> 4.61
    expect(roundCurrency(withFx.totalFees)).toBe(4.61);
  });

  it("calculates Depop UK 0% selling fee, 2.9% + £0.30 processing, and 12% Boosted Listing", () => {
    const res = calculateFees("depop-uk", {
      salePrice: 30,
      buyerShipping: 3.5,
      sellerShippingCost: 0,
      itemCost: 9,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      addons: { depopBoosted: false },
    });
    // 2.9% * 33.50 + 0.30 = 1.2715 -> 1.27
    expect(res.currencySymbol).toBe("£");
    expect(roundCurrency(res.totalFees)).toBe(1.27);
  });

  it("calculates eBay UK Private Seller (0%) vs Business Seller (12.9% + £0.40 + 0.35% regulatory)", () => {
    const priv = calculateFees("ebay-uk", {
      salePrice: 40,
      buyerShipping: 4,
      sellerShippingCost: 3.95,
      itemCost: 15,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      categoryId: "private-free",
    });
    expect(priv.totalFees).toBe(0);
    expect(roundCurrency(priv.netProfit)).toBe(25.05);

    const biz = calculateFees("ebay-uk", {
      salePrice: 40,
      buyerShipping: 4,
      sellerShippingCost: 3.95,
      itemCost: 15,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      categoryId: "business-standard",
    });
    // 12.9% * 44 (5.676) + 0.40 + 0.35% * 44 (0.154) = 6.23
    expect(roundCurrency(biz.totalFees)).toBe(6.23);
  });

  it("calculates Amazon FBA US 15% referral, Standard-Size FBA tiers, peak surcharge, and PPC", () => {
    const res = calculateFees("amazon-fba", {
      salePrice: 29.99,
      buyerShipping: 0,
      sellerShippingCost: 1.2,
      itemCost: 7.5,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "standard",
      addons: {
        amazonFbaTier: "large-std-1lb",
        amazonPeakSurcharge: false,
        amazonPpcRate: 10,
      },
    });
    // Referral: 15% of 29.99 = 4.4985; 2027 FBA: 4.77; PPC: 10% of 29.99 = 2.999 -> 12.27
    expect(roundCurrency(res.totalFees)).toBe(12.27);
    expect(roundCurrency(res.netProfit)).toBe(9.02);
  });

  it("calculates StockX US Level 1-5 rates, $5.00 minimum fee floor, 3% processing, and $5 inbound shipping", () => {
    const sneakers = calculateFees("stockx", {
      salePrice: 240,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 180,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "level-1",
      addons: { stockxInboundShipping: true },
    });
    // 9% (21.60) + 3% (7.20) + $5 shipping = 33.80
    expect(roundCurrency(sneakers.totalFees)).toBe(33.8);

    const lowPrice = calculateFees("stockx", {
      salePrice: 45,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 22,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "level-1",
      addons: { stockxInboundShipping: true },
    });
    // $5 min fee + 3% of 45 (1.35) + $5 shipping = 11.35
    expect(roundCurrency(lowPrice.totalFees)).toBe(11.35);
  });

  it("calculates Vinted UK £0 selling fee plus optional Bump promo spend", () => {
    const organic = calculateFees("vinted-uk", {
      salePrice: 24,
      buyerShipping: 0,
      sellerShippingCost: 0.45,
      itemCost: 6,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      addons: { vintedPromoSpend: 0 },
    });
    expect(organic.currencySymbol).toBe("£");
    expect(organic.totalFees).toBe(0);
    expect(roundCurrency(organic.netProfit)).toBe(17.55);

    const bumped = calculateFees("vinted-uk", {
      salePrice: 45,
      buyerShipping: 0,
      sellerShippingCost: 0.6,
      itemCost: 18,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      addons: { vintedPromoSpend: 2.3 },
    });
    expect(roundCurrency(bumped.totalFees)).toBe(2.3);
    expect(roundCurrency(bumped.netProfit)).toBe(24.1);
  });

  it("calculates Walmart US 6%–15% referral + WFS and enforces $15 apparel cliff", () => {
    const wfs = calculateFees("walmart", {
      salePrice: 39.99,
      buyerShipping: 0,
      sellerShippingCost: 0.85,
      itemCost: 11.5,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "general-15",
      addons: { walmartWfsFee: 3.45 },
    });
    // 15% of 39.99 (5.9985) + 3.45 = 9.45
    expect(roundCurrency(wfs.totalFees)).toBe(9.45);

    const lowApparel = calculateFees("walmart", {
      salePrice: 14,
      buyerShipping: 0,
      sellerShippingCost: 3.8,
      itemCost: 4,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      categoryId: "apparel-low",
    });
    expect(roundCurrency(lowApparel.totalFees)).toBe(0.7); // 5% of $14
  });

  it("calculates GOAT 9.5% + $5 seller fee + 2.9% cash-out on net balance", () => {
    const goat = calculateFees("goat", {
      salePrice: 240,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 170,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      addons: { goatCashout: true },
    });
    // 9.5%*240 = 22.80; + 5 = 27.80; balance = 212.20; 2.9%*212.20 = 6.1538 -> total 33.95
    expect(roundCurrency(goat.totalFees)).toBe(33.95);
    expect(roundCurrency(goat.netProfit)).toBe(36.05);
  });

  it("calculates Reverb $500 cap, TCGplayer $50 cap, Faire $10 opening fee, PayPal, Stripe ACH cap, Gumroad & Amazon UK", () => {
    const reverbHigh = calculateFees("reverb", {
      salePrice: 12000,
      buyerShipping: 0,
      sellerShippingCost: 120,
      itemCost: 8500,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
    });
    expect(reverbHigh.feeItems[0].amount).toBe(500);

    const tcgHigh = calculateFees("tcgplayer", {
      salePrice: 600,
      buyerShipping: 0,
      sellerShippingCost: 6,
      itemCost: 400,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
    });
    expect(tcgHigh.feeItems[0].amount).toBe(50);

    const faireOpen = calculateFees("faire", {
      salePrice: 200,
      buyerShipping: 15,
      sellerShippingCost: 15,
      itemCost: 70,
      salesTaxRate: 0,
      shippingMode: "buyer_pays",
      categoryId: "opening-order",
    });
    expect(roundCurrency(faireOpen.totalFees)).toBe(40); // 15%*200 + $10

    const paypalIntl = calculateFees("paypal", {
      salePrice: 100,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 0,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      addons: { paypalInternational: true },
    });
    expect(roundCurrency(paypalIntl.totalFees)).toBe(5.48); // 3.49 + 0.49 + 1.50

    const stripeAch = calculateFees("stripe", {
      salePrice: 1000,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 0,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      categoryId: "ach-direct",
    });
    expect(stripeAch.totalFees).toBe(5);

    const gumroad = calculateFees("gumroad", {
      salePrice: 29,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 0,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
    });
    expect(roundCurrency(gumroad.totalFees)).toBe(4.54);

    const amzUk = calculateFees("amazon-uk", {
      salePrice: 30,
      buyerShipping: 0,
      sellerShippingCost: 0.5,
      itemCost: 8,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
      addons: { amazonUkFbaFee: 3.05 },
    });
    // 15.3%*30 (4.59) + 3.05 = 7.64
    expect(amzUk.currencySymbol).toBe("£");
    expect(roundCurrency(amzUk.totalFees)).toBe(7.64);
  });
});
