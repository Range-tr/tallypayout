export type PlatformId =
  | "tiktok-shop"
  | "etsy"
  | "amazon-fba"
  | "walmart"
  | "temu-us"
  | "whatnot"
  | "depop"
  | "ebay"
  | "poshmark"
  | "mercari"
  | "stockx"
  | "goat"
  | "grailed"
  | "reverb"
  | "tcgplayer"
  | "faire"
  | "shopify"
  | "paypal"
  | "stripe"
  | "gumroad"
  | "tiktok-shop-uk"
  | "etsy-uk"
  | "amazon-uk"
  | "depop-uk"
  | "ebay-uk"
  | "vinted-uk";

export type PlatformGroup = "flagship" | "resale" | "uk" | "payments";

export type MarketRegion = "US" | "UK";

export interface PlatformCategoryOption {
  id: string;
  label: string;
  rate: number; // percentage e.g. 6 for 6%
  note?: string;
}

export interface FeeScheduleRow {
  feeName: string;
  rateDisplay: string;
  appliesTo: string;
  notes: string;
}

export interface WorkedExample {
  title: string;
  salePrice: number;
  buyerShipping: number;
  sellerShippingCost: number;
  itemCost: number;
  summary: string;
}

export interface PlatformFaq {
  question: string;
  answer: string;
}

export interface PlatformConfig {
  id: PlatformId;
  slug: string;
  name: string;
  shortName: string;
  country: MarketRegion;
  region: string;
  currency: "USD" | "GBP";
  currencySymbol: "$" | "£";
  defaultTaxRate: number; // 7 for US checkout sales tax, 0 for UK VAT-inclusive pricing
  monogram: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  shortRateSummary: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  lastVerified: string;
  officialFeeRefLabel: string;
  chargesFeeOnSalesTax: boolean;
  chargesFeeOnShipping: boolean;
  defaultCategoryId: string;
  categories: PlatformCategoryOption[];
  feeScheduleTable: FeeScheduleRow[];
  formulaSteps: string[];
  workedExamples: WorkedExample[];
  faqs: PlatformFaq[];
  tips: string[];
}

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  "tiktok-shop": {
    id: "tiktok-shop",
    slug: "tiktok-shop-fee-calculator",
    name: "TikTok Shop (US)",
    shortName: "TikTok Shop",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "TT",
    accentBg: "bg-slate-900",
    accentText: "text-white",
    accentBorder: "border-slate-900",
    shortRateSummary: "6% referral · $0 processing",
    tagline:
      "Calculate 2027 TikTok Shop US 6% referral fees, creator affiliate commissions, shipping, and true net margin.",
    seoTitle: "TikTok Shop Fee & Profit Calculator (2027 US Rates)",
    seoDescription:
      "Free 2027 TikTok Shop US seller fee calculator. Estimate 6% referral fees, creator affiliate commissions, shipping costs, net profit, and reverse-pricing targets locally in your browser.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "TikTok Shop US Seller Center Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Most Categories (6%)",
        rate: 6,
        note: "Beauty, Apparel, Home, Health, Electronics",
      },
      {
        id: "jewelry-preowned",
        label: "Fine Jewelry & Pre-Owned (5%)",
        rate: 5,
        note: "Select fine jewelry, refurbished & pre-owned items",
      },
      {
        id: "new-seller-promo",
        label: "New Seller Promo Tier (3%)",
        rate: 3,
        note: "Temporary onboarding promotional rate where eligible",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Referral Fee (Standard)",
        rateDisplay: "6.0%",
        appliesTo: "Item price − seller discounts + buyer-paid shipping",
        notes: "Applies to most US categories; excludes customer sales tax.",
      },
      {
        feeName: "Select Jewelry / Pre-Owned",
        rateDisplay: "5.0%",
        appliesTo: "Item price − seller discounts + buyer-paid shipping",
        notes: "Reduced rate for select fine jewelry and pre-owned goods.",
      },
      {
        feeName: "Payment Processing Fee",
        rateDisplay: "Included ($0 extra)",
        appliesTo: "—",
        notes: "No standalone payment processing surcharge for US sellers.",
      },
      {
        feeName: "Creator Affiliate Commission",
        rateDisplay: "Optional (0% – 30%+)",
        appliesTo: "Item sale price (net of seller discounts)",
        notes: "Only charged when an order converts via a creator affiliate link.",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Sale Price + Buyer-Paid Shipping (sales tax is excluded).",
      "Referral Fee = Order Subtotal × Category Rate (6% for most US categories).",
      "Optional Affiliate Commission = Item Sale Price × Affiliate Rate (%).",
      "Net Profit = (Item Sale Price + Buyer-Paid Shipping) − Total Fees − Item Cost − Seller Shipping Cost.",
    ],
    workedExamples: [
      {
        title: "Organic $29.99 Beauty Product (Free Shipping)",
        salePrice: 29.99,
        buyerShipping: 0,
        sellerShippingCost: 4.5,
        itemCost: 7.5,
        summary:
          "At 6% referral fee ($1.80) with no affiliate payout, your net profit is $16.19 (54.0% margin).",
      },
      {
        title: "$35.00 Apparel Item via 15% Creator Affiliate",
        salePrice: 35,
        buyerShipping: 5.99,
        sellerShippingCost: 5.5,
        itemCost: 11,
        summary:
          "Referral fee is 6% of $40.99 ($2.46) plus 15% affiliate commission on $35 ($5.25), leaving $16.78 net profit.",
      },
    ],
    faqs: [
      {
        question: "What is the TikTok Shop US seller referral fee in 2027?",
        answer:
          "For most US categories including Beauty, Apparel, Home & Kitchen, and Electronics, the standard TikTok Shop referral fee is 6% of the item price plus buyer-paid shipping (excluding sales tax). Select fine jewelry and pre-owned categories carry a 5% rate.",
      },
      {
        question: "Does TikTok Shop charge a separate payment processing fee?",
        answer:
          "No. Unlike Etsy or Whatnot, TikTok Shop US does not add a separate 2.9% + $0.30 payment processing line item on top of its referral fee.",
      },
      {
        question: "Does TikTok Shop charge its referral fee on sales tax?",
        answer:
          "No. TikTok Shop calculates the referral fee on net item sales minus seller-funded discounts plus customer-paid shipping, excluding sales tax.",
      },
      {
        question: "How do creator affiliate commissions affect my TikTok Shop profit?",
        answer:
          "If you enroll products in Open or Target Collaboration, the affiliate commission percentage you set (commonly 10% to 20%) is deducted in addition to the 6% platform referral fee whenever an order is driven by a creator.",
      },
    ],
    tips: [
      "Always model your worst-case creator affiliate rate (10%–20%) using Reverse Pricing before opening an affiliate campaign.",
      "Offering free shipping reduces buyer checkout friction, and since TikTok's 6% applies to buyer-paid shipping anyway, rolling shipping into item price keeps the referral fee identical.",
    ],
  },

  etsy: {
    id: "etsy",
    slug: "etsy-fee-calculator",
    name: "Etsy (US)",
    shortName: "Etsy",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "ET",
    accentBg: "bg-orange-600",
    accentText: "text-white",
    accentBorder: "border-orange-600",
    shortRateSummary: "$0.20 + 6.5% + 3% + $0.25",
    tagline:
      "Calculate 2027 Etsy US listing, 6.5% transaction, 3% + $0.25 Etsy Payments, and 12%/15% Offsite Ads fees.",
    seoTitle: "Etsy Fee & Profit Calculator (2027 US Rates + Offsite Ads)",
    seoDescription:
      "Accurate 2027 Etsy US seller fee calculator. Break down $0.20 listing fees, 6.5% transaction fees, 3% + $0.25 Etsy Payments, Offsite Ads (12%/15%), and reverse pricing.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Etsy US Fees & Payments Policy",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Standard US Shop (6.5% + 3% + $0.25)",
        rate: 6.5,
        note: "Standard Etsy US transaction and Etsy Payments rates",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Listing Fee",
        rateDisplay: "$0.20",
        appliesTo: "Per listing published or auto-renewed on sale",
        notes: "Active for 4 months or renews each time an item sells.",
      },
      {
        feeName: "Transaction Fee",
        rateDisplay: "6.5%",
        appliesTo: "Item price + buyer-paid shipping + gift wrap",
        notes: "Excludes US state sales tax collected by Etsy.",
      },
      {
        feeName: "Etsy Payments Processing",
        rateDisplay: "3.0% + $0.25",
        appliesTo: "Full order total including shipping and sales tax",
        notes: "Standard US bank account processing rate.",
      },
      {
        feeName: "Offsite Ads Fee (Optional / Mandatory)",
        rateDisplay: "15% (<$10k/yr) or 12% (≥$10k/yr)",
        appliesTo: "Item price + shipping (capped at $100 per order)",
        notes: "Charged only on orders attributed to an Etsy Offsite Ad click within 30 days.",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Sale Price + Buyer-Paid Shipping.",
      "Listing Fee = $0.20 per unit sold (multiplied by renewal count if applicable).",
      "Transaction Fee = 6.5% × Order Subtotal.",
      "Etsy Payments Processing = 3.0% × (Order Subtotal + Estimated Sales Tax) + $0.25.",
      "Optional Offsite Ads Fee = min(Order Subtotal × 12% or 15%, $100).",
    ],
    workedExamples: [
      {
        title: "$35.00 Handmade Mug + $5.00 Buyer Shipping (Organic)",
        salePrice: 35,
        buyerShipping: 5,
        sellerShippingCost: 5.5,
        itemCost: 9,
        summary:
          "With 7% sales tax on $40 ($2.80), total Etsy fees are ~$4.33 ($0.20 listing + $2.60 transaction + $1.53 processing), leaving $21.17 profit.",
      },
      {
        title: "$28.00 Print-on-Demand T-Shirt via 15% Offsite Ad",
        salePrice: 28,
        buyerShipping: 4.99,
        sellerShippingCost: 4.99,
        itemCost: 13.5,
        summary:
          "Offsite Ads adds $4.95 on top of standard ~$3.65 fees, cutting net profit to ~$5.90 — highlighting why POD sellers must price for ad attribution.",
      },
    ],
    faqs: [
      {
        question: "What percentage does Etsy take per US sale in 2027?",
        answer:
          "On an organic US sale, Etsy charges $0.20 listing fee + 6.5% transaction fee (on item + shipping) + 3.0% + $0.25 payment processing (on item + shipping + sales tax). That works out to roughly 10% to 13% depending on order size.",
      },
      {
        question: "When are Etsy Offsite Ads mandatory?",
        answer:
          "Shops earning under $10,000 USD in a rolling 365-day period can opt out of Offsite Ads (or stay in at 15% per attributed order). Once a shop crosses $10,000 in 365 days, Offsite Ads become mandatory at a reduced 12% rate, capped at $100 per order.",
      },
      {
        question: "Does Etsy charge fees on shipping and sales tax?",
        answer:
          "Yes. The 6.5% transaction fee applies to item price plus buyer-paid shipping (excluding US sales tax), while the 3.0% + $0.25 Etsy Payments fee applies to the full order total including shipping and sales tax.",
      },
      {
        question: "How can I price my Etsy items to survive Offsite Ads?",
        answer:
          "Use the Reverse Pricing tab above and turn on the 12% or 15% Offsite Ads option to see the exact break-even and target-profit sale price.",
      },
    ],
    tips: [
      "Low-priced items (under $10) suffer heavily from the $0.45 combined fixed fees ($0.20 listing + $0.25 processing). Consider bundling digital or small items.",
      "Always keep a buffer of 2%–3% across all orders to average out occasional 12%–15% Offsite Ads conversions.",
    ],
  },

  whatnot: {
    id: "whatnot",
    slug: "whatnot-fee-calculator",
    name: "Whatnot (US)",
    shortName: "Whatnot",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "WN",
    accentBg: "bg-amber-500",
    accentText: "text-slate-950",
    accentBorder: "border-amber-500",
    shortRateSummary: "8% commission + 2.9% + $0.30",
    tagline:
      "Calculate 2027 Whatnot live-selling commission (8% standard / 4% coins), $1,500 cap, and 2.9% + $0.30 processing.",
    seoTitle: "Whatnot Seller Fee & Profit Calculator (2027 US Rates)",
    seoDescription:
      "Free 2027 Whatnot US seller fee calculator. Estimate 8% standard or 4% Coins commission, $1,500 high-value cap, 2.9% + $0.30 processing on total order, and net payout.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Whatnot US Seller Fee & Commission Schedule",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Standard Categories (8%)",
        rate: 8,
        note: "TCG, Sports Cards, Fashion, Toys, Sneakers, Vintage",
      },
      {
        id: "coins",
        label: "Coins & Money (4%)",
        rate: 4,
        note: "Reduced base commission for Coins & Money",
      },
      {
        id: "volume-6",
        label: "High-Volume Tier (6%)",
        rate: 6,
        note: "Illustrative discounted rolling 4-week volume tier",
      },
      {
        id: "volume-4",
        label: "Top-Volume Tier (4%)",
        rate: 4,
        note: "High rolling 4-week GMV seller tier",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Seller Commission (Standard)",
        rateDisplay: "8.0% (up to $1,500)",
        appliesTo: "Final item bid/sale price only (excludes shipping & tax)",
        notes: "Portion above $1,500 in eligible categories carries 0% commission.",
      },
      {
        feeName: "Coins & Money Commission",
        rateDisplay: "4.0% (up to $1,500)",
        appliesTo: "Final item sale price only",
        notes: "Lower baseline category rate; volume tiers can drop rates further.",
      },
      {
        feeName: "Payment Processing Fee",
        rateDisplay: "2.9% + $0.30",
        appliesTo: "Total order (item price + buyer shipping + sales tax)",
        notes: "Applies to every order, including $1 sudden-death auctions.",
      },
    ],
    formulaSteps: [
      "Seller Commission = Category Rate × min(Item Sale Price, $1,500) — shipping and tax are excluded.",
      "Total Order With Tax = Item Sale Price + Buyer-Paid Shipping + Estimated Sales Tax.",
      "Payment Processing = 2.9% × Total Order With Tax + $0.30.",
      "Net Profit = (Item Sale Price + Buyer Shipping) − Commission − Processing − Item Cost − Seller Shipping Cost.",
    ],
    workedExamples: [
      {
        title: "$25.00 Trading Card Auction (+$4.50 Buyer Shipping)",
        salePrice: 25,
        buyerShipping: 4.5,
        sellerShippingCost: 0,
        itemCost: 12,
        summary:
          "8% commission on $25 ($2.00) + 2.9% + $0.30 on ~$31.57 taxed total ($1.22) = $3.22 total fees, leaving $9.78 net profit (plus buyer pays label).",
      },
      {
        title: "$5.00 Low-Dollar Live Start (+$4.00 Buyer Shipping)",
        salePrice: 5,
        buyerShipping: 4,
        sellerShippingCost: 0,
        itemCost: 2,
        summary:
          "Because the $0.30 processing fee and 2.9% apply to shipping + tax too, total fees reach ~$0.98 (~19.6% of item price).",
      },
    ],
    faqs: [
      {
        question: "Does Whatnot charge its 8% commission on shipping?",
        answer:
          "No. Whatnot's 8% seller commission (or 4% for Coins & Money) applies only to the item's final sale price. However, the 2.9% + $0.30 payment processing fee DOES apply to the total order including buyer-paid shipping and sales tax.",
      },
      {
        question: "How does Whatnot's $1,500 commission cap work?",
        answer:
          "For eligible high-value categories (such as Comics, TCG, Toys, Coins, Jewelry, Watches, and Bags), Whatnot charges 0% commission on the portion of a single item's sale price above $1,500. Standard 2.9% + $0.30 payment processing still applies to the full order.",
      },
      {
        question: "Why do $1 starts lose money on Whatnot?",
        answer:
          "Even on a $1 sale, you pay $0.08 commission plus $0.30 fixed processing plus 2.9% of the item + buyer shipping + tax. If shipping is $4.50, fees alone eat over $0.55 of your $1 sale before supplies or inventory cost.",
      },
      {
        question: "Can high-volume sellers get lower Whatnot fees?",
        answer:
          "Yes. Whatnot's rolling 4-week tiered commission program automatically lowers commission rates for high-volume sellers (starting at $15,000+ in 4-week sales), potentially dropping as low as 3% depending on category.",
      },
    ],
    tips: [
      "Encourage bundle shipping during livestreams so buyers consolidate orders — this cuts repeated $0.30 fixed processing hits.",
      "Set minimum starting bids using our Reverse Pricing tab rather than risking $1 starts on mid-cost inventory.",
    ],
  },

  depop: {
    id: "depop",
    slug: "depop-fee-calculator",
    name: "Depop (US)",
    shortName: "Depop",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "DP",
    accentBg: "bg-red-600",
    accentText: "text-white",
    accentBorder: "border-red-600",
    shortRateSummary: "0% selling · 3.3% + $0.45",
    tagline:
      "Calculate 2027 Depop US 0% selling fee, 3.3% + $0.45 Depop Payments processing, and optional 12% Boosted Listing fee.",
    seoTitle: "Depop Fee & Profit Calculator (2027 US 0% Selling Fee)",
    seoDescription:
      "Updated 2027 Depop US fee calculator. Reflects 0% selling commission, 3.3% + $0.45 Depop Payments processing, and optional 12% Boosted Listings fee.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Depop US Selling & Boosting Fee Policy",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "US Standard (0% Selling Fee)",
        rate: 0,
        note: "0% Depop selling commission; payment processing still applies",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Depop Selling Commission (US)",
        rateDisplay: "0%",
        appliesTo: "All US listings created under current fee policy",
        notes: "The former 10% selling fee was removed for US sellers.",
      },
      {
        feeName: "Depop Payments Processing",
        rateDisplay: "3.3% + $0.45",
        appliesTo: "Total transaction (item price + buyer shipping + sales tax)",
        notes: "Charged automatically on every completed sale.",
      },
      {
        feeName: "Boosted Listing Fee (Optional)",
        rateDisplay: "12.0%",
        appliesTo: "Item sale price (+ shipping if using own shipping)",
        notes: "Only charged if the buyer clicked a Boosted tile within 28 days.",
      },
    ],
    formulaSteps: [
      "Selling Commission = $0 (0% for US sellers).",
      "Total Transaction = Item Sale Price + Buyer-Paid Shipping + Estimated Sales Tax.",
      "Depop Payments Processing = 3.3% × Total Transaction + $0.45.",
      "Optional Boosted Listing Fee = 12.0% × (Item Sale Price + Buyer-Paid Shipping) when boosted.",
    ],
    workedExamples: [
      {
        title: "$40.00 Vintage Hoodie (Organic Sale, Buyer Pays $6.99 Shipping)",
        salePrice: 40,
        buyerShipping: 6.99,
        sellerShippingCost: 0,
        itemCost: 12,
        summary:
          "With 0% selling fee, you only pay ~$2.11 in Depop Payments processing (3.3% + $0.45 on taxed total), keeping $25.89 net profit!",
      },
      {
        title: "$40.00 Vintage Hoodie via 12% Boosted Listing",
        salePrice: 40,
        buyerShipping: 6.99,
        sellerShippingCost: 0,
        itemCost: 12,
        summary:
          "Adding the 12% Boosted Listing fee (~$5.64 on $46.99) brings total fees to ~$7.75, leaving $20.25 profit.",
      },
    ],
    faqs: [
      {
        question: "Is Depop really 0% selling fees in the US in 2027?",
        answer:
          "Yes. Depop removed its 10% selling commission for US sellers. However, sellers still pay the standard Depop Payments processing fee of 3.3% + $0.45 per transaction (calculated on item price + shipping + sales tax).",
      },
      {
        question: "How much is the Depop Boosted Listing fee in 2027?",
        answer:
          "Depop charges a 12% Boosted Listing fee only when an item sells as a direct result of a buyer interacting with a boosted placement within 28 days. Organic sales remain at 0% boosting fee.",
      },
      {
        question: "Is Depop cheaper than Poshmark or Mercari for sellers?",
        answer:
          "For organic US sales, yes — significantly cheaper. Depop's ~3.3% + $0.45 processing cost beats Mercari's 10% and Poshmark's 20%. Even with Depop's optional 12% Boosted fee, total fees (~15.3%) still undercut Poshmark's 20%.",
      },
    ],
    tips: [
      "Test organic listing velocity for 7–14 days before enabling the 12% Boosted Listing fee — on Depop US, organic sales have the highest take-home margin of major resale apps.",
      "Compare Depop vs. Mercari and Poshmark side-by-side on our Compare page to decide where to cross-list high-ticket vintage items.",
    ],
  },

  ebay: {
    id: "ebay",
    slug: "ebay-fee-calculator",
    name: "eBay (US)",
    shortName: "eBay",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "EB",
    accentBg: "bg-blue-600",
    accentText: "text-white",
    accentBorder: "border-blue-600",
    shortRateSummary: "13.6% FVF + $0.30 / $0.40",
    tagline:
      "Calculate 2027 eBay US 13.6% final value fees, $0.30/$0.40 per-order fees, category rates, and Promoted Listings.",
    seoTitle: "eBay Fee & Profit Calculator (2027 US 13.6% FVF Rates)",
    seoDescription:
      "Accurate 2027 eBay US final value fee calculator. Includes 13.6% standard FVF, category rates, $0.30/$0.40 per-order fee, sales tax impact, and Promoted Listings ad rates.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "eBay US Selling Fees for Most Categories",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "most",
    categories: [
      {
        id: "most",
        label: "Most Categories (13.6%)",
        rate: 13.6,
        note: "Clothing, Electronics, Home, General Merchandise (2.35% over $7,500)",
      },
      {
        id: "books-media",
        label: "Books, Movies & Music (15.3%)",
        rate: 15.3,
        note: "Higher FVF category up to $7,500 (2.35% above)",
      },
      {
        id: "cards-coins",
        label: "Trading Cards & Coins (13.25%)",
        rate: 13.25,
        note: "Collectibles, Coins & Paper Money up to $7,500",
      },
      {
        id: "guitars",
        label: "Guitars & Basses (6.7%)",
        rate: 6.7,
        note: "Discounted musical instrument category up to $7,500",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Final Value Fee (Most Categories)",
        rateDisplay: "13.6% up to $7,500 / 2.35% above",
        appliesTo: "Total sale amount (item + shipping + handling + sales tax)",
        notes: "Standard non-store / Starter Store US rate.",
      },
      {
        feeName: "Per-Order Fixed Fee",
        rateDisplay: "$0.30 (≤$10) / $0.40 (>$10)",
        appliesTo: "Per order based on total amount of the sale",
        notes: "Automatically steps up to $0.40 once the taxed order exceeds $10.",
      },
      {
        feeName: "Promoted Listings (Optional)",
        rateDisplay: "Custom Ad Rate (e.g. 2% – 15%)",
        appliesTo: "Total sale amount (including shipping & sales tax)",
        notes: "Charged on attributed promoted sales.",
      },
    ],
    formulaSteps: [
      "Total Sale Amount = Item Price + Buyer-Paid Shipping + Estimated Sales Tax.",
      "Final Value Fee = Category Rate (13.6%) × min(Total Sale Amount, $7,500) + 2.35% × max(Total Sale Amount − $7,500, 0).",
      "Per-Order Fee = $0.30 if Total Sale Amount ≤ $10.00, else $0.40.",
      "Optional Promoted Listings Fee = Ad Rate (%) × Total Sale Amount.",
    ],
    workedExamples: [
      {
        title: "$50.00 Sneakers + $10.00 Shipping (Most Categories, 7% Tax)",
        salePrice: 50,
        buyerShipping: 10,
        sellerShippingCost: 9.25,
        itemCost: 20,
        summary:
          "Total taxed sale is $64.20. FVF is 13.6% ($8.73) + $0.40 per-order fee = $9.13 total fees, yielding $21.62 net profit.",
      },
      {
        title: "$12.00 Paperback Book (Free Shipping, 15.3% Category)",
        salePrice: 12,
        buyerShipping: 0,
        sellerShippingCost: 4.63,
        itemCost: 1.5,
        summary:
          "With 7% tax ($0.84), taxed total is $12.84. Fees are $1.96 + $0.40 = $2.36, leaving $3.51 net profit.",
      },
    ],
    faqs: [
      {
        question: "What is eBay's final value fee for most categories in 2027?",
        answer:
          "For most US categories without a Basic or higher eBay Store, eBay charges 13.6% on the total sale amount up to $7,500 (and 2.35% on the portion above $7,500), plus a per-order fee of $0.30 for orders $10 or less or $0.40 for orders over $10.",
      },
      {
        question: "Does eBay charge final value fees on sales tax and shipping?",
        answer:
          "Yes. eBay calculates its Final Value Fee percentage (and Promoted Listings ad rate) on the entire 'total amount of the sale,' which includes the item price, buyer-paid shipping, handling fees, and buyer sales tax.",
      },
      {
        question: "Why does the per-order fee jump from $0.30 to $0.40?",
        answer:
          "eBay charges $0.30 per order when the total sale amount (including shipping and tax) is $10.00 or less, and $0.40 per order when the total exceeds $10.00.",
      },
      {
        question: "Do I pay a separate payment processing fee on eBay?",
        answer:
          "No. Under eBay Managed Payments, payment processing is bundled into the Final Value Fee and per-order fee.",
      },
    ],
    tips: [
      "Remember that eBay charges 13.6% on sales tax too — on a $100 item in a 9% sales tax state, that adds ~$1.22 in extra fee compared to ignoring tax.",
      "Be conservative with Promoted Listings: a 5% ad rate applies to the full taxed + shipped order, effectively raising your fee rate above 18.6%.",
    ],
  },

  poshmark: {
    id: "poshmark",
    slug: "poshmark-fee-calculator",
    name: "Poshmark (US)",
    shortName: "Poshmark",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "PM",
    accentBg: "bg-rose-800",
    accentText: "text-white",
    accentBorder: "border-rose-800",
    shortRateSummary: "$2.95 (<$15) · 20% ($15+)",
    tagline:
      "Calculate 2027 Poshmark US flat $2.95 (<$15) or 20% (≥$15) commission, shipping discounts, and net payout.",
    seoTitle: "Poshmark Fee & Profit Calculator (2027 US 20% / $2.95 Rates)",
    seoDescription:
      "Simple, accurate 2027 Poshmark US fee calculator. Handles the $2.95 flat fee under $15, 20% commission at $15+, seller shipping discounts, and reverse pricing.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Poshmark US Selling Fee Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "US Standard ($2.95 under $15 / 20% at $15+)",
        rate: 20,
        note: "Flat $2.95 under $15; 20% of item price for $15 and above",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Sales Under $15",
        rateDisplay: "$2.95 flat",
        appliesTo: "Item sale price only",
        notes: "No listing fee and no separate payment processing fee.",
      },
      {
        feeName: "Sales $15 and Over",
        rateDisplay: "20.0%",
        appliesTo: "Item sale price only",
        notes: "You keep 80% of the item sale price; shipping & tax excluded.",
      },
      {
        feeName: "Seller Shipping Discount (Optional)",
        rateDisplay: "$0, $2.00, $3.00, or Full Label",
        appliesTo: "Deducted from seller earnings when offered",
        notes: "Optional when sending Offers to Likers.",
      },
    ],
    formulaSteps: [
      "If Item Sale Price < $15.00: Poshmark Fee = $2.95 flat.",
      "If Item Sale Price ≥ $15.00: Poshmark Fee = 20% × Item Sale Price.",
      "Buyer shipping and sales tax do NOT increase your Poshmark commission.",
      "Net Profit = Item Sale Price − Poshmark Fee − Optional Shipping Discount − Item Cost.",
    ],
    workedExamples: [
      {
        title: "$45.00 Dress Sold at Full Asking Price",
        salePrice: 45,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 14,
        summary:
          "20% commission is $9.00. Buyer pays the USPS label directly, leaving you $36.00 payout and $22.00 net profit.",
      },
      {
        title: "$12.00 Top (Under $15 Flat-Fee Tier)",
        salePrice: 12,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 3,
        summary:
          "Poshmark takes the $2.95 flat fee (24.6% effective rate), leaving $9.05 payout and $6.05 net profit.",
      },
    ],
    faqs: [
      {
        question: "What are Poshmark's seller fees in 2027?",
        answer:
          "Poshmark US charges a flat $2.95 fee for sales under $15, and a 20% commission for sales of $15 or more. There are no listing fees or separate payment processing fees.",
      },
      {
        question: "Does Poshmark take 20% of shipping or sales tax?",
        answer:
          "No. Poshmark's fee is calculated strictly on the item's final sale price. Buyer-paid shipping and sales tax do not add to your commission.",
      },
      {
        question: "How do Offers to Likers shipping discounts work?",
        answer:
          "When you send an Offer to Likers with a discounted shipping offer (such as $2.00 or $3.00 off), that subsidy is deducted directly from your net payout after the 20% fee.",
      },
    ],
    tips: [
      "Avoid pricing items at $14.99 vs. $15.00 blindly: at $14.99 you pay $2.95 (net $12.04), whereas at $15.00 you pay $3.00 (net $12.00) — a tiny cliff!",
      "Bundle low-dollar items under $15 so buyers pay one shipping fee and you avoid repeated 25%–35% effective flat fees.",
    ],
  },

  mercari: {
    id: "mercari",
    slug: "mercari-fee-calculator",
    name: "Mercari (US)",
    shortName: "Mercari",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "MC",
    accentBg: "bg-indigo-600",
    accentText: "text-white",
    accentBorder: "border-indigo-600",
    shortRateSummary: "Flat 10% · $0 processing",
    tagline:
      "Calculate 2027 Mercari US flat 10% selling fee (zero separate payment processing fee) and optional Instant Pay.",
    seoTitle: "Mercari Fee & Profit Calculator (2027 US Flat 10% Fee)",
    seoDescription:
      "Updated 2027 Mercari US seller fee calculator. Computes the flat 10% selling fee on item + buyer shipping, $0 payment processing fee, and optional $3 Instant Pay.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Mercari US Seller Fee Structure",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "US Standard (Flat 10% Selling Fee)",
        rate: 10,
        note: "10% on item price + buyer-paid shipping; $0 payment processing",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Mercari Selling Fee",
        rateDisplay: "10.0% flat",
        appliesTo: "Item sale price + buyer-paid shipping",
        notes: "Excludes sales tax and buyer's 3.6% Buyer Protection fee.",
      },
      {
        feeName: "Payment Processing Fee",
        rateDisplay: "$0 (Eliminated)",
        appliesTo: "—",
        notes: "Mercari no longer charges sellers a separate 2.9% + $0.50 processing fee.",
      },
      {
        feeName: "Direct Deposit (ACH) / Instant Pay",
        rateDisplay: "$0 ACH / $3.00 Instant Pay",
        appliesTo: "Per payout withdrawal",
        notes: "Standard ACH bank transfers are free (up to once per day).",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Sale Price + Buyer-Paid Shipping (sales tax excluded).",
      "Mercari Selling Fee = 10% × Order Subtotal.",
      "Payment Processing Fee = $0 (none for US sellers).",
      "Optional Instant Pay Fee = $3.00 if withdrawing immediately (ACH is $0).",
    ],
    workedExamples: [
      {
        title: "$50.00 Electronics Item + $7.99 Buyer Shipping",
        salePrice: 50,
        buyerShipping: 7.99,
        sellerShippingCost: 0,
        itemCost: 22,
        summary:
          "10% fee on $57.99 is $5.80 (with $0 payment processing fee), leaving $44.20 after shipping pass-through and $22.20 net profit.",
      },
      {
        title: "$30.00 Collectible (Free Shipping, $5.00 Seller Label)",
        salePrice: 30,
        buyerShipping: 0,
        sellerShippingCost: 5,
        itemCost: 10,
        summary:
          "10% fee on $30.00 is $3.00. After $5.00 label and $10.00 COGS, your net profit is $12.00 (40.0% margin).",
      },
    ],
    faqs: [
      {
        question: "What is Mercari's US seller fee in 2027?",
        answer:
          "Mercari US charges sellers a flat 10% selling fee calculated on the item price plus buyer-paid shipping. There is no separate payment processing fee for sellers.",
      },
      {
        question: "Does Mercari still charge sellers 2.9% + $0.50 payment processing?",
        answer:
          "No. Mercari permanently removed the standalone seller payment processing fee. Buyers pay a separate 3.6% Buyer Protection fee at checkout.",
      },
      {
        question: "Does Mercari charge a fee on free shipping?",
        answer:
          "If you offer free shipping (paying for the shipping label yourself), the 10% fee applies only to the item sale price — not to the label you purchase separately. However, if you raise your item price to cover shipping, the 10% applies to that higher item price.",
      },
      {
        question: "Is withdrawing money from Mercari free?",
        answer:
          "Standard ACH direct deposit to your bank account is free (limited to once per day). Instant Pay to a debit card costs $3.00 per transfer.",
      },
    ],
    tips: [
      "Use free ACH Direct Deposit instead of $3.00 Instant Pay — on a $30 order, Instant Pay alone eats an extra 10% margin!",
      "Keep buyer-paid shipping accurate by weighing packages beforehand so you never get hit with carrier dimensional adjustments.",
    ],
  },

  shopify: {
    id: "shopify",
    slug: "shopify-fee-calculator",
    name: "Shopify (US)",
    shortName: "Shopify",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "SH",
    accentBg: "bg-emerald-600",
    accentText: "text-white",
    accentBorder: "border-emerald-600",
    shortRateSummary: "2.5% – 2.9% + $0.30",
    tagline:
      "Calculate 2027 Shopify Payments US rates (Basic 2.9%, Grow 2.7%, Advanced 2.5% + $0.30), Premium cards, and 3rd-party fees.",
    seoTitle: "Shopify Fee & Profit Calculator (2027 US Basic, Grow & Advanced)",
    seoDescription:
      "Accurate 2027 Shopify US processing fee calculator. Compare Basic (2.9%), Grow (2.7%), and Advanced (2.5%) + $0.30 rates, premium/Amex cards, international cards, and 3rd-party gateway fees.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Shopify US Pricing & Payments Rates",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "basic",
    categories: [
      {
        id: "basic",
        label: "Basic Plan (2.9% + $0.30)",
        rate: 2.9,
        note: "3.5% + $0.30 for Premium/Amex cards; 2.0% if 3rd-party gateway",
      },
      {
        id: "grow",
        label: "Grow Plan (2.7% + $0.30)",
        rate: 2.7,
        note: "Formerly Shopify plan; 3.3% Premium/Amex; 1.0% if 3rd-party gateway",
      },
      {
        id: "advanced",
        label: "Advanced Plan (2.5% + $0.30)",
        rate: 2.5,
        note: "3.1% Premium/Amex; 0.6% if 3rd-party gateway",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Basic Plan — Standard Card",
        rateDisplay: "2.9% + $0.30",
        appliesTo: "Total checkout amount (item + shipping + tax)",
        notes: "Domestic consumer Visa, Mastercard, Discover.",
      },
      {
        feeName: "Grow Plan — Standard Card",
        rateDisplay: "2.7% + $0.30",
        appliesTo: "Total checkout amount (item + shipping + tax)",
        notes: "Formerly named the 'Shopify' plan.",
      },
      {
        feeName: "Advanced Plan — Standard Card",
        rateDisplay: "2.5% + $0.30",
        appliesTo: "Total checkout amount (item + shipping + tax)",
        notes: "Best per-order rate for high-volume DTC stores.",
      },
      {
        feeName: "Premium / Amex / International Add-Ons",
        rateDisplay: "+0.6% (Premium/Amex) / +1.0% (Intl)",
        appliesTo: "Total checkout amount",
        notes: "Applies to domestic commercial/Amex or non-US issued cards.",
      },
      {
        feeName: "Third-Party Payment Provider Fee",
        rateDisplay: "2.0% (Basic) / 1.0% (Grow) / 0.6% (Adv)",
        appliesTo: "Order subtotal",
        notes: "Charged ONLY if you do not use Shopify Payments.",
      },
    ],
    formulaSteps: [
      "Total Checkout = Item Sale Price + Buyer-Paid Shipping + Estimated Sales Tax.",
      "Card Rate = Plan Standard Rate (2.9% / 2.7% / 2.5%) + 0.6% (if Premium/Amex) + 1.0% (if International).",
      "Processing Fee = Card Rate × Total Checkout + $0.30.",
      "Optional Third-Party Gateway Fee = (2.0% / 1.0% / 0.6%) × (Item Price + Buyer Shipping).",
    ],
    workedExamples: [
      {
        title: "$65.00 DTC Product on Basic Plan (Free Shipping, Standard Card)",
        salePrice: 65,
        buyerShipping: 0,
        sellerShippingCost: 6.2,
        itemCost: 18,
        summary:
          "With 7% sales tax ($4.55), processing is 2.9% of $69.55 + $0.30 = $2.32. Net profit before ad spend & monthly subscription is $38.48 (59.2%).",
      },
      {
        title: "$120.00 Order on Grow Plan (Amex / Premium Card)",
        salePrice: 120,
        buyerShipping: 8,
        sellerShippingCost: 8,
        itemCost: 38,
        summary:
          "Grow Premium rate is 3.3% + $0.30 on ~$136.96 taxed total = $4.82, leaving $77.18 net profit before marketing.",
      },
    ],
    faqs: [
      {
        question: "What are Shopify Payments online card rates in 2027?",
        answer:
          "For US stores using Shopify Payments, standard domestic online card rates are 2.9% + $0.30 on Basic, 2.7% + $0.30 on Grow (formerly Shopify), and 2.5% + $0.30 on Advanced. Premium and American Express domestic cards add 0.6% (3.5%, 3.3%, and 3.1% + $0.30).",
      },
      {
        question: "Does Shopify charge a marketplace referral commission?",
        answer:
          "No. Because Shopify is your own standalone storefront rather than a marketplace, you pay $0 referral commission per order when using Shopify Payments — only the payment processing rate plus your fixed monthly plan subscription and your own traffic/ad costs.",
      },
      {
        question: "When should I upgrade from Basic to the Grow plan?",
        answer:
          "Because Grow saves 0.20% per transaction over Basic, you can calculate the exact break-even monthly GMV by dividing the monthly plan price difference by 0.002 (for example, an $80/month difference breaks even around $40,000/month in sales).",
      },
    ],
    tips: [
      "Shopify has the lowest per-order fees of any major platform (~3%), but remember to factor your customer acquisition cost (CAC / Meta & Google ads) into your unit economics.",
      "Always enable Shopify Payments whenever eligible to avoid the extra 0.6%–2.0% third-party transaction surcharge.",
    ],
  },

  /* ==================== UNITED KINGDOM (GBP £) PLATFORMS ==================== */

  "tiktok-shop-uk": {
    id: "tiktok-shop-uk",
    slug: "tiktok-shop-uk-fee-calculator",
    name: "TikTok Shop (UK)",
    shortName: "TikTok Shop UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "TK",
    accentBg: "bg-slate-800",
    accentText: "text-white",
    accentBorder: "border-slate-800",
    shortRateSummary: "9% UK commission (VAT incl.)",
    tagline:
      "Calculate 2027 TikTok Shop UK 9% commission (VAT-inclusive), 5% electronics tier, creator affiliate fees, and net GBP profit.",
    seoTitle: "TikTok Shop UK Fee & Profit Calculator (2027 GBP 9% Rates)",
    seoDescription:
      "Free 2027 TikTok Shop UK seller fee calculator in GBP (£). Calculate the 9% standard commission, 5% select electronics tier, creator affiliate payouts, and reverse pricing.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "TikTok Shop UK Commission Rate Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard-uk",
    categories: [
      {
        id: "standard-uk",
        label: "Most UK Categories (9% VAT-incl.)",
        rate: 9,
        note: "Beauty, Fashion, Home, Health, Accessories",
      },
      {
        id: "electronics-uk",
        label: "Select Electronics / Special Tier (5%)",
        rate: 5,
        note: "Reduced UK commission tier on select electronics categories",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "UK Platform Commission (Standard)",
        rateDisplay: "9.0% (VAT incl.)",
        appliesTo: "Item price − seller discounts + customer-paid postage",
        notes: "Standard UK TikTok Shop commission rate across most categories.",
      },
      {
        feeName: "Select Electronics / Special Tier",
        rateDisplay: "5.0%",
        appliesTo: "Item price + customer-paid postage",
        notes: "Applies to select eligible electronics sub-categories.",
      },
      {
        feeName: "Creator Affiliate Commission",
        rateDisplay: "Optional (0% – 30%+)",
        appliesTo: "Net item sale price",
        notes: "Charged only on creator-attributed affiliate sales.",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Price (£, VAT-inclusive) + Buyer-Paid Postage.",
      "TikTok Shop UK Commission = Order Subtotal × 9% (or 5% for eligible electronics).",
      "Optional Affiliate Commission = Item Price × Affiliate Rate (%).",
      "Net Profit (£) = Order Subtotal − Total Fees − Item COGS − Seller Postage Cost.",
    ],
    workedExamples: [
      {
        title: "£24.99 Skincare Bundle (Free UK Postage, Organic)",
        salePrice: 24.99,
        buyerShipping: 0,
        sellerShippingCost: 3.2,
        itemCost: 6.5,
        summary:
          "At 9% UK commission (£2.25), your take-home profit before VAT accounting is £13.04 (52.2% margin).",
      },
      {
        title: "£32.00 Hoodie via 15% UK Creator Affiliate",
        salePrice: 32,
        buyerShipping: 3.99,
        sellerShippingCost: 3.99,
        itemCost: 10,
        summary:
          "9% commission on £35.99 (£3.24) + 15% affiliate on £32 (£4.80) = £8.04 total fees, leaving £13.96 profit.",
      },
    ],
    faqs: [
      {
        question: "What is the TikTok Shop UK seller commission in 2027?",
        answer:
          "TikTok Shop UK charges a standard 9% commission (inclusive of VAT) on most product categories, calculated on the item price plus buyer-paid postage. Select electronics sub-categories carry a reduced 5% rate.",
      },
      {
        question: "Why is TikTok Shop UK 9% while TikTok Shop US is 6%?",
        answer:
          "TikTok Shop sets regional fee cards independently. UK retail prices are VAT-inclusive and TikTok Shop UK's standard commission rate moved from 5% to 9% across most categories.",
      },
      {
        question: "Does TikTok Shop UK charge commission on postage?",
        answer:
          "Yes. The 9% commission applies to the total customer order payment including buyer-paid shipping/postage.",
      },
    ],
    tips: [
      "Remember that UK retail prices include 20% VAT if you are VAT-registered — factor your net VAT liability into your item cost or target margin.",
      "With a 9% base commission in the UK, keep Open Collaboration affiliate rates around 10%–12% unless your gross margin exceeds 70%.",
    ],
  },

  "etsy-uk": {
    id: "etsy-uk",
    slug: "etsy-uk-fee-calculator",
    name: "Etsy (UK)",
    shortName: "Etsy UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "EU",
    accentBg: "bg-orange-700",
    accentText: "text-white",
    accentBorder: "border-orange-700",
    shortRateSummary: "6.5% + 4% + £0.20 + 0.48% reg.",
    tagline:
      "Calculate 2027 Etsy UK fees in GBP (£): £0.16 listing, 6.5% transaction, 4% + £0.20 Etsy Payments, 0.48% UK Regulatory Fee, and Offsite Ads.",
    seoTitle: "Etsy UK Fee & Profit Calculator (2027 GBP + 0.48% Regulatory Fee)",
    seoDescription:
      "Accurate 2027 Etsy UK seller fee calculator in GBP (£). Includes £0.16 listing fee, 6.5% transaction fee, 4% + £0.20 UK Etsy Payments, 0.48% UK Regulatory Operating Fee, and Offsite Ads.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Etsy UK Fees, Payments & Regulatory Operating Fee Policy",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Standard UK Shop (6.5% + 4% + £0.20 + 0.48%)",
        rate: 6.5,
        note: "Includes UK Etsy Payments and 0.48% UK Regulatory Operating Fee",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Listing Fee",
        rateDisplay: "~£0.16 ($0.20 USD)",
        appliesTo: "Per listing published or auto-renewed on sale",
        notes: "Billed in USD ($0.20); varies slightly with daily GBP/USD FX rate.",
      },
      {
        feeName: "Transaction Fee",
        rateDisplay: "6.5%",
        appliesTo: "Item price + buyer-paid postage + gift wrap",
        notes: "Standard global Etsy transaction commission.",
      },
      {
        feeName: "Etsy Payments Processing (UK)",
        rateDisplay: "4.0% + £0.20",
        appliesTo: "Total order amount paid by buyer",
        notes: "UK bank account Etsy Payments rate.",
      },
      {
        feeName: "UK Regulatory Operating Fee",
        rateDisplay: "0.48%",
        appliesTo: "Item price + postage + gift wrap",
        notes: "Mandatory UK digital services compliance fee.",
      },
      {
        feeName: "Offsite Ads / Currency Conversion",
        rateDisplay: "12% or 15% (Offsite) / 2.5% (FX)",
        appliesTo: "Order subtotal",
        notes: "Offsite Ads capped at ~$100 USD (~£80); 2.5% FX only if listing in non-GBP.",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Price (£) + Buyer-Paid Postage.",
      "Listing Fee = £0.16 × Renewal Units (~$0.20 USD equivalent).",
      "Transaction Fee = 6.5% × Order Subtotal.",
      "UK Etsy Payments = 4.0% × Total Order + £0.20.",
      "UK Regulatory Operating Fee = 0.48% × Order Subtotal (plus optional 12%/15% Offsite Ads & 2.5% FX fee).",
    ],
    workedExamples: [
      {
        title: "£28.00 Personalised Print + £3.50 Royal Mail Postage (Organic)",
        salePrice: 28,
        buyerShipping: 3.5,
        sellerShippingCost: 3.35,
        itemCost: 6,
        summary:
          "Total UK Etsy fees come to ~£3.82 (£0.16 listing + £2.05 transaction + £1.46 payments + £0.15 regulatory fee), leaving £18.33 profit.",
      },
      {
        title: "£22.00 Handmade Candle via 15% Offsite Ad",
        salePrice: 22,
        buyerShipping: 3.95,
        sellerShippingCost: 3.95,
        itemCost: 7.5,
        summary:
          "Adding 15% Offsite Ads (£3.89) pushes total Etsy fees to ~£7.10 (~27.4% of total order), leaving £7.40 profit.",
      },
    ],
    faqs: [
      {
        question: "What are the total Etsy UK seller fees in 2027?",
        answer:
          "On a standard organic UK sale, Etsy charges ~£0.16 listing fee ($0.20 USD) + 6.5% transaction fee + 4.0% + £0.20 UK Etsy Payments processing + 0.48% UK Regulatory Operating Fee. Combined organic fees typically sit around 12%–14%.",
      },
      {
        question: "What is Etsy's UK Regulatory Operating Fee?",
        answer:
          "Etsy charges UK sellers a 0.48% Regulatory Operating Fee on the item price and postage to cover UK Digital Services Tax and local compliance costs.",
      },
      {
        question: "How do I avoid Etsy's 2.5% currency conversion fee in the UK?",
        answer:
          "Set your Etsy shop listing currency to British Pounds (GBP) so it matches your UK bank account currency. The 2.5% FX fee only triggers when listing currency and bank payout currency differ.",
      },
    ],
    tips: [
      "Remember that UK Etsy sellers pay 10.98% + £0.36 in organic percentage/fixed fees BEFORE Offsite Ads — slightly higher than US sellers (~9.5% + $0.45) due to the 4% UK payment rate and 0.48% regulatory fee.",
      "List in GBP to avoid losing an unnecessary 2.5% on currency conversion.",
    ],
  },

  "depop-uk": {
    id: "depop-uk",
    slug: "depop-uk-fee-calculator",
    name: "Depop (UK)",
    shortName: "Depop UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "DU",
    accentBg: "bg-red-700",
    accentText: "text-white",
    accentBorder: "border-red-700",
    shortRateSummary: "0% selling · 2.9% + £0.30",
    tagline:
      "Calculate 2027 Depop UK 0% selling fee, 2.9% + £0.30 Depop Payments processing, and optional 12% Boosted Listing fee.",
    seoTitle: "Depop UK Fee & Profit Calculator (2027 GBP 0% Selling Fee)",
    seoDescription:
      "Updated 2027 Depop UK seller fee calculator in GBP (£). Reflects 0% selling commission, 2.9% + £0.30 UK Depop Payments fee, and optional 12% Boosted Listings.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Depop UK Zero Selling Fee & Payments Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "UK Standard (0% Selling Fee)",
        rate: 0,
        note: "0% Depop UK selling commission; 2.9% + £0.30 processing applies",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Depop UK Selling Commission",
        rateDisplay: "0%",
        appliesTo: "All eligible UK listings",
        notes: "Buyers pay a separate Marketplace Fee at checkout; seller keeps 100% before payment processing.",
      },
      {
        feeName: "Depop Payments Processing (UK)",
        rateDisplay: "2.9% + £0.30",
        appliesTo: "Item price + buyer-paid postage",
        notes: "Lower than US processing rate (3.3% + $0.45).",
      },
      {
        feeName: "Boosted Listing Fee (Optional)",
        rateDisplay: "12.0%",
        appliesTo: "Item price (+ postage if not using Depop shipping)",
        notes: "Only charged when a sale is attributed to a Boosted click.",
      },
    ],
    formulaSteps: [
      "Depop UK Selling Fee = £0.00 (0%).",
      "Depop Payments Processing = 2.9% × (Item Price + Buyer Postage) + £0.30.",
      "Optional Boosted Listing Fee = 12.0% × (Item Price + Buyer Postage).",
      "Net Profit (£) = (Item Price + Buyer Postage) − Total Fees − Item Cost − Seller Postage Cost.",
    ],
    workedExamples: [
      {
        title: "£30.00 Vintage Jacket (Organic UK Sale, £3.50 Buyer Postage)",
        salePrice: 30,
        buyerShipping: 3.5,
        sellerShippingCost: 0,
        itemCost: 9,
        summary:
          "At 0% selling fee, you pay just £1.27 in UK payment processing (2.9% + £0.30), keeping £19.73 net profit!",
      },
      {
        title: "£30.00 Vintage Jacket via 12% Boosted Listing",
        salePrice: 30,
        buyerShipping: 3.5,
        sellerShippingCost: 0,
        itemCost: 9,
        summary:
          "12% Boosted fee (£4.02) + £1.27 processing = £5.29 total fees, leaving £15.71 profit.",
      },
    ],
    faqs: [
      {
        question: "Does Depop UK charge selling fees in 2027?",
        answer:
          "No. Depop UK charges 0% selling commission for UK sellers. You only pay the standard Depop Payments processing fee of 2.9% + £0.30 per order (and 12% only if the item sells via an optional Boosted Listing).",
      },
      {
        question: "Why is Depop UK processing 2.9% + £0.30 instead of 3.3% + $0.45?",
        answer:
          "UK domestic card processing interchange rates are lower than US rates, so Depop UK charges 2.9% + £0.30 compared to 3.3% + $0.45 in the United States.",
      },
    ],
    tips: [
      "Depop UK's 2.9% + £0.30 organic fee is one of the cheapest seller fee structures in the UK fashion resale market — only enable 12% Boost on slow-moving stock.",
    ],
  },

  "ebay-uk": {
    id: "ebay-uk",
    slug: "ebay-uk-fee-calculator",
    name: "eBay (UK)",
    shortName: "eBay UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "EK",
    accentBg: "bg-blue-700",
    accentText: "text-white",
    accentBorder: "border-blue-700",
    shortRateSummary: "0% Private · 12.9% Business",
    tagline:
      "Calculate 2027 eBay UK Private Seller (0% FVF!) vs. Business Seller fees (category FVF + £0.30/£0.40 + 0.35% Regulatory Fee).",
    seoTitle: "eBay UK Fee Calculator (2027 Private 0% vs. Business Seller)",
    seoDescription:
      "Accurate 2027 eBay UK seller fee calculator in GBP (£). Compare 0% Private Seller fees against Business Seller FVF, £0.30/£0.40 per-order fee, 0.35% UK Regulatory Fee, and Promoted Listings.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "eBay UK Private & Business Seller Fee Schedules",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "business-standard",
    categories: [
      {
        id: "private-free",
        label: "UK Private Seller (0% Free Selling)",
        rate: 0,
        note: "£0 FVF & £0 Regulatory Fee for UK private sellers (excl. Motors)",
      },
      {
        id: "business-standard",
        label: "Business Seller — Most Categories (12.9%)",
        rate: 12.9,
        note: "Plus £0.30/£0.40 per order + 0.35% UK Regulatory Operating Fee",
      },
      {
        id: "business-fashion",
        label: "Business Seller — Clothes & Shoes (11.9%)",
        rate: 11.9,
        note: "Plus £0.30/£0.40 per order + 0.35% UK Regulatory Operating Fee",
      },
      {
        id: "business-electronics",
        label: "Business Seller — Consumer Electronics (9.9%)",
        rate: 9.9,
        note: "Plus £0.30/£0.40 per order + 0.35% UK Regulatory Operating Fee",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "UK Private Seller FVF (Non-Motors)",
        rateDisplay: "0% (£0.00)",
        appliesTo: "Up to 300 free listings/month",
        notes: "Private sellers pay £0 Final Value Fee and £0 Regulatory Fee on standard domestic sales.",
      },
      {
        feeName: "Business Seller Final Value Fee",
        rateDisplay: "6.9% – 14.9% (typical 9.9%–12.9%)",
        appliesTo: "Total sale amount (item price + postage)",
        notes: "Varies by category; model common tiers with the dropdown above.",
      },
      {
        feeName: "Business Seller Per-Order Fee",
        rateDisplay: "£0.30 (≤£10) / £0.40 (>£10)",
        appliesTo: "Per business order",
        notes: "Not charged on standard £0 UK private seller sales.",
      },
      {
        feeName: "Business Regulatory Operating Fee",
        rateDisplay: "0.35%",
        appliesTo: "Total sale amount (item + postage)",
        notes: "Applies to UK business seller accounts.",
      },
    ],
    formulaSteps: [
      "UK Private Seller (Non-Motors): FVF = £0, Per-Order Fee = £0, Regulatory Fee = £0 (only optional Promoted Listings if enabled).",
      "UK Business Seller: FVF = Category Rate × (Item Price + Buyer Postage).",
      "Business Per-Order Fee = £0.30 (orders ≤ £10) or £0.40 (orders > £10).",
      "Business Regulatory Operating Fee = 0.35% × (Item Price + Buyer Postage).",
    ],
    workedExamples: [
      {
        title: "£40.00 Trainers Sold as UK Private Seller (+£4.00 Postage)",
        salePrice: 40,
        buyerShipping: 4,
        sellerShippingCost: 3.95,
        itemCost: 15,
        summary:
          "Under eBay UK's 0% private selling policy, platform fees are £0.00 — leaving £25.05 net profit!",
      },
      {
        title: "£40.00 Item Sold as UK Business Seller (12.9% Category)",
        salePrice: 40,
        buyerShipping: 4,
        sellerShippingCost: 3.95,
        itemCost: 15,
        summary:
          "12.9% FVF (£5.68) + £0.40 order fee + 0.35% regulatory fee (£0.15) = £6.23 total fees, leaving £18.82 profit.",
      },
    ],
    faqs: [
      {
        question: "Is selling on eBay UK really free for private sellers in 2027?",
        answer:
          "Yes. UK-based private sellers pay £0 Final Value Fees and £0 Regulatory Operating Fees across nearly all categories (excluding Motors) with 300 free listings per month. Optional upgrades or Promoted Listings still cost extra.",
      },
      {
        question: "What fees do eBay UK business sellers pay in 2027?",
        answer:
          "UK business sellers pay a category-based Final Value Fee (commonly 9.9%–12.9%), plus a fixed per-order fee (£0.30 for orders up to £10, £0.40 over £10), plus a 0.35% Regulatory Operating Fee on the total sale including postage.",
      },
      {
        question: "When must I register as an eBay UK Business Seller?",
        answer:
          "If you buy or manufacture goods specifically to resell for profit rather than clearing personal second-hand items, eBay UK and HMRC guidelines require a Business Seller account.",
      },
    ],
    tips: [
      "Switch the Account / Category dropdown between 'UK Private Seller (0%)' and 'Business Seller' to immediately quantify the margin shift before scaling a side hustle into a registered UK business account.",
    ],
  },

  "amazon-fba": {
    id: "amazon-fba",
    slug: "amazon-fba-fee-calculator",
    name: "Amazon FBA (US)",
    shortName: "Amazon FBA",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "AZ",
    accentBg: "bg-amber-600",
    accentText: "text-white",
    accentBorder: "border-amber-600",
    shortRateSummary: "15% referral + FBA fulfillment",
    tagline:
      "Calculate 2027 Amazon US referral fees, Standard-Size FBA fulfillment tiers, PPC ad spend, and reverse-pricing targets.",
    seoTitle: "Amazon FBA Fee & Profit Calculator (2027 US Rates)",
    seoDescription:
      "Free 2027 Amazon FBA US seller fee calculator. Estimate 15% referral fees, Standard-Size FBA pick-and-pack tiers, 3.5% fuel surcharge, PPC spend, net margin, and Break-Even ROAS.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Amazon US Seller Central 2027 FBA & Referral Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Most Categories — Home, Kitchen, Toys (15%)",
        rate: 15,
        note: "$0.30 minimum referral fee",
      },
      {
        id: "electronics",
        label: "Consumer Electronics & Computers (8%)",
        rate: 8,
        note: "Lower 8% referral rate",
      },
      {
        id: "apparel",
        label: "Clothing & Accessories (17%)",
        rate: 17,
        note: "Standard apparel tier ($20+)",
      },
      {
        id: "beauty-low",
        label: "Beauty / Health ≤ $10 (8%)",
        rate: 8,
        note: "Low-price referral bracket",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Referral Fee",
        rateDisplay: "8% – 17% (15% typical)",
        appliesTo: "Item price + buyer shipping (excl. sales tax)",
        notes: "Subject to a $0.30 minimum referral fee per unit.",
      },
      {
        feeName: "FBA Fulfillment Fee (Standard Size)",
        rateDisplay: "$3.70 – $6.87 / unit",
        appliesTo: "Per shipped FBA unit (size & weight tier)",
        notes:
          "Small Standard (≤1 lb) ~$3.70; Large Standard ≤1 lb ~$4.77; 1–2 lb ~$6.22; 2–3 lb ~$6.87. Switch to FBM for $0 FBA fee.",
      },
      {
        feeName: "2027 Fuel / Peak Adjustment (Optional)",
        rateDisplay: "+3.5% fuel / Peak window",
        appliesTo: "Base FBA fulfillment fee",
        notes:
          "Toggle on to include 2027 logistics surcharge and Oct–Jan holiday peak buffer.",
      },
      {
        feeName: "Amazon PPC Ad Spend (Optional)",
        rateDisplay: "0% – 30% TACoS",
        appliesTo: "Item sale price",
        notes: "Model Sponsored Products ad spend directly inside unit margin.",
      },
    ],
    formulaSteps: [
      "Referral Fee = max($0.30, (Sale Price + Buyer Shipping) × Category Referral Rate).",
      "FBA Fulfillment Fee = Selected 2027 size-tier pick-and-pack rate (or $0 for FBM self-fulfilled).",
      "Optional Peak / Fuel Surcharge adds 3.5% logistics surcharge + peak buffer when enabled.",
      "Net Profit = Gross Revenue − Total Amazon Fees − COGS − Inbound/Prep Shipping.",
    ],
    workedExamples: [
      {
        title: "$29.99 Kitchen Gadget (Large Standard ≤1 lb, 15% Referral)",
        salePrice: 29.99,
        buyerShipping: 0,
        sellerShippingCost: 1.2,
        itemCost: 7.5,
        summary:
          "15% referral ($4.50) + Large Standard FBA ($4.77) = $9.15 total Amazon fees, leaving $12.14 net profit (40.5% margin).",
      },
      {
        title: "$49.99 Consumer Electronics Accessory (8% Referral, 1–2 lb)",
        salePrice: 49.99,
        buyerShipping: 0,
        sellerShippingCost: 1.5,
        itemCost: 16.0,
        summary:
          "8% referral ($4.00) + 1–2 lb FBA ($6.22) = $10.10 total fees, leaving $22.39 net profit (44.8% margin).",
      },
    ],
    faqs: [
      {
        question: "Does Amazon charge referral fees on buyer sales tax?",
        answer:
          "No. Amazon calculates referral fees on the item price plus any buyer-paid shipping or gift wrap, excluding marketplace-facilitator sales tax.",
      },
      {
        question: "How much are 2027 Amazon FBA fulfillment fees for standard items?",
        answer:
          "In 2027, Small Standard items under 1 lb average ~$3.06–$3.65, while Large Standard items range from ~$3.86 (≤4 oz) to ~$4.77 (12–16 oz) and ~$6.22 (1.5–2 lbs), plus seasonal peak or logistics surcharges.",
      },
      {
        question: "Should I model Amazon PPC inside unit economics?",
        answer:
          "Yes. Most private-label Amazon sellers spend 10%–18% TACoS on Sponsored Products. Use the PPC slider to verify your post-ad net profit and Break-Even ROAS before ordering inventory.",
      },
    ],
    tips: [
      "Trimming packaging thickness below 0.75 inches to qualify for Small Standard FBA can save $1.35+ per unit — over $16,000/year at 1,000 units/month.",
      "Use the Seller Label & Packaging box for your per-unit inbound FBA freight + prep cost ($0.80–$2.00 typical).",
    ],
  },

  stockx: {
    id: "stockx",
    slug: "stockx-fee-calculator",
    name: "StockX (US)",
    shortName: "StockX",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "SX",
    accentBg: "bg-emerald-700",
    accentText: "text-white",
    accentBorder: "border-emerald-700",
    shortRateSummary: "9%–7% + 3% processing ($5 min)",
    tagline:
      "Calculate 2027 StockX Level 1–5 transaction fees (9% down to 7%), 3% payment processing, $5 minimum fee, and inbound shipping.",
    seoTitle: "StockX Seller Fee & Payout Calculator (2027 Levels 1–5)",
    seoDescription:
      "Free 2027 StockX seller fee calculator for sneakers, streetwear, and collectibles. Supports Seller Levels 1–5 (9%–7%), 3% payment processing, $5 US minimum fee, and shipping.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "StockX Verified Marketplace Seller Program Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "level-1",
    categories: [
      { id: "level-1", label: "Level 1 Seller (9.0% + 3% proc)", rate: 9.0 },
      { id: "level-2", label: "Level 2 Seller (8.5% + 3% proc)", rate: 8.5 },
      { id: "level-3", label: "Level 3 Seller (8.0% + 3% proc)", rate: 8.0 },
      { id: "level-4", label: "Level 4 Seller (7.5% + 3% proc)", rate: 7.5 },
      { id: "level-5", label: "Level 5 Seller (7.0% + 3% proc)", rate: 7.0 },
    ],
    feeScheduleTable: [
      {
        feeName: "Transaction Fee (Level 1–5)",
        rateDisplay: "9.0% down to 7.0%",
        appliesTo: "Final item sale price",
        notes: "Subject to a $5.00 US minimum transaction fee on lower-priced items.",
      },
      {
        feeName: "Payment Processing Fee",
        rateDisplay: "3.0%",
        appliesTo: "Final item sale price",
        notes: "Applies across all seller levels on top of the transaction fee.",
      },
      {
        feeName: "Standard Seller Shipping (Optional)",
        rateDisplay: "$5.00 flat (US)",
        appliesTo: "Standard inbound shipments to StockX",
        notes: "Deducted from payout for standard US verification shipping (toggle off for Flex/promo).",
      },
    ],
    formulaSteps: [
      "Transaction Fee = max($5.00, Sale Price × Seller Level Rate).",
      "Payment Processing Fee = Sale Price × 3.0%.",
      "Optional US Seller Shipping = $5.00 when standard inbound shipping applies.",
      "Net Profit = Sale Price − Total StockX Fees − Purchase Cost (COGS).",
    ],
    workedExamples: [
      {
        title: "$240 Sneakers (Level 1 Seller, $180 Retail Cost)",
        salePrice: 240,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 180,
        summary:
          "9% transaction ($21.60) + 3% processing ($7.20) + $5.00 shipping = $33.80 total fees, leaving $26.20 net profit.",
      },
      {
        title: "$45 Collectible Cap ($5.00 Minimum Fee Floor Triggered)",
        salePrice: 45,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 22,
        summary:
          "9% of $45 ($4.05) triggers the $5.00 minimum fee + 3% processing ($1.35) + $5.00 shipping = $11.35 total fees.",
      },
    ],
    faqs: [
      {
        question: "What is the StockX minimum seller fee in 2027?",
        answer:
          "In the US, StockX applies a $5.00 minimum transaction fee whenever your calculated percentage fee is below $5.00 (typically items under ~$55.56 at Level 1).",
      },
      {
        question: "How much can I save moving from StockX Level 1 to Level 5?",
        answer:
          "Level 5 cuts your transaction fee from 9% to 7% (a 2% savings on every sale, or $4.80 per $240 pair of sneakers), while the 3% payment processing fee stays the same.",
      },
    ],
    tips: [
      "Because StockX enforces a $5.00 minimum transaction fee plus $5.00 shipping, items under $60 often yield much higher net profit on eBay or Depop.",
      "Compare StockX (12% + $5) against eBay Sneakers ($150+ at 8% FVF) before listing high-ticket pairs.",
    ],
  },

  "vinted-uk": {
    id: "vinted-uk",
    slug: "vinted-uk-fee-calculator",
    name: "Vinted (UK)",
    shortName: "Vinted UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "VT",
    accentBg: "bg-teal-600",
    accentText: "text-white",
    accentBorder: "border-teal-600",
    shortRateSummary: "£0 selling fee · Optional Bump",
    tagline:
      "Calculate 2027 Vinted UK £0 seller fee profits, optional Item Bump or Wardrobe Spotlight promo costs, and packaging margins.",
    seoTitle: "Vinted UK Seller Fee & Profit Calculator (2027 £0 Commission)",
    seoDescription:
      "Free 2027 Vinted UK seller profit calculator. Keep 100% of your sale price with £0 commission, factor in optional Bumps or Wardrobe Spotlight costs, packaging, and COGS.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Vinted UK Seller Fees & Optional Visibility Tools",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Vinted UK Standard (£0 Seller Fee)",
        rate: 0,
        note: "Buyer pays Buyer Protection fee & shipping at checkout",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Selling Commission",
        rateDisplay: "£0 (0%)",
        appliesTo: "All standard UK listings",
        notes: "Buyers pay the Vinted Buyer Protection fee (3%–8% + £0.30–£0.80) on top of your price.",
      },
      {
        feeName: "Prepaid Shipping Labels",
        rateDisplay: "£0 (Buyer Pays)",
        appliesTo: "Evri, InPost, Yodel, Royal Mail labels",
        notes: "Prepaid labels are paid by the buyer; you only cover polymailers/tape.",
      },
      {
        feeName: "Optional Item Bump / Spotlight",
        rateDisplay: "~£1.15 – £6.95 (optional)",
        appliesTo: "3-day / 7-day Bump or Wardrobe Spotlight",
        notes: "Dynamically priced by item value; model optional promo spend directly in the calculator.",
      },
    ],
    formulaSteps: [
      "Platform Selling Commission = £0.00 (100% of listing price goes to your Vinted balance).",
      "Optional Visibility Spend = Selected Item Bump or Wardrobe Spotlight fee (£0 if organic).",
      "Net Profit = Listing Sale Price − Optional Promo Cost − COGS − Packaging Cost.",
    ],
    workedExamples: [
      {
        title: "£24.00 Vintage Fleece (Organic Sale, £6.00 Charity Shop Cost)",
        salePrice: 24,
        buyerShipping: 0,
        sellerShippingCost: 0.45,
        itemCost: 6,
        summary:
          "£0 Vinted fee, £0.45 polymailer, £6.00 COGS → £17.55 pure net profit (73.1% margin).",
      },
      {
        title: "£45.00 Designer Jacket with 7-Day Bump (£2.30)",
        salePrice: 45,
        buyerShipping: 0,
        sellerShippingCost: 0.6,
        itemCost: 18,
        summary:
          "£2.30 optional Bump + £0.60 packaging + £18.00 COGS → £24.10 net profit (53.6% margin).",
      },
    ],
    faqs: [
      {
        question: "Does Vinted UK take any percentage from sellers in 2027?",
        answer:
          "No. Vinted UK charges £0 listing fees and £0 selling commission to sellers. Instead, buyers pay a Buyer Protection fee and delivery at checkout.",
      },
      {
        question: "When should I use Vinted Bumps or Wardrobe Spotlight?",
        answer:
          "Bumps work best on higher-ticket items (£25+) where a £1.15–£2.30 boost represents less than 10% of the sale price. On £5–£10 items, Bumps quickly erode margin.",
      },
    ],
    tips: [
      "Even though Vinted takes £0 from sellers, remember that buyers see your price PLUS Buyer Protection and postage — keep total buyer checkout price competitive.",
      "Track your HMRC UK trading allowance: Vinted reports UK accounts crossing 30 sales or £2,000 in a calendar year.",
    ],
  },

  walmart: {
    id: "walmart",
    slug: "walmart-marketplace-fee-calculator",
    name: "Walmart Marketplace (US)",
    shortName: "Walmart",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "WM",
    accentBg: "bg-sky-600",
    accentText: "text-white",
    accentBorder: "border-sky-600",
    shortRateSummary: "6%–15% referral · $0/mo + WFS",
    tagline:
      "Calculate 2027 Walmart Marketplace US category referral fees (6%–15%), optional Walmart Fulfillment Services (WFS), and true net margin.",
    seoTitle: "Walmart Marketplace Fee & WFS Profit Calculator (2027 US Rates)",
    seoDescription:
      "Free 2027 Walmart Marketplace US seller fee calculator. Estimate 6%–15% category referral fees, WFS fulfillment tiers, net profit, and reverse pricing with $0 monthly account fees.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Walmart Marketplace US Referral & WFS Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "general-15",
    categories: [
      {
        id: "general-15",
        label: "Home, Beauty, Toys & General (15%)",
        rate: 15,
        note: "Standard 15% referral across most Walmart US categories",
      },
      {
        id: "apparel-low",
        label: "Apparel & Accessories ≤$15 (5%)",
        rate: 5,
        note: "Reduced 5% tier for low-price apparel items ≤$15",
      },
      {
        id: "consumer-electronics",
        label: "Consumer Electronics & Cameras (8%)",
        rate: 8,
        note: "8% referral on consumer electronics, PC accessories & cameras",
      },
      {
        id: "computers-6",
        label: "Personal Computers & Video Game Consoles (6%)",
        rate: 6,
        note: "6% referral on laptops, desktops & consoles",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Monthly Subscription Fee",
        rateDisplay: "$0.00 / month",
        appliesTo: "Active Walmart Marketplace seller account",
        notes: "Unlike Amazon Professional ($39.99/mo), Walmart charges $0 monthly subscription.",
      },
      {
        feeName: "Category Referral Fee",
        rateDisplay: "6% – 15% (5% apparel ≤$15)",
        appliesTo: "Item sale price + buyer-paid shipping (excl. sales tax)",
        notes: "15% for Home/Toys/Apparel >$20, 8% Consumer Electronics, 6% Computers.",
      },
      {
        feeName: "Walmart Fulfillment Services (WFS)",
        rateDisplay: "$3.45 – $5.75+ (optional)",
        appliesTo: "Per unit fulfilled via WFS warehouses",
        notes: "Standard base: $3.45 (≤1 lb), $4.95 (≤2 lb), $5.45 (≤3 lb), or $0 if Seller-Fulfilled.",
      },
    ],
    formulaSteps: [
      "Order Subtotal = Item Sale Price + Buyer-Paid Shipping (sales tax excluded).",
      "Walmart Referral Fee = Order Subtotal × Category Referral Rate (6%–15%).",
      "Optional WFS Fulfillment Fee = Selected WFS weight tier ($3.45 / $4.95 / $5.45, or $0 Seller-Fulfilled).",
      "Net Profit = Order Subtotal − Total Walmart Fees − COGS − Seller Shipping/Inbound Cost.",
    ],
    workedExamples: [
      {
        title: "$39.99 Kitchen Organizer via WFS (1 lb Tier)",
        salePrice: 39.99,
        buyerShipping: 0,
        sellerShippingCost: 0.85,
        itemCost: 11.5,
        summary:
          "15% referral ($6.00) + $3.45 WFS 1 lb fulfillment + $0.85 inbound prep → $18.19 net profit (45.5% margin).",
      },
      {
        title: "$129.00 Electronics Accessory (8% Category, Seller-Fulfilled)",
        salePrice: 129,
        buyerShipping: 0,
        sellerShippingCost: 6.8,
        itemCost: 68,
        summary:
          "8% electronics referral ($10.32) + $6.80 label + $68 COGS → $43.88 net profit (34.0% margin).",
      },
    ],
    faqs: [
      {
        question: "Does Walmart Marketplace charge a payment processing fee on top of referral fees?",
        answer:
          "No. Walmart's category referral fee (typically 6% to 15%) already covers payment processing — there is no extra 2.9% + $0.30 card fee and $0 monthly subscription.",
      },
      {
        question: "How does Walmart WFS compare to Amazon FBA in 2027?",
        answer:
          "For standard 1 lb items, WFS base fulfillment ($3.45) is often $0.25 to $1.30 lower per unit than Amazon's 2027 Standard-Size FBA tiers ($3.70–$4.77), with simpler weight-only pricing.",
      },
    ],
    tips: [
      "Check Walmart's apparel price cliffs: items priced at $15.00 or under qualify for a 5% referral fee instead of 15%, creating strong margins on multipacks or basics.",
      "Compare WFS vs. Amazon FBA directly in our Multi-Platform Matrix before allocating warehouse inventory.",
    ],
  },

  "temu-us": {
    id: "temu-us",
    slug: "temu-seller-fee-calculator",
    name: "Temu Local Seller (US)",
    shortName: "Temu US",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "TM",
    accentBg: "bg-orange-500",
    accentText: "text-white",
    accentBorder: "border-orange-500",
    shortRateSummary: "0%–5% local referral + label",
    tagline:
      "Calculate 2027 Temu US Local-to-Local & Semi-Managed seller margins, subsidized referral tiers, and local warehouse fulfillment profit.",
    seoTitle: "Temu US Local & Semi-Managed Seller Profit Calculator (2027)",
    seoDescription:
      "Free 2027 Temu US Local Seller profit calculator. Model Local-to-Local referral fees, small-order shipping charges, ad/promo buffers, and true net payout.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Temu US Local Marketplace Seller Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "local-standard",
    categories: [
      {
        id: "local-standard",
        label: "US Local Marketplace Standard (2.9%)",
        rate: 2.9,
        note: "Standard service/processing baseline on US local-warehouse orders",
      },
      {
        id: "new-onboarding",
        label: "New Local Seller Promo Window (0%)",
        rate: 0,
        note: "0% introductory referral period for eligible new US local stores",
      },
      {
        id: "managed-category",
        label: "Standard Category Commission Tier (5%)",
        rate: 5,
        note: "Post-promo category service rate where applicable",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Marketplace Service / Referral Fee",
        rateDisplay: "0% promo / 2.9% – 5.0%",
        appliesTo: "Item sale price (excl. sales tax)",
        notes: "Temu US Local-to-Local uses low referral rates to attract US-stocked inventory.",
      },
      {
        feeName: "Small-Order Buyer Shipping (<$30)",
        rateDisplay: "$2.99 buyer fee (or Free ≥$30)",
        appliesTo: "Self-shipped local orders under $30 threshold",
        notes: "Sellers manage their own US domestic carrier labels (USPS/UPS/FedEx).",
      },
    ],
    formulaSteps: [
      "Platform Service Fee = Item Sale Price × Selected Tier Rate (0% / 2.9% / 5.0%) + $0.30 processing settlement where applicable.",
      "Net Profit = (Item Sale Price + Buyer Shipping) − Platform Fee − COGS − US Local Warehouse Shipping Label.",
    ],
    workedExamples: [
      {
        title: "$26.99 Home Storage Set from US 3PL Warehouse",
        salePrice: 26.99,
        buyerShipping: 2.99,
        sellerShippingCost: 5.4,
        itemCost: 9.2,
        summary:
          "At 2.9% + $0.30 ($1.08), after $5.40 US label and $9.20 landed COGS, net profit is $14.30 (47.7% margin).",
      },
    ],
    faqs: [
      {
        question: "How does Temu US Local Seller pricing work in 2027?",
        answer:
          "Under Temu's Local-to-Local model, sellers ship from US inventory within 1–2 business days, set retail prices competitively, and pay minimal marketplace service fees compared to traditional 15% marketplaces.",
      },
    ],
    tips: [
      "Always include your head-haul freight, US 3PL pick-and-pack ($1.50–$2.50), and domestic label in COGS/Shipping so aggressive flash-sale pricing never pushes an SKU negative.",
    ],
  },

  "amazon-uk": {
    id: "amazon-uk",
    slug: "amazon-uk-fba-fee-calculator",
    name: "Amazon FBA (UK)",
    shortName: "Amazon UK",
    country: "UK",
    region: "United Kingdom",
    currency: "GBP",
    currencySymbol: "£",
    defaultTaxRate: 0,
    monogram: "AU",
    accentBg: "bg-amber-600",
    accentText: "text-white",
    accentBorder: "border-amber-600",
    shortRateSummary: "15.3% (incl. DST) + £2.48+ FBA",
    tagline:
      "Calculate 2027 Amazon.co.uk referral fees (incl. 2% UK Digital Services Tax), UK FBA fulfilment tiers, 20% UK VAT impact, and net £ payout.",
    seoTitle: "Amazon UK FBA Fee & Profit Calculator (2027 £ Rates + DST/VAT)",
    seoDescription:
      "Free 2027 Amazon UK seller fee calculator. Estimate 8.16%–15.3% referral fees (with 2% UK Digital Services Tax), UK FBA fulfilment tiers (£2.48–£3.85), and 20% UK VAT.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Amazon.co.uk Selling on Amazon & FBA UK Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "uk-standard",
    categories: [
      {
        id: "uk-standard",
        label: "Home, Beauty, Kitchen & General (15.3% incl. DST)",
        rate: 15.3,
        note: "15% base referral + 2% UK Digital Services Tax adjustment (15.3%)",
      },
      {
        id: "uk-low-apparel",
        label: "Clothing & Accessories ≤£15 (8.16% incl. DST)",
        rate: 8.16,
        note: "Reduced 8% referral (+2% DST) on UK apparel items ≤£15",
      },
      {
        id: "uk-electronics",
        label: "Consumer Electronics (7.14% incl. DST)",
        rate: 7.14,
        note: "7% referral (+2% DST) on consumer electronics",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "UK Referral Fee (incl. 2% DST)",
        rateDisplay: "7.14% – 15.3% (£0.25 min)",
        appliesTo: "VAT-inclusive buyer price + delivery",
        notes: "Amazon UK applies a 2% UK Digital Services Tax uplift to referral & FBA fees (e.g., 15% becomes 15.3%).",
      },
      {
        feeName: "UK FBA Fulfilment Fee",
        rateDisplay: "£2.48 – £3.85+ (Standard Parcel)",
        appliesTo: "Per unit fulfilled by Amazon UK FCs",
        notes: "Small Parcel £2.48, Standard 1kg £3.05, Standard 2kg £3.85, or £0 FBM.",
      },
    ],
    formulaSteps: [
      "UK Referral Fee = max(£0.25, Order Total × Category Rate incl. 2% DST).",
      "UK FBA Fulfilment Fee = Selected UK FBA parcel tier (£2.48 / £3.05 / £3.85, or £0 FBM).",
      "Use the Cross-Border / UK 20% VAT Lab below to extract £(Gross − Gross/1.20) output VAT for VAT-registered sellers.",
    ],
    workedExamples: [
      {
        title: "£29.99 Homeware Product via Amazon UK FBA (Standard 1kg)",
        salePrice: 29.99,
        buyerShipping: 0,
        sellerShippingCost: 0.6,
        itemCost: 8.5,
        summary:
          "15.3% referral (£4.59) + £3.05 UK FBA + £0.60 inbound → £13.25 pre-VAT margin (enable 20% UK VAT extraction below if VAT-registered).",
      },
    ],
    faqs: [
      {
        question: "Why is Amazon UK's 15% referral fee actually 15.3%?",
        answer:
          "Amazon UK adds a 2% Digital Services Tax (DST) surcharge on top of selling and FBA fees in the UK (15% × 1.02 = 15.3%).",
      },
    ],
    tips: [
      "If you are a non-UK overseas seller storing goods in UK FBA, Amazon UK Marketplace Facilitator rules withhold 20% UK output VAT directly from the gross £ sale price — toggle the 20% VAT Lab below to see your exact net £/¥ payout.",
    ],
  },

  goat: {
    id: "goat",
    slug: "goat-fee-calculator",
    name: "GOAT (US)",
    shortName: "GOAT",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "GT",
    accentBg: "bg-neutral-900",
    accentText: "text-white",
    accentBorder: "border-neutral-900",
    shortRateSummary: "9.5% + $5 seller + 2.9% cashout",
    tagline:
      "Calculate 2027 GOAT US sneaker commission (9.5%+), $5 US seller fee, and 2.9% cash-out withdrawal deduction.",
    seoTitle: "GOAT Seller Fee & Payout Calculator (2027 Sneaker Rates)",
    seoDescription:
      "Free 2027 GOAT sneaker seller fee calculator. Compute 9.5% Good Standing commission, $5 US seller fee, 2.9% cash-out withdrawal fee, and compare against StockX & eBay.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "GOAT Seller Fee & Cash-Out Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "good-standing",
    categories: [
      {
        id: "good-standing",
        label: "Rating 90+ Good Standing (9.5%)",
        rate: 9.5,
        note: "Standard 9.5% commission for sellers with rating 90+",
      },
      {
        id: "rating-70-89",
        label: "Seller Rating 70–89 (15%)",
        rate: 15,
        note: "Elevated commission after cancellations/verification issues",
      },
      {
        id: "rating-50-69",
        label: "Seller Rating 50–69 (20%)",
        rate: 20,
        note: "High penalty tier for low seller rating",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "GOAT Commission Fee",
        rateDisplay: "9.5% (Rating 90+)",
        appliesTo: "Listing sale price",
        notes: "Increases to 15%–25% if seller rating drops due to canceled orders.",
      },
      {
        feeName: "US Flat Seller Fee",
        rateDisplay: "$5.00",
        appliesTo: "Per verified US domestic sale",
        notes: "Covers prepaid authentication inbound shipping label in continental US.",
      },
      {
        feeName: "Cash-Out Withdrawal Fee",
        rateDisplay: "2.9% of earnings",
        appliesTo: "Net balance after commission & $5 seller fee",
        notes: "Charged when transferring GOAT credit to bank account or PayPal.",
      },
    ],
    formulaSteps: [
      "Commission = Sale Price × 9.5% (or selected rating tier).",
      "GOAT Account Earnings = Sale Price − Commission − $5.00 US Seller Fee.",
      "Cash-Out Fee = 2.9% × GOAT Account Earnings (when withdrawing cash).",
      "True Bank Payout = GOAT Account Earnings − Cash-Out Fee.",
    ],
    workedExamples: [
      {
        title: "$240.00 Jordan 4 Retro ($170 Retail Cost)",
        salePrice: 240,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 170,
        summary:
          "9.5% commission ($22.80) + $5.00 flat + 2.9% cash-out on $212.20 ($6.15) = $33.95 total fees → $36.05 net profit.",
      },
    ],
    faqs: [
      {
        question: "Does GOAT charge an extra fee when you cash out?",
        answer:
          "Yes. Unlike StockX or eBay, GOAT deducts a 2.9% cash-out fee on your net earnings balance when you withdraw funds to your bank or PayPal.",
      },
    ],
    tips: [
      "Never forget GOAT's 2.9% cash-out fee when comparing payouts against StockX (9% + 3% + $5 ship) and eBay ($150+ 8% flat sneaker FVF).",
    ],
  },

  grailed: {
    id: "grailed",
    slug: "grailed-fee-calculator",
    name: "Grailed (US)",
    shortName: "Grailed",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "GR",
    accentBg: "bg-zinc-800",
    accentText: "text-white",
    accentBorder: "border-zinc-800",
    shortRateSummary: "9% commission + 3.49% + $0.49",
    tagline:
      "Calculate 2027 Grailed 9% seller commission, domestic vs. international Grailed Payments processing, and menswear resale profit.",
    seoTitle: "Grailed Fee & Payout Calculator (2027 Domestic & Intl Rates)",
    seoDescription:
      "Free 2027 Grailed seller fee calculator. Estimate 9% Grailed commission, 3.49% + $0.49 US payment processing (or 4.99% international), shipping labels, and net payout.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Grailed Selling & Payment Processing Fees",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "us-domestic",
    categories: [
      {
        id: "us-domestic",
        label: "US Domestic Sale (9% + 3.49% + $0.49)",
        rate: 3.49,
        note: "9% Grailed commission + 3.49% + $0.49 payment processing",
      },
      {
        id: "international",
        label: "International Cross-Border Sale (9% + 4.99% + $0.49)",
        rate: 4.99,
        note: "9% Grailed commission + 4.99% + $0.49 cross-border processing",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Grailed Commission",
        rateDisplay: "9.0%",
        appliesTo: "Sold price + shipping (excl. buyer tax)",
        notes: "Flat 9% marketplace commission across menswear & streetwear.",
      },
      {
        feeName: "Payment Processing (Stripe / PayPal)",
        rateDisplay: "3.49% + $0.49 (US) / 4.99% + $0.49 (Intl)",
        appliesTo: "Total checkout amount incl. tax",
        notes: "Higher 4.99% processing applies when buyer is outside your country.",
      },
    ],
    formulaSteps: [
      "Grailed Commission = 9.0% × (Item Price + Buyer Shipping).",
      "Payment Processing = (3.49% US or 4.99% Intl) × Gross Order Total + $0.49.",
      "Net Profit = Order Subtotal − Total Fees − COGS − Shipping Label.",
    ],
    workedExamples: [
      {
        title: "$180.00 Archive Jacket + $15 Shipping (US Buyer)",
        salePrice: 180,
        buyerShipping: 15,
        sellerShippingCost: 13.5,
        itemCost: 85,
        summary:
          "9% commission ($17.55) + 3.49% + $0.49 processing ($7.77) = $25.32 fees → $71.18 net profit.",
      },
    ],
    faqs: [
      {
        question: "How much does Grailed take in total fees in 2027?",
        answer:
          "On a US domestic sale, Grailed takes 9% commission plus 3.49% + $0.49 payment processing — roughly 12.7% to 13.2% total depending on state sales tax.",
      },
    ],
    tips: [
      "Cross-list sub-$150 streetwear on Depop US (0% selling fee, 3.3% + $0.45 processing) to keep ~9% more margin on fast-moving pieces.",
    ],
  },

  reverb: {
    id: "reverb",
    slug: "reverb-fee-calculator",
    name: "Reverb (US)",
    shortName: "Reverb",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "RV",
    accentBg: "bg-amber-700",
    accentText: "text-white",
    accentBorder: "border-amber-700",
    shortRateSummary: "5% ($500 cap) + 3.19% + $0.49",
    tagline:
      "Calculate 2027 Reverb 5% selling fees ($0.50 min / $500 max cap), 3.19% + $0.49 Reverb Payments, and music gear net payout.",
    seoTitle: "Reverb Seller Fee & Gear Payout Calculator (2027 Rates)",
    seoDescription:
      "Free 2027 Reverb fee calculator for guitars, synths & audio gear. Models 5% selling fee ($500 cap), 3.19% + $0.49 Reverb Payments (2.99% Preferred Seller), and Bump fees.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Reverb Selling & Reverb Payments Schedule",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "standard",
    categories: [
      {
        id: "standard",
        label: "Standard Seller (5% + 3.19% + $0.49)",
        rate: 3.19,
        note: "5% selling fee + 3.19% + $0.49 Reverb Payments",
      },
      {
        id: "preferred",
        label: "Reverb Preferred Seller (5% + 2.99% + $0.49)",
        rate: 2.99,
        note: " discounted 2.99% + $0.49 payment processing tier",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Reverb Selling Fee",
        rateDisplay: "5.0% ($0.50 min · $500 max)",
        appliesTo: "Item sale price + buyer shipping (excl. sales tax)",
        notes: "Capped at $500 maximum on high-end vintage guitars & studio gear over $10,000.",
      },
      {
        feeName: "Reverb Payments Processing",
        rateDisplay: "3.19% + $0.49 (2.99% Preferred)",
        appliesTo: "Full checkout total including shipping & sales tax",
        notes: "Deducted automatically before direct bank payout.",
      },
    ],
    formulaSteps: [
      "Selling Fee = clamp(5.0% × Order Subtotal, min $0.50, max $500.00).",
      "Payment Processing = (3.19% or 2.99%) × Gross Taxed Total + $0.49.",
      "Net Profit = Order Subtotal − Total Fees − Gear Cost − Insured Shipping.",
    ],
    workedExamples: [
      {
        title: "$650.00 Guitar Pedalboard / Amp + $35 Buyer Shipping",
        salePrice: 650,
        buyerShipping: 35,
        sellerShippingCost: 38,
        itemCost: 420,
        summary:
          "5% selling fee ($34.25) + 3.19% + $0.49 processing ($23.87) = $58.12 fees → $168.88 net profit.",
      },
    ],
    faqs: [
      {
        question: "What is Reverb's maximum selling fee cap in 2027?",
        answer:
          "Reverb caps its 5% selling fee at $500 per item (reached at $10,000 subtotal), though the 3.19%/2.99% payment processing fee still applies to the full transaction amount.",
      },
    ],
    tips: [
      "Qualifying for Reverb Preferred Seller drops payment processing from 3.19% to 2.99%, saving $20 on every $10,000 in gear sales.",
    ],
  },

  tcgplayer: {
    id: "tcgplayer",
    slug: "tcgplayer-fee-calculator",
    name: "TCGplayer (US)",
    shortName: "TCGplayer",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 7,
    monogram: "TC",
    accentBg: "bg-indigo-600",
    accentText: "text-white",
    accentBorder: "border-indigo-600",
    shortRateSummary: "10.25% ($50 cap) + 2.5% + $0.30",
    tagline:
      "Calculate 2027 TCGplayer Marketplace 10.25% commission ($50 cap), 2.5% + $0.30 processing, PWE stamp vs. tracked shipping, and card net profit.",
    seoTitle: "TCGplayer Fee & Card Profit Calculator (2027 Marketplace Rates)",
    seoDescription:
      "Free 2027 TCGplayer seller fee calculator. Break down 10.25% commission ($50 max cap), 2.5% + $0.30 payment processing, PWE vs. bubble-mailer shipping, and break-even card pricing.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "TCGplayer Marketplace & Pro Seller Fee Schedule",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "marketplace",
    categories: [
      {
        id: "marketplace",
        label: "Standard Marketplace Seller (10.25%)",
        rate: 10.25,
        note: "10.25% commission (capped at $50) + 2.5% + $0.30 processing",
      },
      {
        id: "pro-website",
        label: "TCGplayer Pro Storefront (9.25%)",
        rate: 9.25,
        note: "Pro tier effective commission + 2.5% + $0.30 processing",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Marketplace Commission",
        rateDisplay: "10.25% (capped at $50.00)",
        appliesTo: "Card price + buyer shipping",
        notes: "Commission stops growing above ~$487.80 single-item value.",
      },
      {
        feeName: "Transaction Processing Fee",
        rateDisplay: "2.5% + $0.30",
        appliesTo: "Card price + buyer shipping",
        notes: "The $0.30 fixed fee heavily impacts sub-$3 singles — bundle cards whenever possible.",
      },
    ],
    formulaSteps: [
      "Commission = min($50.00, Order Subtotal × 10.25%).",
      "Processing Fee = Order Subtotal × 2.5% + $0.30.",
      "Net Profit = Order Subtotal − Total Fees − Card Cost − Postage ($0.73 PWE or $4.25 tracked).",
    ],
    workedExamples: [
      {
        title: "$24.00 Foil Single + $1.27 PWE Shipping ($0.85 Stamp + Top Loader)",
        salePrice: 24,
        buyerShipping: 1.27,
        sellerShippingCost: 0.95,
        itemCost: 14,
        summary:
          "10.25% commission ($2.59) + 2.5% + $0.30 ($0.93) = $3.52 fees → $6.80 net profit.",
      },
    ],
    faqs: [
      {
        question: "Why do cheap $1 cards lose money on TCGplayer?",
        answer:
          "Between the $0.30 fixed transaction fee, 12.75% combined percentage, and a ~$0.73+ stamp/envelope/toploader cost, single $1 orders lose money unless buyers pay separate shipping or buy multi-card carts.",
      },
    ],
    tips: [
      "Charge separate $1.22–$1.27 shipping on low-value singles so the buyer's shipping fee offsets your stamp, toploader, and $0.30 fixed fee.",
    ],
  },

  faire: {
    id: "faire",
    slug: "faire-wholesale-fee-calculator",
    name: "Faire Wholesale (US)",
    shortName: "Faire",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 0,
    monogram: "FA",
    accentBg: "bg-stone-800",
    accentText: "text-white",
    accentBorder: "border-stone-800",
    shortRateSummary: "15% + $10 opening · 0% Faire Direct",
    tagline:
      "Calculate 2027 Faire B2B wholesale margins: 15% + $10 new-retailer marketplace orders vs. 15% reorders vs. 0% Faire Direct link payouts.",
    seoTitle: "Faire Wholesale Brand Commission & Margin Calculator (2027)",
    seoDescription:
      "Free 2027 Faire wholesale calculator for brands. Compare 15% + $10 opening marketplace orders, 15% repeat orders, 0% Faire Direct links, and next-day payout fees.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Faire Brand Commission & Payout Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: false,
    defaultCategoryId: "opening-order",
    categories: [
      {
        id: "opening-order",
        label: "Marketplace Opening Order (15% + $10)",
        rate: 15,
        note: "15% commission + $10 flat new-customer fee on first order via Faire",
      },
      {
        id: "repeat-order",
        label: "Marketplace Reorder (15% · $0 flat)",
        rate: 15,
        note: "15% commission on repeat orders from marketplace-discovered retailers",
      },
      {
        id: "faire-direct",
        label: "Faire Direct Link Order (0% commission)",
        rate: 0,
        note: "0% commission when retailers order through your own Faire Direct link",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Opening Marketplace Order",
        rateDisplay: "15.0% + $10.00",
        appliesTo: "Wholesale item subtotal (first order from a Faire-matched retailer)",
        notes: "Replaces legacy 25% opening commission with 15% + $10 flat fee.",
      },
      {
        feeName: "Marketplace Reorder",
        rateDisplay: "15.0%",
        appliesTo: "Wholesale item subtotal",
        notes: "No $10 flat fee on repeat orders.",
      },
      {
        feeName: "Faire Direct Orders",
        rateDisplay: "0.0%",
        appliesTo: "Your own invited retailers via Faire Direct",
        notes: "$0 commission while Faire still underwrites retailer Net-60 terms.",
      },
    ],
    formulaSteps: [
      "Commission = Wholesale Order Subtotal × (15% or 0%) + ($10 if Opening Marketplace Order).",
      "Wholesale Net Profit = Wholesale Subtotal − Faire Commission − Batch Manufacturing COGS.",
    ],
    workedExamples: [
      {
        title: "$250.00 Opening Wholesale Case (20 Units, $85 Total COGS)",
        salePrice: 250,
        buyerShipping: 18,
        sellerShippingCost: 18,
        itemCost: 85,
        summary:
          "15% ($37.50) + $10 opening fee = $47.50 commission → $117.50 brand wholesale profit (47.0% margin).",
      },
    ],
    faqs: [
      {
        question: "Does Faire charge commission on shipping?",
        answer:
          "No. Faire's 15% commission applies strictly to the wholesale product subtotal, not shipping reimbursements.",
      },
    ],
    tips: [
      "Set a $150–$200 opening order minimum on Faire so the $10 flat new-customer fee stays under 5%–6.5% of the wholesale cart.",
    ],
  },

  paypal: {
    id: "paypal",
    slug: "paypal-fee-calculator",
    name: "PayPal Commercial (US)",
    shortName: "PayPal",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 0,
    monogram: "PP",
    accentBg: "bg-blue-700",
    accentText: "text-white",
    accentBorder: "border-blue-700",
    shortRateSummary: "3.49% + $0.49 · +1.5% cross-border",
    tagline:
      "Calculate 2027 PayPal Goods & Services, PayPal Checkout (3.49% + $0.49), Standard Card (2.99% + $0.49), and +1.5% international fees — or reverse-solve exact invoice amounts.",
    seoTitle: "PayPal Fee & Reverse Invoice Calculator (2027 US & Cross-Border)",
    seoDescription:
      "Free 2027 PayPal commercial fee calculator. Compute Goods & Services (2.99%), PayPal Checkout/Invoicing (3.49% + $0.49), +1.5% cross-border fees, and exact reverse invoice totals.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "PayPal US Commercial Transaction Rates",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "paypal-checkout",
    categories: [
      {
        id: "paypal-checkout",
        label: "PayPal Checkout / Invoicing (3.49% + $0.49)",
        rate: 3.49,
        note: "Standard US PayPal button, invoice & wallet checkout",
      },
      {
        id: "goods-services",
        label: "Goods & Services / Card Processing (2.99% + $0.49)",
        rate: 2.99,
        note: "Standard credit/debit card & G&S commercial transfer",
      },
      {
        id: "qr-inperson",
        label: "PayPal QR / In-Person (2.29% + $0.09)",
        rate: 2.29,
        note: "In-person QR code commercial payment",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "PayPal Checkout / Invoicing",
        rateDisplay: "3.49% + $0.49",
        appliesTo: "Gross USD payment received",
        notes: "Applies to standard PayPal Checkout, Pay Later, and Invoicing.",
      },
      {
        feeName: "Standard Credit/Debit & G&S",
        rateDisplay: "2.99% + $0.49",
        appliesTo: "Gross USD payment received",
        notes: "Standard card fields and Goods & Services transfers.",
      },
      {
        feeName: "International Cross-Border Surcharge",
        rateDisplay: "+1.50% (+3%–4% FX if converted)",
        appliesTo: "Payments from non-US buyer accounts",
        notes: "Toggle International Cross-Border below to model non-US buyers.",
      },
    ],
    formulaSteps: [
      "Domestic Processing Fee = Gross Payment × (3.49% or 2.99%) + $0.49 (or $0.09 QR).",
      "Optional Cross-Border Add-on = +1.5% international surcharge (+3.0% FX spread if currency conversion applies).",
      "Switch to Reverse Pricing mode above to calculate the exact amount to invoice so you receive 100% of your target payout after PayPal fees.",
    ],
    workedExamples: [
      {
        title: "$100.00 Client Invoice via PayPal Checkout (US Domestic)",
        salePrice: 100,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 0,
        summary:
          "3.49% ($3.49) + $0.49 = $3.98 PayPal fee → $96.02 net received (or invoice $104.12 to net exactly $100.00).",
      },
    ],
    faqs: [
      {
        question: "How much should I charge on PayPal to receive $100 net?",
        answer:
          "At the standard 3.49% + $0.49 PayPal Invoicing rate, switch to Reverse Target Profit ($100, $0 cost) — you need to request $104.13 so you pocket $100.00 after fees.",
      },
      {
        question: "Does PayPal refund processing fees if I refund a customer?",
        answer:
          "No. PayPal retains the original commercial transaction fee when you issue a refund to a buyer.",
      },
    ],
    tips: [
      "For cross-border invoices over $500, PayPal's 3.49% + 1.5% + 3% FX (~8%) adds up fast — consider billing in USD without auto-conversion or using Stripe card links.",
    ],
  },

  stripe: {
    id: "stripe",
    slug: "stripe-fee-calculator",
    name: "Stripe Payments (US)",
    shortName: "Stripe",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 0,
    monogram: "ST",
    accentBg: "bg-violet-600",
    accentText: "text-white",
    accentBorder: "border-violet-600",
    shortRateSummary: "2.9% + $0.30 · +1.5% intl cards",
    tagline:
      "Calculate 2027 Stripe online card fees (2.9% + $0.30), +1.5% international cards, +1% FX conversion, and exact reverse gross-up charges.",
    seoTitle: "Stripe Fee & Reverse Charge Calculator (2027 Domestic & Intl)",
    seoDescription:
      "Free 2027 Stripe payment fee calculator. Break down 2.9% + $0.30 domestic cards, +1.5% international card surcharges, +1% currency conversion, ACH (0.8% $5 cap), and reverse pricing.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Stripe US Standard Pricing Schedule",
    chargesFeeOnSalesTax: true,
    chargesFeeOnShipping: true,
    defaultCategoryId: "online-card",
    categories: [
      {
        id: "online-card",
        label: "Standard Online Card / Wallet (2.9% + $0.30)",
        rate: 2.9,
        note: "Visa, Mastercard, Amex, Apple Pay, Google Pay",
      },
      {
        id: "stripe-invoicing",
        label: "Stripe Invoicing / Billing (+0.5% → 3.4% + $0.30)",
        rate: 3.4,
        note: "Includes +0.5% Stripe Starter Invoicing/Billing",
      },
      {
        id: "ach-direct",
        label: "ACH Direct Debit (0.8% · $5.00 cap)",
        rate: 0.8,
        note: "0.8% capped at $5.00 max per US bank transfer",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Domestic Cards & Wallets",
        rateDisplay: "2.9% + $0.30",
        appliesTo: "Gross card charge",
        notes: "Flat rate across Visa, Mastercard, and Amex in the US.",
      },
      {
        feeName: "International Cards",
        rateDisplay: "+1.5% (+1.0% if FX conversion)",
        appliesTo: "Non-US issued cards",
        notes: "Total 4.4% + $0.30 (or 5.4% + $0.30 with currency conversion).",
      },
      {
        feeName: "ACH Direct Debit",
        rateDisplay: "0.8% (capped at $5.00)",
        appliesTo: "US bank transfer payments",
        notes: "Any invoice ≥$625 pays just $5.00 flat via ACH.",
      },
    ],
    formulaSteps: [
      "Card Processing = Gross Charge × (2.9% + optional 1.5% Intl + optional 1.0% FX) + $0.30.",
      "ACH Direct Debit = min($5.00, Gross Charge × 0.8%).",
      "Use Reverse Pricing mode to gross up client invoices cleanly.",
    ],
    workedExamples: [
      {
        title: "$49.00 SaaS / DTC Order (US Domestic Card)",
        salePrice: 49,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 12,
        summary:
          "2.9% ($1.42) + $0.30 = $1.72 Stripe fee → $47.28 payout ($35.28 profit after $12 COGS).",
      },
    ],
    faqs: [
      {
        question: "Does Stripe return the 2.9% + $0.30 fee on refunds?",
        answer:
          "No. Stripe does not return processing fees from the original charge when you refund a customer, making high-return products noticeably costlier on direct checkout.",
      },
    ],
    tips: [
      "Enable ACH Direct Debit on B2B or high-ticket orders over $250 — Stripe caps ACH fees at $5.00 vs. $29.30 on a $1,000 credit card payment.",
    ],
  },

  gumroad: {
    id: "gumroad",
    slug: "gumroad-fee-calculator",
    name: "Gumroad Creator (US)",
    shortName: "Gumroad",
    country: "US",
    region: "United States",
    currency: "USD",
    currencySymbol: "$",
    defaultTaxRate: 0,
    monogram: "GM",
    accentBg: "bg-pink-600",
    accentText: "text-white",
    accentBorder: "border-pink-600",
    shortRateSummary: "10% + $0.50 + 2.9% + $0.30",
    tagline:
      "Calculate 2027 Gumroad creator payouts: 10% + $0.50 flat fee plus 2.9% + $0.30 card processing (or 30% Gumroad Discover marketplace fee).",
    seoTitle: "Gumroad Fee & Creator Net Payout Calculator (2027 Rates)",
    seoDescription:
      "Free 2027 Gumroad creator fee calculator. Break down Gumroad's 10% + $0.50 platform fee, separate 2.9% + $0.30 Stripe/PayPal processing, and 30% Discover marketplace sales.",
    lastVerified: "2027-01",
    officialFeeRefLabel: "Gumroad Creator Pricing & Discover Policy",
    chargesFeeOnSalesTax: false,
    chargesFeeOnShipping: true,
    defaultCategoryId: "direct-link",
    categories: [
      {
        id: "direct-link",
        label: "Direct Profile / Link Sale (10% + $0.50 + Processing)",
        rate: 10,
        note: "10% + $0.50 Gumroad fee + 2.9% + $0.30 card processing",
      },
      {
        id: "discover-30",
        label: "Gumroad Discover Marketplace (30% All-In)",
        rate: 30,
        note: "30% total fee (includes payment processing) on Discover traffic",
      },
    ],
    feeScheduleTable: [
      {
        feeName: "Gumroad Direct Sale Fee",
        rateDisplay: "10.0% + $0.50",
        appliesTo: "Sale price via your direct link or profile",
        notes: "Flat 10% + $0.50 across all creator tiers ($0 monthly fee).",
      },
      {
        feeName: "Card / PayPal Processing",
        rateDisplay: "2.9% + $0.30",
        appliesTo: "Direct link checkout total",
        notes: "Charged separately on direct sales (bringing combined fixed cents to $0.80).",
      },
      {
        feeName: "Gumroad Discover Fee",
        rateDisplay: "30.0% (processing included)",
        appliesTo: "Orders discovered via Gumroad's marketplace search/recommendations",
        notes: "Replaces the 10% + processing structure on Discover-attributed purchases.",
      },
    ],
    formulaSteps: [
      "Direct Sale Total Fees = (10% × Subtotal + $0.50) + (2.9% × Subtotal + $0.30) = 12.9% + $0.80.",
      "Discover Marketplace Sale Fees = 30.0% × Subtotal.",
      "Net Creator Payout = Subtotal − Total Fees − Production/Fulfillment Cost.",
    ],
    workedExamples: [
      {
        title: "$29.00 Digital Template / E-Book (Direct Link)",
        salePrice: 29,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 0,
        summary:
          "Gumroad fee ($3.40) + card processing ($1.14) = $4.54 total fees (15.7%) → $24.46 net creator payout.",
      },
    ],
    faqs: [
      {
        question: "Why is my effective Gumroad fee higher than 10%?",
        answer:
          "Gumroad's 10% + $0.50 fee no longer bundles credit card processing — Stripe/PayPal processing (2.9% + $0.30) is deducted separately, making direct sales 12.9% + $0.80 total.",
      },
    ],
    tips: [
      "Avoid pricing digital products at $2–$5 on Gumroad where the $0.80 combined fixed fee takes 16%–40%; bundle micro-assets into $19–$39 packs.",
    ],
  },
};

export const PLATFORM_LIST: PlatformConfig[] = Object.values(PLATFORMS);

export const US_PLATFORMS: PlatformConfig[] = PLATFORM_LIST.filter(
  (p) => p.country === "US"
);

export const UK_PLATFORMS: PlatformConfig[] = PLATFORM_LIST.filter(
  (p) => p.country === "UK"
);

export function getPlatformBySlug(slug: string): PlatformConfig | undefined {
  return PLATFORM_LIST.find((p) => p.slug === slug);
}

export function getPlatformGroup(id: PlatformId): PlatformGroup {
  if (
    id === "tiktok-shop-uk" ||
    id === "etsy-uk" ||
    id === "amazon-uk" ||
    id === "depop-uk" ||
    id === "ebay-uk" ||
    id === "vinted-uk"
  ) {
    return "uk";
  }
  if (
    id === "depop" ||
    id === "poshmark" ||
    id === "mercari" ||
    id === "whatnot" ||
    id === "stockx" ||
    id === "goat" ||
    id === "grailed" ||
    id === "reverb" ||
    id === "tcgplayer"
  ) {
    return "resale";
  }
  if (
    id === "shopify" ||
    id === "paypal" ||
    id === "stripe" ||
    id === "gumroad"
  ) {
    return "payments";
  }
  return "flagship";
}

export const FLAGSHIP_US_PLATFORMS: PlatformConfig[] = PLATFORM_LIST.filter(
  (p) => getPlatformGroup(p.id) === "flagship"
);

export const RESALE_US_PLATFORMS: PlatformConfig[] = PLATFORM_LIST.filter(
  (p) => getPlatformGroup(p.id) === "resale"
);

export const PAYMENT_PLATFORMS: PlatformConfig[] = PLATFORM_LIST.filter(
  (p) => getPlatformGroup(p.id) === "payments"
);

export function getPlatformById(id: PlatformId): PlatformConfig {
  return PLATFORMS[id];
}
