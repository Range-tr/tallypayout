import { PlatformFaq, PlatformId } from "@/data/platforms";

export interface ComparisonPair {
  slug: string;
  platformA: PlatformId;
  platformB: PlatformId;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  verdictSummary: string;
  defaultSalePrice: number;
  defaultBuyerShipping: number;
  defaultSellerShipping: number;
  defaultItemCost: number;
  faqs: PlatformFaq[];
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    slug: "etsy-vs-shopify-fees",
    platformA: "etsy",
    platformB: "shopify",
    seoTitle: "Etsy vs. Shopify Fees (2027 Comparison & Profit Calculator)",
    seoDescription:
      "Compare 2027 Etsy US fees (~10%+ per organic order) against Shopify Payments (2.9% + $0.30 on Basic) side-by-side. Enter your item cost and price once to see real net profit.",
    headline: "Etsy vs. Shopify Fees (2027)",
    intro:
      "Should you sell on Etsy's built-in marketplace or run your own Shopify storefront? Compare exact per-order fees, payment processing, and take-home profit side-by-side.",
    verdictSummary:
      "Shopify saves roughly 7%–8% per order on direct processing fees (~3% vs. Etsy's ~10.6%+ organic), and even more if Etsy Offsite Ads trigger. However, Etsy brings organic marketplace search traffic with $0 monthly subscription, while Shopify requires a monthly plan and self-driven marketing.",
    defaultSalePrice: 40,
    defaultBuyerShipping: 5,
    defaultSellerShipping: 5,
    defaultItemCost: 12,
    faqs: [
      {
        question: "Which has lower per-order fees in 2027: Etsy or Shopify?",
        answer:
          "Shopify has significantly lower per-order fees (2.5%–2.9% + $0.30 via Shopify Payments) compared to Etsy ($0.20 listing + 6.5% transaction + 3.0% + $0.25 processing, plus potential 12%–15% Offsite Ads).",
      },
      {
        question: "When is it worth moving from Etsy to Shopify?",
        answer:
          "Many sellers keep Etsy for customer discovery and build a parallel Shopify store once repeat customers or social traffic can support Shopify's monthly subscription without paying Etsy's 6.5% transaction and Offsite Ads fees.",
      },
    ],
  },
  {
    slug: "ebay-vs-poshmark-fees",
    platformA: "ebay",
    platformB: "poshmark",
    seoTitle: "eBay vs. Poshmark Fees (2027 Reseller Profit Comparison)",
    seoDescription:
      "Compare 2027 eBay US fees (13.6% + $0.40 on taxed total) against Poshmark US fees ($2.95 under $15 / 20% at $15+). See which resale platform pays you more.",
    headline: "eBay vs. Poshmark Fees (2027)",
    intro:
      "Clothing and sneaker resellers constantly debate eBay vs. Poshmark. Plug in your item price, COGS, and shipping once to see the exact net payout difference.",
    verdictSummary:
      "On most items priced $15 and above, eBay's ~13.6% + $0.40 beats Poshmark's 20% flat commission — even after accounting for eBay charging FVF on shipping and sales tax. However, on heavy packages (up to 5 lbs), Poshmark's flat buyer-paid USPS Priority label can make shipping far simpler.",
    defaultSalePrice: 45,
    defaultBuyerShipping: 7.5,
    defaultSellerShipping: 7.5,
    defaultItemCost: 15,
    faqs: [
      {
        question: "Does eBay or Poshmark take a bigger cut in 2027?",
        answer:
          "Poshmark takes 20% of the item price on sales $15 and over ($2.95 flat under $15). eBay takes 13.6% + $0.40 on most categories (including shipping and sales tax), which usually works out to 15%–17% of item price — still lower than Poshmark's 20%.",
      },
      {
        question: "What if I use eBay Promoted Listings?",
        answer:
          "If you promote an eBay listing at 5%+ ad rate, your combined eBay fee rises to ~19%–21%, eliminating most of eBay's fee advantage over Poshmark.",
      },
    ],
  },
  {
    slug: "depop-vs-mercari-fees",
    platformA: "depop",
    platformB: "mercari",
    seoTitle: "Depop vs. Mercari Fees (2027 US Reseller Comparison)",
    seoDescription:
      "Compare 2027 Depop US (0% selling fee + 3.3% + $0.45 processing) vs. Mercari US (flat 10% selling fee, $0 processing). Side-by-side profit calculator.",
    headline: "Depop vs. Mercari Fees (2027)",
    intro:
      "Both Depop and Mercari overhauled their US seller fee structures. Compare Depop's 0% selling commission (3.3% + $0.45 processing) against Mercari's flat 10% fee side-by-side.",
    verdictSummary:
      "For organic US sales, Depop is noticeably cheaper for sellers (~3.3% + $0.45 vs. Mercari's flat 10%). If you turn on Depop's optional 12% Boosted Listing fee, Mercari's flat 10% becomes the lower-fee option.",
    defaultSalePrice: 35,
    defaultBuyerShipping: 6,
    defaultSellerShipping: 0,
    defaultItemCost: 10,
    faqs: [
      {
        question: "Which platform has lower US seller fees in 2027: Depop or Mercari?",
        answer:
          "On organic (non-boosted) US sales, Depop is lower because it charges 0% selling commission and only 3.3% + $0.45 processing, whereas Mercari charges a flat 10% selling fee on item price plus buyer-paid shipping.",
      },
      {
        question: "Does Mercari charge a payment processing fee in 2027?",
        answer:
          "No. Mercari US eliminated its separate seller payment processing fee; sellers pay only the flat 10% commission (plus $3.00 only if choosing Instant Pay instead of free ACH).",
      },
    ],
  },
  {
    slug: "ebay-vs-mercari-fees",
    platformA: "ebay",
    platformB: "mercari",
    seoTitle: "eBay vs. Mercari Fees (2027 Seller Profit Calculator)",
    seoDescription:
      "Side-by-side 2027 fee comparison between eBay US (13.6% + $0.40 on taxed total) and Mercari US (flat 10% on item + shipping). Calculate your exact take-home profit.",
    headline: "eBay vs. Mercari Fees (2027)",
    intro:
      "Cross-listing between eBay and Mercari? Compare eBay's 13.6% + $0.40 tax-inclusive FVF against Mercari's streamlined 10% flat fee.",
    verdictSummary:
      "Mercari's flat 10% fee (with no processing surcharge and no fee on sales tax) saves roughly 5%–7% of item price compared to eBay's standard 13.6% + $0.40 fee, though eBay typically offers larger global buyer search demand.",
    defaultSalePrice: 50,
    defaultBuyerShipping: 8,
    defaultSellerShipping: 8,
    defaultItemCost: 18,
    faqs: [
      {
        question: "How much cheaper is Mercari than eBay for a $50 item?",
        answer:
          "On a $50 item with $8 buyer shipping and 7% sales tax, Mercari's 10% fee is $5.80 while eBay's 13.6% + $0.40 (on $62.06 taxed total) is ~$8.84 — a $3.04 difference per order.",
      },
    ],
  },
  {
    slug: "tiktok-shop-vs-etsy-fees",
    platformA: "tiktok-shop",
    platformB: "etsy",
    seoTitle: "TikTok Shop vs. Etsy Fees (2027 US Seller Comparison)",
    seoDescription:
      "Compare 2027 TikTok Shop US (6% referral fee) vs. Etsy US ($0.20 + 6.5% + 3% + $0.25) fees side-by-side. Factor in affiliate commissions and Offsite Ads.",
    headline: "TikTok Shop vs. Etsy Fees (2027)",
    intro:
      "Expanding your handmade, beauty, or gift brand from Etsy to TikTok Shop? Compare baseline organic fees as well as creator affiliate vs. Offsite Ads economics.",
    verdictSummary:
      "On organic sales, TikTok Shop US (6% all-in referral fee) is roughly 4.5%–6% cheaper than Etsy US (~10.6%+ combined listing, transaction, and payment processing fees). However, once you add a 15% creator affiliate commission on TikTok Shop, total fees (~21%) approach Etsy's Offsite Ads rate (~25%).",
    defaultSalePrice: 32,
    defaultBuyerShipping: 5,
    defaultSellerShipping: 5,
    defaultItemCost: 9,
    faqs: [
      {
        question: "Is TikTok Shop cheaper than Etsy for US sellers in 2027?",
        answer:
          "Yes on organic sales: TikTok Shop's 6% referral fee includes payment processing and excludes sales tax, whereas Etsy combines $0.20 listing + 6.5% transaction + 3.0% + $0.25 payment processing.",
      },
    ],
  },
  {
    slug: "whatnot-vs-ebay-fees",
    platformA: "whatnot",
    platformB: "ebay",
    seoTitle: "Whatnot vs. eBay Fees (2027 Trading Cards & Collectibles)",
    seoDescription:
      "Compare 2027 Whatnot US fees (8% commission + 2.9% + $0.30 processing) vs. eBay US (13.6% / 13.25% + $0.40) for trading cards, sneakers, and collectibles.",
    headline: "Whatnot vs. eBay Fees (2027)",
    intro:
      "Selling trading cards, comics, coins, or vintage apparel? Compare Whatnot's livestream fee structure against eBay's marketplace final value fees.",
    verdictSummary:
      "Whatnot's 8% commission (4% for Coins) + 2.9% + $0.30 processing (~11%–12% effective) undercuts eBay's 13.25%–13.6% + $0.40 on most mid-to-high priced orders — and Whatnot's $1,500 commission cap delivers huge savings on high-ticket slabs and grails.",
    defaultSalePrice: 75,
    defaultBuyerShipping: 5,
    defaultSellerShipping: 0,
    defaultItemCost: 35,
    faqs: [
      {
        question: "Which is better for high-value trading cards: Whatnot or eBay?",
        answer:
          "On fees alone, Whatnot wins both below $1,500 (~11% vs. eBay's ~13.25%–13.6%) and especially above $1,500 where Whatnot drops its seller commission to 0% on the excess portion.",
      },
    ],
  },
  {
    slug: "poshmark-vs-mercari-fees",
    platformA: "poshmark",
    platformB: "mercari",
    seoTitle: "Poshmark vs. Mercari Fees (2027 US Seller Profit Calculator)",
    seoDescription:
      "Compare 2027 Poshmark US (20% / $2.95 flat) vs. Mercari US (flat 10%, $0 payment processing) side-by-side. See exact net payout on clothing & home items.",
    headline: "Poshmark vs. Mercari Fees (2027)",
    intro:
      "Both apps are staples for clothing and household resellers. Compare Mercari's flat 10% seller fee against Poshmark's 20% commission ($2.95 under $15).",
    verdictSummary:
      "Mercari beats Poshmark by nearly 10% of item price on almost every sale — and on items under $15, Mercari's 10% also undercuts Poshmark's $2.95 flat fee. Poshmark's main edge is faster fashion buyer demand and simple flat-rate shipping up to 5 lbs.",
    defaultSalePrice: 38,
    defaultBuyerShipping: 6.99,
    defaultSellerShipping: 0,
    defaultItemCost: 12,
    faqs: [
      {
        question: "How much more do I keep on Mercari than Poshmark for a $40 item?",
        answer:
          "On a $40 item (with $6 buyer shipping), Poshmark deducts $8.00 (20%) while Mercari deducts $4.60 (10% of $46) — leaving you $3.40 more profit on Mercari.",
      },
    ],
  },
  {
    slug: "poshmark-vs-depop-fees",
    platformA: "poshmark",
    platformB: "depop",
    seoTitle: "Poshmark vs. Depop Fees (2027 US Clothing Reseller Comparison)",
    seoDescription:
      "Compare 2027 Poshmark US (20% fee) against Depop US (0% selling fee + 3.3% + $0.45 processing). Calculate exact profit for vintage and streetwear.",
    headline: "Poshmark vs. Depop Fees (2027)",
    intro:
      "Selling vintage, Y2K, or streetwear? Compare Depop US's 0% selling commission against Poshmark's 20% commission side-by-side.",
    verdictSummary:
      "Depop US leaves dramatically more cash in the seller's pocket on organic sales (~3.3% + $0.45 vs. Poshmark's 20%) — often $6 to $15 more profit per $50–$100 garment.",
    defaultSalePrice: 50,
    defaultBuyerShipping: 6.99,
    defaultSellerShipping: 0,
    defaultItemCost: 15,
    faqs: [
      {
        question: "Why is Depop so much cheaper for sellers than Poshmark in 2027?",
        answer:
          "Depop removed its 10% US selling fee and shifted a marketplace fee onto buyers, leaving sellers with only 3.3% + $0.45 payment processing, whereas Poshmark still deducts 20% from the seller's sale price.",
      },
    ],
  },
  {
    slug: "ebay-vs-depop-fees",
    platformA: "ebay",
    platformB: "depop",
    seoTitle: "eBay vs. Depop Fees (2027 US Seller Profit Calculator)",
    seoDescription:
      "Compare 2027 eBay US (13.6% + $0.40) vs. Depop US (0% selling fee + 3.3% + $0.45) side-by-side to see where your vintage and fashion inventory makes more profit.",
    headline: "eBay vs. Depop Fees (2027)",
    intro:
      "Deciding whether to list vintage apparel on eBay or Depop? Compare eBay's 13.6% + $0.40 tax-inclusive fee against Depop's 0% selling commission.",
    verdictSummary:
      "Depop saves roughly 10%–12% per organic order over eBay US, making it ideal for trend-driven youth and vintage fashion. eBay still wins on broad non-fashion categories, collectibles, and global buyer reach.",
    defaultSalePrice: 45,
    defaultBuyerShipping: 7,
    defaultSellerShipping: 7,
    defaultItemCost: 14,
    faqs: [
      {
        question: "What if I boost my Depop listing — is eBay cheaper then?",
        answer:
          "With Depop's 12% Boosted Listing fee plus 3.3% + $0.45 processing (~15.3%), Depop and standard eBay US (~13.6% + $0.40 on taxed total) become nearly identical in total cost.",
      },
    ],
  },
  {
    slug: "tiktok-shop-vs-shopify-fees",
    platformA: "tiktok-shop",
    platformB: "shopify",
    seoTitle: "TikTok Shop vs. Shopify Fees (2027 US Brand Comparison)",
    seoDescription:
      "Compare 2027 TikTok Shop US (6% referral fee) against Shopify Payments (2.9% + $0.30 Basic). Understand per-order fees vs. paid ad acquisition costs.",
    headline: "TikTok Shop vs. Shopify Fees (2027)",
    intro:
      "DTC brands often run both Shopify and TikTok Shop. Compare TikTok Shop's 6% referral commission against Shopify Payments' ~2.9% + $0.30 processing.",
    verdictSummary:
      "Shopify saves ~3% per order on direct fees compared to organic TikTok Shop (6%), and saves 18%+ when TikTok Shop orders include a 15% creator affiliate commission. However, TikTok Shop offers viral in-app checkout conversion without upfront Meta/Google ad spend.",
    defaultSalePrice: 39.99,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 5,
    defaultItemCost: 10,
    faqs: [
      {
        question: "Should I price products higher on TikTok Shop than on Shopify?",
        answer:
          "Many brands keep headline prices matched to protect brand trust, or bundle 2-packs on TikTok Shop to absorb the 6% referral fee + creator affiliate commissions while keeping healthy unit margins.",
      },
    ],
  },
  {
    slug: "etsy-vs-ebay-fees",
    platformA: "etsy",
    platformB: "ebay",
    seoTitle: "Etsy vs. eBay Fees (2027 US Vintage & Handmade Comparison)",
    seoDescription:
      "Compare 2027 Etsy US ($0.20 + 6.5% + 3% + $0.25) against eBay US (13.6% + $0.40) side-by-side for vintage goods, crafts, and collectibles.",
    headline: "Etsy vs. eBay Fees (2027)",
    intro:
      "Vintage sellers and crafters frequently cross-list on both Etsy and eBay. Compare organic Etsy fees (~10.6%) against eBay's 13.6% + $0.40 FVF.",
    verdictSummary:
      "On organic sales, Etsy US (~10%–11%) is roughly 3%–4% cheaper than eBay US (13.6% + $0.40 on taxed totals). However, if an Etsy order comes through a 12% or 15% Offsite Ad, Etsy becomes significantly more expensive than an organic eBay sale.",
    defaultSalePrice: 48,
    defaultBuyerShipping: 7,
    defaultSellerShipping: 7,
    defaultItemCost: 15,
    faqs: [
      {
        question: "Is Etsy or eBay cheaper for vintage sellers in 2027?",
        answer:
          "Etsy is cheaper on organic sales (~10.6% vs. eBay's ~15%–16% effective rate on item price including tax/shipping impact), unless Etsy Offsite Ads (12%–15%) apply to the order.",
      },
    ],
  },
  {
    slug: "etsy-uk-vs-tiktok-shop-uk-fees",
    platformA: "etsy-uk",
    platformB: "tiktok-shop-uk",
    seoTitle: "Etsy UK vs. TikTok Shop UK Fees (2027 GBP Comparison)",
    seoDescription:
      "Compare 2027 Etsy UK fees (£0.16 + 6.5% + 4% + £0.20 + 0.48% regulatory fee) against TikTok Shop UK (9% VAT-incl. commission) side-by-side in GBP (£).",
    headline: "Etsy UK vs. TikTok Shop UK Fees (2027)",
    intro:
      "Selling handmade, beauty, or gifts in the United Kingdom? Compare Etsy UK's multi-layered fee stack (~12%–14%) against TikTok Shop UK's 9% commission in GBP (£).",
    verdictSummary:
      "On organic UK sales, TikTok Shop UK (9% all-in) beats Etsy UK (~11% + £0.36 combined listing, transaction, 4% payment, and 0.48% UK regulatory fee) by about 2%–4% per order. When using TikTok UK creator affiliates (10%–15%), both platforms sit in the ~19%–26% marketing-assisted band.",
    defaultSalePrice: 28,
    defaultBuyerShipping: 3.5,
    defaultSellerShipping: 3.5,
    defaultItemCost: 8,
    faqs: [
      {
        question: "Which UK platform has lower organic fees in 2027: Etsy UK or TikTok Shop UK?",
        answer:
          "TikTok Shop UK's 9% commission is lower than Etsy UK's combined organic stack (6.5% transaction + 4.0% + £0.20 payments + 0.48% UK Regulatory Operating Fee + ~£0.16 listing fee).",
      },
    ],
  },
  {
    slug: "amazon-fba-vs-shopify-fees",
    platformA: "amazon-fba",
    platformB: "shopify",
    seoTitle: "Amazon FBA vs. Shopify Fees (2027 US Brand Profit Comparison)",
    seoDescription:
      "Compare 2027 Amazon FBA US (15% referral + $3.30–$6.75 FBA pick-and-pack) against Shopify Payments (2.9% + $0.30 Basic + self-shipping) side-by-side.",
    headline: "Amazon FBA vs. Shopify Fees (2027)",
    intro:
      "Private-label brands frequently weigh Amazon FBA's built-in Prime demand against Shopify's low 2.9% + $0.30 checkout fees. Compare exact 2027 unit economics below.",
    verdictSummary:
      "Shopify keeps ~$4–$9 more net profit per order on organic or repeat customers because you avoid Amazon's 15% referral fee. However, Amazon FBA's $3.30–$4.65 standard fulfillment often beats retail USPS shipping labels and converts cold traffic without Meta/Google ad spend.",
    defaultSalePrice: 34.99,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 5.2,
    defaultItemCost: 8.5,
    faqs: [
      {
        question: "Is Amazon FBA or Shopify more profitable per unit in 2027?",
        answer:
          "On a $35 product, Shopify nets more per organic sale (~2.9% + $0.30 vs. Amazon's 15% + ~$4.65 FBA). Once you factor in paid customer acquisition (Meta/TikTok ads vs. Amazon PPC), compare Break-Even ROAS on both calculators.",
      },
    ],
  },
  {
    slug: "stockx-vs-ebay-fees",
    platformA: "stockx",
    platformB: "ebay",
    seoTitle: "StockX vs. eBay Fees (2027 Sneakers & Collectibles Comparison)",
    seoDescription:
      "Compare 2027 StockX Level 1 fees (9% + 3% processing + $5 shipping, $5 min) against eBay US fees side-by-side for sneakers, streetwear, and collectibles.",
    headline: "StockX vs. eBay Fees (2027)",
    intro:
      "Sneaker and streetwear resellers regularly decide between StockX's instant bid liquidity and eBay's authenticity guarantee. Compare exact 2027 take-home payouts.",
    verdictSummary:
      "For sneakers over $150, eBay's 8% sneaker category rate beats StockX Level 1 (12% + $5 shipping) significantly. On non-sneaker collectibles over $100, StockX (12% + $5) often edges out eBay's standard 13.6% FVF on taxed totals, while eBay wins on items under $60 where StockX's $5 minimum fee hurts.",
    defaultSalePrice: 220,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 12,
    defaultItemCost: 160,
    faqs: [
      {
        question: "Is StockX or eBay cheaper for selling $200 sneakers in 2027?",
        answer:
          "eBay's Authenticity Guarantee sneaker tier charges 8% on pairs $150+, compared to StockX Level 1's 12% combined (9% transaction + 3% processing) plus $5 inbound shipping.",
      },
    ],
  },
  {
    slug: "vinted-uk-vs-depop-uk-fees",
    platformA: "vinted-uk",
    platformB: "depop-uk",
    seoTitle: "Vinted UK vs. Depop UK Fees (2027 GBP Reseller Comparison)",
    seoDescription:
      "Compare 2027 Vinted UK (£0 seller fee) against Depop UK (0% selling + 2.9% + £0.30 processing) side-by-side in GBP (£).",
    headline: "Vinted UK vs. Depop UK Fees (2027)",
    intro:
      "Both Vinted UK and Depop UK dropped 10% selling fees, making them the top UK fashion resale apps. Compare Vinted's pure £0 payout against Depop's 2.9% + £0.30 processing.",
    verdictSummary:
      "Vinted UK lets sellers keep 100% of the sale price (£0 seller fee), beating Depop UK's 2.9% + £0.30 payment processing by ~£1–£2 per order. However, Depop UK often commands higher streetwear/vintage sale prices that can offset the small processing fee.",
    defaultSalePrice: 28,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 0.5,
    defaultItemCost: 7,
    faqs: [
      {
        question: "Which pays more in the UK in 2027: Vinted or Depop?",
        answer:
          "At the exact same listing price, Vinted UK pays slightly more because sellers pay £0 while Depop UK deducts 2.9% + £0.30 payment processing.",
      },
    ],
  },
  {
    slug: "amazon-fba-vs-walmart-fees",
    platformA: "amazon-fba",
    platformB: "walmart",
    seoTitle: "Amazon FBA vs. Walmart WFS Fees (2027 Seller Profit Comparison)",
    seoDescription:
      "Compare 2027 Amazon FBA US (15% + $3.70–$6.87 FBA + $39.99/mo) against Walmart Marketplace & WFS (6%–15% + $3.45 WFS + $0/mo) side-by-side.",
    headline: "Amazon FBA vs. Walmart WFS Fees (2027)",
    intro:
      "Compare the top two US retail marketplaces head-to-head: Amazon's Jan 15, 2027 FBA fulfillment tiers vs. Walmart Marketplace's $0-subscription referral & WFS schedule.",
    verdictSummary:
      "On standard 1 lb items, Walmart WFS ($3.45 fulfillment + 15% referral, $0/mo) nets roughly $0.30 to $1.30 more per unit than Amazon FBA ($3.70–$4.77 FBA + 15% referral), while Amazon commands larger prime search volume.",
    defaultSalePrice: 39.99,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 0.9,
    defaultItemCost: 11.5,
    faqs: [
      {
        question: "Is Walmart WFS cheaper than Amazon FBA in 2027?",
        answer:
          "Yes, for most standard-size items under 3 lbs, Walmart WFS base fulfillment fees ($3.45 for ≤1 lb) are lower than Amazon's 2027 Standard-Size FBA fees ($3.70–$4.77), and Walmart charges $0 monthly account fees.",
      },
    ],
  },
  {
    slug: "stockx-vs-goat-fees",
    platformA: "stockx",
    platformB: "goat",
    seoTitle: "StockX vs. GOAT Seller Fees (2027 Sneaker Payout Comparison)",
    seoDescription:
      "Compare 2027 StockX (9% Level 1 + 3% processing + $5 shipping) vs. GOAT (9.5% + $5 US seller fee + 2.9% cash-out fee) side-by-side on any sneaker price.",
    headline: "StockX vs. GOAT Sneaker Fees (2027)",
    intro:
      "Which sneaker marketplace actually deposits more cash into your bank account? Compare StockX Level 1–5 fees against GOAT's 9.5% + $5 + 2.9% cash-out withdrawal structure.",
    verdictSummary:
      "At identical ask prices for Level 1 sellers, StockX (12% + $5) and GOAT (~12.1% effective after the 2.9% cash-out fee + $5) pay within pennies of each other — though GOAT allows listing higher regional asks and used pairs, while high-volume StockX Level 4–5 sellers drop down to 7% + 3%.",
    defaultSalePrice: 220,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 0,
    defaultItemCost: 150,
    faqs: [
      {
        question: "Why do sellers underestimate GOAT's total fee?",
        answer:
          "GOAT quotes 9.5% + $5 up front, but charges an additional 2.9% cash-out fee when withdrawing your GOAT balance to a bank or PayPal account — bringing total effective deduction close to 12.1% + $5.",
      },
    ],
  },
  {
    slug: "stripe-vs-paypal-fees",
    platformA: "stripe",
    platformB: "paypal",
    seoTitle: "Stripe vs. PayPal Commercial Fees (2027 US & Cross-Border)",
    seoDescription:
      "Compare 2027 Stripe (2.9% + $0.30, +1.5% intl) vs. PayPal Checkout/Invoicing (3.49% + $0.49, +1.5% intl) side-by-side and calculate exact payouts.",
    headline: "Stripe vs. PayPal Fees (2027)",
    intro:
      "Compare direct payment processing costs between Stripe (2.9% + $0.30) and PayPal Commercial Checkout (3.49% + $0.49) across domestic and international orders.",
    verdictSummary:
      "Stripe saves 0.59% + $0.19 on every domestic online order compared to PayPal Checkout ($0.78 saved per $100 transaction, or $780 per $100k GMV), and Stripe's +1% FX fee beats PayPal's ~3%–4% currency conversion spread.",
    defaultSalePrice: 100,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 0,
    defaultItemCost: 25,
    faqs: [
      {
        question: "Do Stripe or PayPal refund processing fees on customer refunds?",
        answer:
          "Neither Stripe nor PayPal refunds the original card/commercial processing fee when you issue a refund to a customer.",
      },
    ],
  },
  {
    slug: "tiktok-shop-vs-temu-us-fees",
    platformA: "tiktok-shop",
    platformB: "temu-us",
    seoTitle: "TikTok Shop US vs. Temu Local Seller Fees (2027 Comparison)",
    seoDescription:
      "Compare 2027 TikTok Shop US (6% referral + creator affiliate) vs. Temu US Local-to-Local seller margins side-by-side.",
    headline: "TikTok Shop vs. Temu US Local Seller (2027)",
    intro:
      "Compare America's two fastest-growing cross-border & local-warehouse channels: TikTok Shop US (6% referral + optional creator affiliate) vs. Temu US Local Marketplace.",
    verdictSummary:
      "Temu US Local charges lower direct platform fees (0%–2.9%), but requires sharper everyday retail pricing; TikTok Shop US charges 6% (plus 10%–15% when creator-driven) while supporting higher impulse-video retail prices.",
    defaultSalePrice: 34.99,
    defaultBuyerShipping: 0,
    defaultSellerShipping: 5.2,
    defaultItemCost: 10.5,
    faqs: [
      {
        question: "Which has higher net margin per unit: TikTok Shop or Temu Local?",
        answer:
          "At the same retail price without affiliate commissions, Temu Local leaves slightly higher per-unit margin due to lower referral fees, whereas TikTok Shop often sustains a higher retail selling price through video content.",
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): ComparisonPair | undefined {
  return COMPARISON_PAIRS.find((c) => c.slug === slug);
}
