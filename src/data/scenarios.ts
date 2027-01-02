import { PlatformAddons, ShippingMode } from "@/lib/fee-engine";
import { PlatformFaq, PlatformId } from "@/data/platforms";

export interface ScenarioConfig {
  slug: string;
  platformId: PlatformId;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  defaults: {
    salePrice: number;
    buyerShipping: number;
    sellerShippingCost: number;
    itemCost: number;
    shippingMode: ShippingMode;
    categoryId?: string;
    addons?: PlatformAddons;
  };
  scenarioCalloutTitle: string;
  scenarioCalloutBody: string;
  faqs: PlatformFaq[];
}

export const SCENARIOS: ScenarioConfig[] = [
  {
    slug: "etsy-printful-profit-calculator",
    platformId: "etsy",
    title: "Etsy + Printful Print-on-Demand Profit Calculator",
    shortTitle: "Etsy Printful POD",
    seoTitle: "Etsy Printful Profit Calculator (2027 POD Margins & Fees)",
    seoDescription:
      "Calculate real 2027 Etsy + Printful POD net margins. Pre-configured for t-shirt & mug fulfillment costs, Etsy's 6.5% transaction fee, payment processing, and Offsite Ads.",
    heroSubtitle:
      "Model your exact Print-on-Demand margins on Etsy by combining Printful base production costs, fulfillment shipping, and 2027 Etsy US seller fees.",
    defaults: {
      salePrice: 28.99,
      buyerShipping: 4.99,
      sellerShippingCost: 4.69,
      itemCost: 12.95,
      shippingMode: "buyer_pays",
      categoryId: "standard",
      addons: {
        etsyOffsiteAds: "none",
        etsyListingRenewals: 1,
      },
    },
    scenarioCalloutTitle: "Print-on-Demand Margin Reality Check",
    scenarioCalloutBody:
      "POD apparel sellers typically face 45%–55% base production + fulfillment costs before Etsy fees. Entering your exact Printful fulfillment cost as 'Item Cost' and Printful's shipping charge as 'Seller Shipping Cost' reveals whether your listing stays profitable even if an Etsy Offsite Ad (12%–15%) triggers.",
    faqs: [
      {
        question: "How should I enter Printful costs in this calculator?",
        answer:
          "Put Printful's blank + printing cost (for example, $12.95 for a standard unisex ringspun cotton tee) into 'Item / COGS Cost', and put Printful's shipping charge (for example, $4.69) into 'Seller Shipping Cost'.",
      },
      {
        question: "What is a healthy net profit margin for Etsy Print-on-Demand?",
        answer:
          "Most sustainable Etsy POD shops target at least 25%–35% net margin on organic sales so that occasional 12%–15% Offsite Ads or Etsy Ads spend never pushes orders into a loss.",
      },
      {
        question: "Should I offer free shipping on Etsy POD listings?",
        answer:
          "If you switch to Free Shipping, raise your retail item price by the fulfillment shipping cost ($4.50–$6.00). Etsy charges its 6.5% transaction fee on both item price and buyer-paid shipping anyway, so your total Etsy fee stays virtually identical.",
      },
    ],
  },
  {
    slug: "etsy-printify-profit-calculator",
    platformId: "etsy",
    title: "Etsy + Printify Print-on-Demand Profit Calculator",
    shortTitle: "Etsy Printify POD",
    seoTitle: "Etsy Printify Profit Calculator (2027 POD Margin & Pricing)",
    seoDescription:
      "Calculate 2027 Etsy + Printify profit margins in seconds. Pre-loaded with Printify Premium blank + shipping economics, 6.5% Etsy transaction fee, payment processing, and Offsite Ads.",
    heroSubtitle:
      "Pre-configured for Printify sellers on Etsy (apparel, mugs, and wall art across US print providers) so you can protect margins against Etsy fees and Offsite Ads.",
    defaults: {
      salePrice: 26.99,
      buyerShipping: 4.75,
      sellerShippingCost: 4.75,
      itemCost: 9.85,
      shippingMode: "buyer_pays",
      categoryId: "standard",
      addons: {
        etsyOffsiteAds: "none",
        etsyListingRenewals: 1,
      },
    },
    scenarioCalloutTitle: "Printify Standard vs. Printify Premium Margin Boost",
    scenarioCalloutBody:
      "Printify's lower base blank costs (especially with Printify Premium ~20% off) often give Etsy POD sellers an extra $2–$3 profit per tee compared to higher-cost fulfillers. Toggle Etsy's 12% or 15% Offsite Ads option to stress-test your lowest acceptable retail price.",
    faqs: [
      {
        question: "How do I calculate Etsy + Printify profit accurately?",
        answer:
          "Enter your chosen Printify print provider's production cost as 'Item / COGS Cost' and their US shipping rate as 'Seller Shipping Cost'. If you pass shipping to the buyer, enter that same amount in 'Shipping Charged to Buyer'.",
      },
      {
        question: "Does Printify charge sales tax on top of production cost?",
        answer:
          "Unless you submit a valid resale certificate to Printify, Printify may charge state sales tax on the wholesale production cost. If applicable, add ~7%–8% to your Item Cost input for conservative margin planning.",
      },
    ],
  },
  {
    slug: "etsy-digital-products-profit-calculator",
    platformId: "etsy",
    title: "Etsy Digital Products & Downloads Profit Calculator",
    shortTitle: "Etsy Digital Products",
    seoTitle: "Etsy Digital Downloads Fee & Profit Calculator (2027 US)",
    seoDescription:
      "Calculate real 2027 Etsy fees on digital downloads, SVG files, spreadsheet templates, and printables. See how $0.20 listing + $0.25 processing fees impact low-ticket $3–$12 digital products.",
    heroSubtitle:
      "Built for digital download sellers (printables, editable design templates, SVGs, planners) with $0 shipping and $0 unit COGS — showing the true impact of Etsy's fixed $0.45 fee floor.",
    defaults: {
      salePrice: 6.99,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 0,
      shippingMode: "free_shipping",
      categoryId: "standard",
      addons: {
        etsyOffsiteAds: "none",
        etsyListingRenewals: 1,
      },
    },
    scenarioCalloutTitle: "Why Low-Priced Digital Downloads Have Higher Effective Fee %",
    scenarioCalloutBody:
      "On a $3.00 digital printable, Etsy's fixed $0.20 auto-renewal listing fee plus $0.25 payment processing fee equals $0.45 before percentages — pushing your effective fee rate past 24%! Bundling templates into $9–$19 packs cuts your effective fee rate in half.",
    faqs: [
      {
        question: "Do Etsy digital downloads pay the $0.20 listing fee on every sale?",
        answer:
          "Yes. Even though digital files have unlimited inventory, Etsy charges a $0.20 auto-renewal listing fee every single time a customer buys a unit.",
      },
      {
        question: "What is the minimum profitable price for an Etsy digital download?",
        answer:
          "Below $4.00, Etsy's $0.45 combined fixed fees consume 11%–25% of revenue by themselves. Most high-margin digital shops price single templates at $6.99–$14.99 or sell multi-item bundles at $15+.",
      },
    ],
  },
  {
    slug: "tiktok-shop-affiliate-calculator",
    platformId: "tiktok-shop",
    title: "TikTok Shop Creator Affiliate Profit Calculator",
    shortTitle: "TikTok Shop Affiliate",
    seoTitle: "TikTok Shop Affiliate Commission & Profit Calculator (2027)",
    seoDescription:
      "Calculate your 2027 TikTok Shop US net profit when paying creator affiliate commissions (10%–25%) alongside the 6% platform referral fee. Includes Reverse Pricing.",
    heroSubtitle:
      "Pre-configured for TikTok Shop US sellers running Open or Target Creator Affiliate collaborations alongside the 2027 6% platform referral fee.",
    defaults: {
      salePrice: 34.99,
      buyerShipping: 0,
      sellerShippingCost: 4.85,
      itemCost: 8.5,
      shippingMode: "free_shipping",
      categoryId: "standard",
      addons: {
        tiktokAffiliateRate: 15,
      },
    },
    scenarioCalloutTitle: "How Creator Commissions Stack With Referral Fees",
    scenarioCalloutBody:
      "On TikTok Shop US, creator affiliate commissions (often 10%–20%) stack directly on top of the 6% referral fee. A 15% affiliate rate means 21% of your item price goes to platform + creator fees before COGS and fulfillment.",
    faqs: [
      {
        question: "Is the TikTok Shop affiliate commission calculated before or after the 6% referral fee?",
        answer:
          "Both are calculated independently from the order value: the 6% referral fee applies to item price (net of seller discounts) plus buyer-paid shipping, while the creator affiliate commission percentage applies to the net item sale price.",
      },
      {
        question: "What creator affiliate rate should I set on TikTok Shop?",
        answer:
          "Most winning US brands start Open Collaboration at 10%–15% and reserve 18%–25% for proven Target Collaboration creators, ensuring at least 20%+ net contribution margin after shipping and COGS.",
      },
      {
        question: "How do I find my break-even price for a 20% affiliate campaign?",
        answer:
          "Switch to the 'Reverse Pricing' tab above, enter your target dollar profit or margin percentage, keep the affiliate rate at 20%, and the calculator computes the exact retail price required.",
      },
    ],
  },
  {
    slug: "shopify-printful-profit-calculator",
    platformId: "shopify",
    title: "Shopify + Printful Print-on-Demand Profit Calculator",
    shortTitle: "Shopify Printful POD",
    seoTitle: "Shopify Printful Profit Calculator (2027 DTC POD Margins)",
    seoDescription:
      "Calculate 2027 Shopify + Printful / Printify DTC margins. Factor Shopify Payments (2.9% + $0.30), POD production costs, fulfillment shipping, and reverse-pricing targets.",
    heroSubtitle:
      "Compare how much more per-order profit you keep running Print-on-Demand on your own Shopify storefront (~2.9% + $0.30) versus marketplaces.",
    defaults: {
      salePrice: 34.0,
      buyerShipping: 4.99,
      sellerShippingCost: 4.69,
      itemCost: 12.95,
      shippingMode: "buyer_pays",
      categoryId: "basic",
      addons: {
        shopifyCardType: "standard",
      },
    },
    scenarioCalloutTitle: "Higher Per-Order Margin Leaves Room for Paid Ads",
    scenarioCalloutBody:
      "With Shopify Payments taking only ~3% per order (compared to ~10.6%–25% on Etsy with Offsite Ads), your contribution margin before ad spend is significantly higher — giving you budget for Meta, TikTok, or email marketing.",
    faqs: [
      {
        question: "Does Shopify charge extra per-order fees on Printful orders?",
        answer:
          "No. When using Shopify Payments, you only pay the card processing rate (2.9% + $0.30 on Basic). Printful bills you separately for production and shipping.",
      },
      {
        question: "How much ad spend (CPA) can my Shopify POD product afford?",
        answer:
          "Your 'Estimated Net Profit' shown in the calculator is your break-even Cost Per Acquisition (CPA). Any Meta or TikTok ad CPA below that number generates true net profit.",
      },
    ],
  },
  {
    slug: "whatnot-trading-cards-fee-calculator",
    platformId: "whatnot",
    title: "Whatnot Trading Cards & Sports Cards Fee Calculator",
    shortTitle: "Whatnot Cards",
    seoTitle: "Whatnot Trading Cards Fee Calculator (2027 TCG & Sports Cards)",
    seoDescription:
      "Calculate 2027 Whatnot fees for TCG, Collectible Card, and Sports Card live breaks and singles. Includes 8% commission, $1,500 slab cap, and 2.9% + $0.30 processing.",
    heroSubtitle:
      "Pre-configured for TCG, Collectible Card, and Sports Card livestream sellers — accurately modeling the 8% commission, $1,500 grail cap, and why $1 sudden-death starts hurt margins.",
    defaults: {
      salePrice: 20.0,
      buyerShipping: 4.5,
      sellerShippingCost: 0.35,
      itemCost: 9.0,
      shippingMode: "buyer_pays",
      categoryId: "standard",
    },
    scenarioCalloutTitle: "Card Supplies & Low-Dollar Auction Watchout",
    scenarioCalloutBody:
      "Don't forget to include penny sleeves, top loaders, team bags, and bubble mailers (~$0.25–$0.50/order) inside 'Seller Label & Packaging Cost'. On high-value graded slabs over $1,500, Whatnot's 0% commission cap above $1,500 saves you $80 for every extra $1,000.",
    faqs: [
      {
        question: "What is the Whatnot fee on TCG and Sports Cards in 2027?",
        answer:
          "Standard Whatnot commission for Trading Cards is 8% of the item sale price (capped at $1,500 — 0% on the excess), plus 2.9% + $0.30 payment processing on the total taxed and shipped order.",
      },
      {
        question: "Are Coins & Bullion cheaper to sell on Whatnot than Trading Cards?",
        answer:
          "Yes — Coins & Money carries a 4% standard baseline commission instead of 8%. You can switch categories directly in the dropdown above.",
      },
    ],
  },
];

export function getScenarioBySlug(slug: string): ScenarioConfig | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}
