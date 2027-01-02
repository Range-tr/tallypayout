import { PlatformId } from "@/data/platforms";

export type FeeChangeType = "increase" | "decrease" | "restructure";

export interface FeeHistoryEvent {
  id: string;
  platformId: PlatformId;
  date: string; // ISO YYYY-MM-DD for sorting
  displayDate: string;
  changeType: FeeChangeType;
  previousRate: string;
  newRate: string;
  headline: string;
  summary: string;
}

export const FEE_HISTORY_EVENTS: FeeHistoryEvent[] = [
  // TikTok Shop US
  {
    id: "tiktok-us-2023",
    platformId: "tiktok-shop",
    date: "2023-09-12",
    displayDate: "Sep 2023",
    changeType: "restructure",
    previousRate: "US Launch",
    newRate: "2% promo referral fee",
    headline: "US Launch Subsidized 2% Introductory Rate",
    summary:
      "TikTok Shop US launched with heavily subsidized 2% referral fees (plus platform-funded coupons) to rapidly onboard early brands and creators.",
  },
  {
    id: "tiktok-us-2024-04",
    platformId: "tiktok-shop",
    date: "2024-04-01",
    displayDate: "Apr 1, 2024",
    changeType: "increase",
    previousRate: "2.0% promo",
    newRate: "6.0% standard (5% jewelry/pre-owned)",
    headline: "Standard US Referral Fee Raised to 6%",
    summary:
      "TikTok Shop standardized US referral fees at 6% across most categories (5% for select fine jewelry and pre-owned goods), applied to item price plus buyer-paid shipping.",
  },
  {
    id: "tiktok-us-2024-07",
    platformId: "tiktok-shop",
    date: "2024-07-01",
    displayDate: "Mid 2024 – 2027",
    changeType: "restructure",
    previousRate: "Planned 8.0% hike",
    newRate: "Stabilized at 6.0% baseline",
    headline: "Planned 8% Universal Hike Shelved; Stabilized at 6%",
    summary:
      "After initially telegraphing an 8% US referral rate, TikTok Shop kept the core baseline at 6% into 2027 while adding select high-value tiered incentives.",
  },

  // TikTok Shop UK
  {
    id: "tiktok-uk-2021",
    platformId: "tiktok-shop-uk",
    date: "2021-10-01",
    displayDate: "2021 – Aug 2024",
    changeType: "restructure",
    previousRate: "UK Launch",
    newRate: "5.0% flat commission",
    headline: "Initial UK Commission Set at 5%",
    summary:
      "TikTok Shop UK operated for nearly three years with a 5% standard seller commission (inclusive of VAT).",
  },
  {
    id: "tiktok-uk-2024-09",
    platformId: "tiktok-shop-uk",
    date: "2024-09-02",
    displayDate: "Sep 2, 2024",
    changeType: "increase",
    previousRate: "5.0%",
    newRate: "9.0% (5% select electronics)",
    headline: "UK Standard Commission Nearly Doubled from 5% to 9%",
    summary:
      "TikTok Shop UK raised standard category commissions from 5% to 9% (VAT-inclusive), adding optional seller mission rebates for active livestreamers.",
  },

  // Etsy US
  {
    id: "etsy-us-2018-07",
    platformId: "etsy",
    date: "2018-07-16",
    displayDate: "Jul 16, 2018",
    changeType: "increase",
    previousRate: "3.5% (item only)",
    newRate: "5.0% (item + shipping)",
    headline: "Transaction Fee Raised to 5% & Expanded to Shipping",
    summary:
      "Etsy increased its transaction fee from 3.5% to 5.0% and began charging the percentage on buyer-paid shipping charges as well.",
  },
  {
    id: "etsy-us-2020-05",
    platformId: "etsy",
    date: "2020-05-04",
    displayDate: "May 2020",
    changeType: "restructure",
    previousRate: "Optional promoted listings",
    newRate: "15% (<$10k) / 12% mandatory (≥$10k)",
    headline: "Offsite Ads Program Launched ($100 Order Cap)",
    summary:
      "Etsy launched Offsite Ads charging 15% for smaller shops (opt-out allowed) and a mandatory 12% for shops exceeding $10,000 in trailing 12-month sales.",
  },
  {
    id: "etsy-us-2022-04",
    platformId: "etsy",
    date: "2022-04-11",
    displayDate: "Apr 11, 2022",
    changeType: "increase",
    previousRate: "5.0% transaction fee",
    newRate: "6.5% transaction fee",
    headline: "Transaction Fee Increased by 30% (5.0% → 6.5%)",
    summary:
      "Etsy raised its global transaction fee from 5.0% to 6.5% on item price plus shipping, while keeping the $0.20 listing fee and 3% + $0.25 US Etsy Payments rate unchanged into 2027.",
  },

  // Etsy UK
  {
    id: "etsy-uk-2022-04",
    platformId: "etsy-uk",
    date: "2022-04-11",
    displayDate: "Apr 11, 2022",
    changeType: "increase",
    previousRate: "5.0% transaction fee",
    newRate: "6.5% transaction fee",
    headline: "Global Etsy Transaction Fee Raised to 6.5%",
    summary:
      "UK sellers saw the base transaction fee rise from 5.0% to 6.5% alongside the 4.0% + £0.20 UK Etsy Payments rate.",
  },
  {
    id: "etsy-uk-2023-06",
    platformId: "etsy-uk",
    date: "2023-06-01",
    displayDate: "Jun 1, 2023",
    changeType: "increase",
    previousRate: "0.25% UK regulatory fee",
    newRate: "0.32% UK regulatory fee",
    headline: "UK Regulatory Operating Fee Increased to 0.32%",
    summary:
      "Following its July 2021 introduction at 0.25%, Etsy raised the UK Regulatory Operating Fee to 0.32% on item price and postage.",
  },
  {
    id: "etsy-uk-2026-06",
    platformId: "etsy-uk",
    date: "2026-06-22",
    displayDate: "Jun 22, 2026",
    changeType: "increase",
    previousRate: "0.32% UK regulatory fee",
    newRate: "0.48% UK regulatory fee",
    headline: "UK Regulatory Operating Fee Hiked 50% (0.32% → 0.48%)",
    summary:
      "Etsy raised the mandatory UK Regulatory Operating Fee from 0.32% to 0.48% of total order value (item + postage), pushing UK organic percentage fees to 10.98% + £0.36.",
  },

  // eBay US
  {
    id: "ebay-us-2022-03",
    platformId: "ebay",
    date: "2022-03-01",
    displayDate: "Mar 1, 2022",
    changeType: "increase",
    previousRate: "12.55% most categories",
    newRate: "12.9% + $0.30/order",
    headline: "2022 Spring Update Raised Standard FVF to 12.9%",
    summary:
      "Under Managed Payments, eBay raised its standard Final Value Fee for most categories to 12.9% plus $0.30 per order.",
  },
  {
    id: "ebay-us-2023-02",
    platformId: "ebay",
    date: "2023-02-15",
    displayDate: "Feb 15, 2023",
    changeType: "increase",
    previousRate: "12.9%",
    newRate: "13.25% + $0.30/order",
    headline: "2023 Winter Update Bumped Standard FVF to 13.25%",
    summary:
      "eBay added 0.35% across most non-store categories, moving the standard Final Value Fee from 12.9% to 13.25% on taxed + shipped totals.",
  },
  {
    id: "ebay-us-2024-03",
    platformId: "ebay",
    date: "2024-03-15",
    displayDate: "Mar 15, 2024",
    changeType: "increase",
    previousRate: "$0.30 flat per order",
    newRate: "$0.30 (≤$10) / $0.40 (>$10)",
    headline: "Per-Order Fixed Fee Raised to $0.40 on Orders Over $10",
    summary:
      "eBay split its per-order fee so any order exceeding $10.00 total (including shipping and sales tax) incurs $0.40 instead of $0.30.",
  },
  {
    id: "ebay-us-2025-02",
    platformId: "ebay",
    date: "2025-02-14",
    displayDate: "Feb 14, 2025",
    changeType: "increase",
    previousRate: "13.25%",
    newRate: "13.6% + $0.30/$0.40",
    headline: "Most Categories FVF Raised Another 0.35% to 13.6%",
    summary:
      "eBay raised its standard Final Value Fee for most categories from 13.25% to 13.6% (up to $7,500; 2.35% above), remaining the 2026 baseline.",
  },

  // eBay UK
  {
    id: "ebay-uk-2024-04",
    platformId: "ebay-uk",
    date: "2024-04-08",
    displayDate: "Apr 2024",
    changeType: "decrease",
    previousRate: "~12.8% + £0.30",
    newRate: "£0.00 (0% Private Sellers)",
    headline: "Free Selling Introduced for UK Private Sellers",
    summary:
      "To compete with Vinted and Depop UK, eBay UK eliminated Final Value Fees and Regulatory Operating Fees for UK private sellers across nearly all non-Motors categories.",
  },
  {
    id: "ebay-uk-2025-02",
    platformId: "ebay-uk",
    date: "2025-02-04",
    displayDate: "Feb 2025",
    changeType: "restructure",
    previousRate: "0% buyer fee",
    newRate: "Buyer Protection Fee added",
    headline: "Buyer Protection Fee & Simple Delivery Rolled Out",
    summary:
      "eBay UK kept selling free for private sellers while introducing a buyer-paid Buyer Protection Fee on private-seller listings.",
  },
  {
    id: "ebay-uk-2026-02",
    platformId: "ebay-uk",
    date: "2026-02-12",
    displayDate: "Feb 12, 2026",
    changeType: "increase",
    previousRate: "£0.30 business per-order",
    newRate: "£0.30 (≤£10) / £0.40 (>£10)",
    headline: "UK Business Seller Per-Order Fee Raised to £0.40 Over £10",
    summary:
      "eBay UK raised the fixed per-order fee for UK Business Sellers from £0.30 to £0.40 on orders above £10 alongside the 0.35% Regulatory Operating Fee.",
  },

  // Depop US
  {
    id: "depop-us-2024-07",
    platformId: "depop",
    date: "2024-07-15",
    displayDate: "Jul 15, 2024",
    changeType: "decrease",
    previousRate: "10% selling + 3.3% + $0.45",
    newRate: "0% selling + 3.3% + $0.45",
    headline: "10% US Selling Commission Permanently Eliminated",
    summary:
      "Depop scrapped its long-standing 10% US selling fee on new listings and introduced a small buyer-side Marketplace Fee, leaving sellers with only payment processing.",
  },
  {
    id: "depop-us-2026-03",
    platformId: "depop",
    date: "2026-03-23",
    displayDate: "Mar 23, 2026",
    changeType: "increase",
    previousRate: "8.0% Boosted Listing",
    newRate: "12.0% Boosted Listing",
    headline: "Optional Boosted Listing Fee Raised from 8% to 12%",
    summary:
      "Depop updated Boosted Listings terms to a 12% promotional fee on attributed boosted sales, while keeping organic US selling at 0% commission.",
  },

  // Depop UK
  {
    id: "depop-uk-2024-03",
    platformId: "depop-uk",
    date: "2024-03-20",
    displayDate: "Mar 20, 2024",
    changeType: "decrease",
    previousRate: "10% selling + 2.9% + £0.30",
    newRate: "0% selling + 2.9% + £0.30",
    headline: "10% UK Selling Fee Removed (First Market Globally)",
    summary:
      "Depop abolished its 10% selling commission in the UK first, shifting marketplace fees to buyers while retaining the 2.9% + £0.30 UK processing fee.",
  },
  {
    id: "depop-uk-2026-03",
    platformId: "depop-uk",
    date: "2026-03-23",
    displayDate: "Mar 2026",
    changeType: "increase",
    previousRate: "8.0% Boosted Listing",
    newRate: "12.0% Boosted Listing",
    headline: "UK Optional Boosted Listing Fee Standardized at 12%",
    summary:
      "Optional Boosted Listing attribution moved to 12% in the UK, making organic sales significantly more profitable than boosted ones.",
  },

  // Mercari US
  {
    id: "mercari-us-2024-03",
    platformId: "mercari",
    date: "2024-03-27",
    displayDate: "Mar 27, 2024",
    changeType: "decrease",
    previousRate: "10% + 2.9% + $0.50",
    newRate: "0% seller fee (fees shifted to buyers)",
    headline: "Mercari Dropped Seller Fees to 0% (Experimental Shakeup)",
    summary:
      "Mercari shocked resellers by dropping seller fees to 0% while adding variable Service & Processing fees to buyer checkout — which caused steep buyer drop-off.",
  },
  {
    id: "mercari-us-2025-01",
    platformId: "mercari",
    date: "2025-01-06",
    displayDate: "Jan 6, 2025",
    changeType: "restructure",
    previousRate: "0% seller / variable buyer fees",
    newRate: "Flat 10% seller ($0 processing) + 3.6% buyer",
    headline: "Fee Overhaul Reversed to Simplified Flat 10% Seller Fee",
    summary:
      "Mercari backtracked from 0% seller fees to restore buyer conversion, introducing a clean flat 10% seller fee (on item + buyer shipping) with $0 separate payment processing and free ACH deposits.",
  },

  // Poshmark US
  {
    id: "poshmark-us-2024-10-03",
    platformId: "poshmark",
    date: "2024-10-03",
    displayDate: "Oct 3, 2024",
    changeType: "restructure",
    previousRate: "$2.95 (<$15) / 20% (≥$15)",
    newRate: "$1–$3 + 5.99% + buyer fee",
    headline: "Short-Lived 2024 Split Buyer/Seller Fee Experiment",
    summary:
      "Poshmark replaced its iconic 20% seller commission with a split seller + buyer protection fee structure, triggering immediate community backlash and lower sales.",
  },
  {
    id: "poshmark-us-2024-10-24",
    platformId: "poshmark",
    date: "2024-10-24",
    displayDate: "Oct 24, 2024",
    changeType: "restructure",
    previousRate: "$1–$3 + 5.99% + buyer fee",
    newRate: "Restored: $2.95 (<$15) / 20% (≥$15)",
    headline: "Full Reversal After 3 Weeks — Classic 20% Fee Restored",
    summary:
      "Just 21 days later, Poshmark completely reversed the experiment and permanently restored its simple $2.95 (<$15) / 20% (≥$15) seller fee with no buyer protection surcharge.",
  },

  // Whatnot US
  {
    id: "whatnot-us-cap",
    platformId: "whatnot",
    date: "2024-06-01",
    displayDate: "2024 – 2025",
    changeType: "decrease",
    previousRate: "8% uncapped",
    newRate: "0% commission above $1,500",
    headline: "$1,500 High-Value Commission Cap for Eligible Categories",
    summary:
      "Whatnot capped its 8% (and 4% Coins) seller commission on the first $1,500 of a single item price in eligible collectibles, TCG, coins, jewelry, and luxury categories.",
  },
  {
    id: "whatnot-us-2026-tiers",
    platformId: "whatnot",
    date: "2026-10-01",
    displayDate: "Late 2026",
    changeType: "decrease",
    previousRate: "Flat 8% standard",
    newRate: "Rolling 4-week volume tiers (down to 3%)",
    headline: "Tiered Volume Commission Discounts Rolled Out",
    summary:
      "Whatnot introduced automated rolling 4-week volume tiers starting at $15,000+ GMV, dynamically reducing seller commissions as low as 3% while keeping 2.9% + $0.30 processing.",
  },

  // Shopify US
  {
    id: "shopify-us-2024-grow",
    platformId: "shopify",
    date: "2024-04-01",
    displayDate: "2024 – 2027",
    changeType: "restructure",
    previousRate: "Basic 2.9% / Shopify 2.6% / Adv 2.4%",
    newRate: "Basic 2.9% / Grow 2.7% / Adv 2.5% (+0.6% Amex/Prem)",
    headline: "Plan Rebrand to 'Grow' & Separate Premium/Amex Card Rates",
    summary:
      "Shopify rebranded its mid-tier plan to 'Grow' (2.7% + $0.30 standard), adjusted Advanced to 2.5% + $0.30, and separated domestic Premium/Amex cards into a +0.6% tier (3.5% / 3.3% / 3.1%).",
  },

  // Amazon FBA US
  {
    id: "amazon-fba-2024-03",
    platformId: "amazon-fba",
    date: "2024-03-01",
    displayDate: "Mar 2024",
    changeType: "restructure",
    previousRate: "Standard FBA fulfillment only",
    newRate: "Added Inbound Placement & Low-Inventory Fees",
    headline: "Inbound Placement Service & Low-Inventory Fees Introduced",
    summary:
      "Amazon lowered base pick-and-pack fees slightly while introducing new inbound placement service fees for single-location shipments and low-inventory-level fees.",
  },
  {
    id: "amazon-fba-2026-01",
    platformId: "amazon-fba",
    date: "2026-01-15",
    displayDate: "Jan 15, 2026",
    changeType: "increase",
    previousRate: "2025 Frozen FBA Fulfillment Rates",
    newRate: "Price-Tiered FBA Fulfillment + 3.5% Logistics Surcharge",
    headline: "2026 Price-Tiered FBA Fulfillment Fees & Logistics Surcharge",
    summary:
      "Following a 2025 rate freeze, Amazon introduced price-banded Standard-Size FBA fulfillment adjustments ($10–$50 vs $50+) alongside a 3.5% fuel and logistics surcharge.",
  },
  {
    id: "amazon-fba-2027-01",
    platformId: "amazon-fba",
    date: "2027-01-15",
    displayDate: "Jan 15, 2027",
    changeType: "increase",
    previousRate: "2026 Standard-Size FBA Tiers",
    newRate: "+$0.19/unit avg (+$0.40 Small / +$0.12 Large $10–$50)",
    headline: "2027 US FBA Fulfillment Fee Update & Low-Price Category Exclusions",
    summary:
      "Effective January 15, 2027, Amazon raised US FBA fulfillment fees by an average of $0.19/unit (+$0.40 Small Standard / +$0.12 Large Standard for $10–$50 items; +$0.70 / +$0.47 above $50), kept the 3.5% fuel & logistics surcharge active, and removed Low-Price FBA eligibility from 5 categories (Media, Computers, Automotive, Compact Appliances, Musical Instruments).",
  },
  {
    id: "amazon-fba-2027-02",
    platformId: "amazon-fba",
    date: "2027-02-01",
    displayDate: "Feb 1, 2027",
    changeType: "restructure",
    previousRate: "Separate Storage Utilization + Aged Inventory Surcharges",
    newRate: "Unified Age-Based Monthly Storage Rate ($0 Utilization Penalty)",
    headline: "Storage Utilization Surcharge Eliminated; Unified Age-Based Storage",
    summary:
      "Effective February 1, 2027, Amazon eliminated the separate Storage Utilization Surcharge and folded aged inventory penalties into a single unified age-based monthly storage schedule, rewarding fast-turning (<6 month) inventory.",
  },

  // StockX US
  {
    id: "stockx-2023-06",
    platformId: "stockx",
    date: "2023-06-01",
    displayDate: "Jun 2023",
    changeType: "decrease",
    previousRate: "10% Level 1 + 3% processing",
    newRate: "9% Level 1 + 3% processing ($5 min)",
    headline: "Level 1 Seller Fee Trimmed from 10% to 9%",
    summary:
      "StockX reduced its entry-level Level 1 transaction fee by 1% (from 10% to 9%) while enforcing a $5.00 US minimum fee floor on lower-priced items.",
  },
  {
    id: "stockx-2027-live",
    platformId: "stockx",
    date: "2027-01-01",
    displayDate: "2027",
    changeType: "restructure",
    previousRate: "Promotional StockX Live fees",
    newRate: "5%–7% Live fee (2% below Seller Level) + 3% processing",
    headline: "StockX Live Tiered Commission Structure Active (2% Below Standard Tier)",
    summary:
      "StockX set ongoing StockX Live livestream selling commissions at 2 percentage points below each seller's Verified Marketplace level (5%–7% depending on tier) plus standard 3% payment processing.",
  },

  // Vinted UK
  {
    id: "vinted-uk-2024",
    platformId: "vinted-uk",
    date: "2024-06-01",
    displayDate: "2024 – 2027",
    changeType: "restructure",
    previousRate: "£0 seller fee",
    newRate: "£0 seller fee + dynamic Bump / HMRC reporting",
    headline: "£0 Seller Commission Maintained Across UK Wardrobe Reselling",
    summary:
      "Vinted UK maintained 0% seller commissions (funding platform operations via buyer-paid Buyer Protection fees) while scaling dynamic Item Bumps and Wardrobe Spotlights.",
  },
  // Gumroad
  {
    id: "gumroad-2025-01",
    platformId: "gumroad",
    date: "2025-01-17",
    displayDate: "Jan 2025 – 2027",
    changeType: "increase",
    previousRate: "10% flat (processing bundled)",
    newRate: "10% + $0.50 + 2.9% + $0.30 processing (30% Discover)",
    headline: "Gumroad Unbundled Card Processing & Added $0.50 Per-Sale Fee",
    summary:
      "Gumroad shifted to 10% + $0.50 on direct links with Stripe/PayPal fees (2.9% + $0.30) deducted separately, and set Gumroad Discover marketplace referrals at 30% all-in.",
  },
  // PayPal
  {
    id: "paypal-2021-08",
    platformId: "paypal",
    date: "2021-08-02",
    displayDate: "Aug 2021 – 2027",
    changeType: "increase",
    previousRate: "2.9% + $0.30",
    newRate: "3.49% + $0.49 Checkout (2.99% + $0.49 G&S)",
    headline: "PayPal US Commercial Checkout Raised to 3.49% + $0.49",
    summary:
      "PayPal split commercial US pricing into 3.49% + $0.49 for PayPal Checkout/Invoicing and 2.99% + $0.49 for standard card/G&S transactions, plus +1.5% cross-border surcharge.",
  },
  // Faire
  {
    id: "faire-2023-05",
    platformId: "faire",
    date: "2023-05-01",
    displayDate: "May 2023 – 2027",
    changeType: "decrease",
    previousRate: "25% opening order / 15% reorder",
    newRate: "15% + $10 opening order / 15% reorder / 0% Direct",
    headline: "Faire Replaced 25% Opening Commission with 15% + $10 Flat",
    summary:
      "Faire lowered opening wholesale marketplace orders from 25% down to 15% plus a one-time $10 new-customer fee, saving brands 5%–8% on $200+ opening cases.",
  },
  // Walmart
  {
    id: "walmart-2024-05",
    platformId: "walmart",
    date: "2024-05-01",
    displayDate: "2024 – 2027",
    changeType: "decrease",
    previousRate: "15% flat apparel referral",
    newRate: "5% apparel ≤$15 · $0/mo + WFS $3.45 base",
    headline: "Walmart Expanded 5% Low-Price Apparel Tier & WFS Incentives",
    summary:
      "Walmart Marketplace retained $0 monthly account fees while offering a 5% referral tier on apparel ≤$15 and competitive $3.45 1-lb WFS fulfillment.",
  },
];

export function getFeeHistoryByPlatform(
  platformId: PlatformId
): FeeHistoryEvent[] {
  return FEE_HISTORY_EVENTS.filter((e) => e.platformId === platformId).sort(
    (a, b) => b.date.localeCompare(a.date)
  );
}

export function getAllFeeHistorySorted(): FeeHistoryEvent[] {
  return [...FEE_HISTORY_EVENTS].sort((a, b) => b.date.localeCompare(a.date));
}
