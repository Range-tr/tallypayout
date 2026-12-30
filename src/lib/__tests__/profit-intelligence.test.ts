import { describe, expect, it } from "vitest";
import { calculateFees } from "@/lib/fee-engine";
import {
  computeBundleComparison,
  computeDiscountCurve,
  computePriceBandMatrix,
  evaluateProfitHealth,
} from "@/lib/profit-intelligence";
import {
  parseNaturalQueryLocally,
  parseSupplierTextLocally,
} from "@/lib/ai-client";

describe("Profit Intelligence & Local AI Parsers", () => {
  it("detects Poshmark $15 fee cliff where $14.99 beats $15.00", () => {
    const input = {
      salePrice: 15.0,
      buyerShipping: 7.97,
      sellerShippingCost: 0,
      itemCost: 4,
      salesTaxRate: 7,
      shippingMode: "buyer_pays" as const,
    };
    const res = calculateFees("poshmark", input);
    const report = evaluateProfitHealth("poshmark", input, res);
    expect(report.cliffAlert.detected).toBe(true);
    expect(report.cliffAlert.kind).toBe("poshmark_15");
    expect(report.cliffAlert.suggestedPrice).toBe(14.99);
    expect(report.cliffAlert.extraProfitPerOrder).toBeGreaterThan(0);
  });

  it("computes discount trap volume multiplier and bundle profit lift", () => {
    const input = {
      salePrice: 39.99,
      buyerShipping: 0,
      sellerShippingCost: 5.5,
      itemCost: 11,
      salesTaxRate: 7,
      shippingMode: "free_shipping" as const,
    };
    const curve = computeDiscountCurve("etsy", input, [0, 15, 30]);
    expect(curve[0].requiredVolumeMultiplier).toBeCloseTo(1, 2);
    expect(curve[1].requiredVolumeMultiplier!).toBeGreaterThan(1.3);
    expect(curve[2].netProfit).toBeLessThan(curve[1].netProfit);

    const bundles = computeBundleComparison("etsy", input);
    expect(bundles).toHaveLength(3);
    expect(bundles[1].netProfit).toBeGreaterThan(bundles[0].netProfit * 1.5);
  });

  it("builds US (10 platforms) and UK (5 platforms) price-band matrices", () => {
    const us = computePriceBandMatrix("US");
    const uk = computePriceBandMatrix("UK");
    expect(us.platforms.length).toBe(10);
    expect(uk.platforms.length).toBe(5);
    expect(us.prices.length).toBe(7);
  });

  it("parses multilingual natural-language profit queries and supplier text locally", () => {
    const parsedZh = parseNaturalQueryLocally(
      "拿货 $9 的陶瓷杯卖 $34.99 包邮，运费 $5.5，Etsy 还是 TikTok 15% 达人划算？",
      "zh"
    );
    expect(parsedZh.itemCost).toBe(9);
    expect(parsedZh.salePrice).toBe(34.99);
    expect(parsedZh.sellerShippingCost).toBe(5.5);
    expect(parsedZh.freeShipping).toBe(true);
    expect(parsedZh.tiktokAffiliateRate).toBe(15);
    expect(parsedZh.platforms).toContain("etsy");
    expect(parsedZh.platforms).toContain("tiktok-shop");

    const rows = parseSupplierTextLocally(
      "Graphic Hoodie cost $11 sell $39.99 qty 60\n陶瓷杯 成本 36元 卖 29.99 月销 40"
    );
    expect(rows.length).toBe(2);
    expect(rows[0].itemCost).toBe(11);
    expect(rows[0].salePrice).toBe(39.99);
    expect(rows[0].monthlyUnits).toBe(60);
    expect(rows[1].itemCost).toBe(5); // 36 / 7.2
    expect(rows[1].salePrice).toBe(29.99);
  });
});
