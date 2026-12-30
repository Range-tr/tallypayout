export type Locale = "en" | "zh" | "es" | "de" | "fr";

export const LOCALES: {
  code: Locale;
  label: string;
  nativeName: string;
  hreflang: string;
}[] = [
  { code: "en", label: "EN", nativeName: "English", hreflang: "en" },
  { code: "zh", label: "中文", nativeName: "简体中文", hreflang: "zh-Hans" },
  { code: "es", label: "ES", nativeName: "Español", hreflang: "es" },
  { code: "de", label: "DE", nativeName: "Deutsch", hreflang: "de" },
  { code: "fr", label: "FR", nativeName: "Français", hreflang: "fr" },
];

export interface TranslationDict {
  brandSubtitle: string;
  navUsCalc: string;
  navUkCalc: string;
  navCompare: string;
  navBulk: string;
  navProfitLab: string;
  navHistory: string;
  navAbout: string;
  navCta: string;

  // Common & Breadcrumbs
  breadcrumbHome: string;
  breadcrumbCalculators: string;
  breadcrumbCompare: string;
  breadcrumbHistory: string;
  breadcrumbBulk: string;
  breadcrumbProfitLab: string;
  yesLabel: string;
  noLabel: string;
  cancelLabel: string;

  // Hero & Homepage
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroBtnPrimary: string;
  heroBtnSecondary: string;
  heroIndexTitle: string;
  indexHikeLabel: string;
  indexCutLabel: string;
  indexSteadyLabel: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  usSectionTitle: string;
  usSectionDesc: string;
  ukSectionTitle: string;
  ukSectionDesc: string;
  openCalculator: string;
  openUkCalculator: string;
  compareHomeTitle: string;
  compareHomeDesc: string;
  compareHomeLink: string;
  scenariosTitle: string;
  scenariosDesc: string;
  comparisonsTitle: string;
  comparisonsDesc: string;
  historyBannerBadge: string;
  historyBannerTitle: string;
  historyBannerDesc: string;
  historyBannerCta: string;

  // Calculator UI
  tabForward: string;
  tabReverse: string;
  copySummary: string;
  copied: string;
  reset: string;
  shareLink: string;
  linkCopied: string;
  savePreset: string;
  savePresetPlaceholder: string;
  saveBtn: string;
  itemSalePrice: string;
  reverseTargetTitle: string;
  targetProfitBtn: string;
  targetMarginBtn: string;
  reverseHelper: string;
  shippingSetup: string;
  buyerPaysShipping: string;
  freeShippingSellerPays: string;
  itemCogsCost: string;
  sellerShippingCost: string;
  buyerShippingCharge: string;
  estSalesTax: string;
  addedCheckoutTax: string;
  categoryTier: string;
  optionalFeesTitle: string;
  tryRealExample: string;
  recommendedPrice: string;
  estNetProfit: string;
  marginLabel: string;
  roiLabel: string;
  breakEvenLabel: string;
  totalPlatformFees: string;
  effectiveRate: string;
  payoutBeforeCosts: string;
  revenueLabel: string;
  itemizedFeeBreakdown: string;
  showMath: string;
  hideMath: string;
  proMetricsTitle: string;
  maxAdCpaLabel: string;
  breakEvenRoasLabel: string;
  perMonthUnit: string;
  impactComparedTo: string;
  impactFeesVerbExtra: string;
  impactFeesVerbSave: string;
  impactPerOrder: string;
  impactOrAnnual: string;
  impactPerYearAt100: string;
  copyImpactStat: string;
  copiedStat: string;
  monthlyPlannerTitle: string;
  salesUnit: string;
  localPrivacyBadge: string;
  shortDisclaimer: string;

  // Platform-Specific Addon Labels
  addonTiktokAffiliate: string;
  addonEtsyOffsite: string;
  addonEtsyOffsiteNone: string;
  addonEtsyOffsiteUnder10k: string;
  addonEtsyOffsiteOver10k: string;
  addonEtsyRenewals: string;
  addonEtsyUkFx: string;
  addonDepopBoosted: string;
  addonEbayPromoted: string;
  addonPoshShipDiscount: string;
  addonPoshFreeShip: string;
  addonMercariInstantPay: string;
  addonShopifyStandard: string;
  addonShopifyPremium: string;
  addonShopifyIntl: string;
  addonShopifyThirdParty: string;
  addonAmazonFbaTier: string;
  addonAmazonPeak: string;
  addonAmazonPpc: string;
  addonStockxShip: string;
  addonVintedPromo: string;
  addonVintedNone: string;

  // Money Flow Sankey & Profit Health Doctor & PNG Card
  sankeyTitle: string;
  sankeyBuyerPays: string;
  sankeyNetProfit: string;
  sankeyNetLoss: string;
  sankeyCogs: string;
  sankeyPlatformFees: string;
  sankeyShipping: string;
  sankeySalesTax: string;
  sankeyLossWarning: string;
  doctorTitle: string;
  doctorScoreLabel: string;
  doctorStatusStrong: string;
  doctorStatusModerate: string;
  doctorStatusRisky: string;
  doctorStatusLoss: string;
  exportReportPng: string;
  reportCardSubtitle: string;
  reportCardWatermark: string;
  doctorCliffStockx: string;
  doctorCliffPrefix: string;
  doctorApplyBtn: string;
  doctorPriceBumpPrefix: string;
  doctorSwitchPrefix: string;
  aiStrategyBtn: string;
  aiThinking: string;
  aiBadgeEdge: string;
  aiBadgeSmartLocal: string;
  aiCopyPrompt: string;
  aiTipPricing: string;
  aiTipBundle: string;
  aiTipChannel: string;

  // Price-Band Heatmap
  heatmapBadge: string;
  heatmapTitle: string;
  heatmapSubtitle: string;
  heatmapBestLegend: string;
  heatmapWorstLegend: string;
  heatmapFootnote: string;

  // Profit Lab (Discount Trap & Bundle Builder)
  labPageBadge: string;
  labPageTitle: string;
  labPageSubtitle: string;
  labDiscountBadge: string;
  labDiscountTitle: string;
  labDiscountSubtitle: string;
  labPromoDiscount: string;
  labPromoPrice: string;
  labTrapSentence1: string;
  labTrapSentence2: string;
  labTrapSentence3: string;
  labUnprofitableDiscount: string;
  labBundleBadge: string;
  labBundleTitle: string;
  labBundleSubtitle: string;
  labExtraShip: string;
  labPackUnit: string;
  labBundlePrice: string;
  labVsSinglePack: string;

  // AI Spotlight Bar & Bulk AI Paste
  aiSpotlightTitle: string;
  aiSpotlightBadge: string;
  aiSpotlightPlaceholder: string;
  aiSpotlightBtn: string;
  aiTryExamples: string;
  aiExample1: string;
  aiExample2: string;
  aiExample3: string;
  aiOpenPrefilled: string;
  bulkAiPasteBtn: string;
  bulkAiPasteTitle: string;
  bulkAiPastePlaceholder: string;
  bulkAiParseRun: string;

  // Embed Widget Box
  embedTogglePrefix: string;
  embedToggleSuffix: string;
  embedDescription: string;
  embedCopyCode: string;
  embedCodeCopied: string;
  embedPreviewWidget: string;

  // Bulk SKU Workbench & Page
  bulkPageBadge: string;
  bulkPageTitle: string;
  bulkPageSubtitle: string;
  bulkTargetMarketplace: string;
  bulkUsGroup: string;
  bulkUkGroup: string;
  bulkCalcMode: string;
  bulkModeProfit: string;
  bulkModeTargetMargin: string;
  bulkShippingSetup: string;
  bulkBuyerPays: string;
  bulkFreeShip: string;
  bulkSalesTax: string;
  bulkKpiRevenue: string;
  bulkKpiFees: string;
  bulkKpiProfit: string;
  bulkKpiMargin: string;
  bulkProfitableUnit: string;
  bulkImportCsv: string;
  bulkExportCsv: string;
  bulkSampleCsv: string;
  bulkAddSku: string;
  bulkResetTitle: string;
  bulkColSku: string;
  bulkColPrice: string;
  bulkColTargetPct: string;
  bulkColCost: string;
  bulkColBuyerShip: string;
  bulkColSellerShip: string;
  bulkColQtyMo: string;
  bulkColListPrice: string;
  bulkColFees: string;
  bulkColNetProfit: string;
  bulkColMargin: string;
  bulkColBeRoas: string;
  bulkColMoProfit: string;
  bulkFooterPrivacy: string;
  bulkSkuCountSuffix: string;
  bulkNoticeEmpty: string;
  bulkNoticeImportedPrefix: string;
  bulkNoticeImportedMid: string;
  bulkNoticeReset: string;
  bulkNewProductPrefix: string;

  // Multi-Platform Compare & Page
  comparePageBadge: string;
  comparePageTitle: string;
  comparePageSubtitle: string;
  compareGuidesTitle: string;
  compareGuidesSubtitle: string;
  compareSideBySideCta: string;
  compareInputTitle: string;
  compareInputSubtitle: string;
  salePriceShort: string;
  itemCostShort: string;
  buyerShipShort: string;
  sellerShipShort: string;
  taxShort: string;
  sortProfit: string;
  sortFees: string;
  colPlatform: string;
  colTotalFees: string;
  colEffFee: string;
  colNetProfit: string;
  colMargin: string;
  colAction: string;
  bestPayoutBadge: string;
  vsBest: string;
  customizeBtn: string;
  compareFooterBaseline: string;
  compareFooterEngine: string;

  // Pair Comparison Page
  pairVerdictPrefix: string;
  pairFeesSuffix: string;
  pairFullCalculator: string;
  pairFeeOnTax: string;
  pairFeeOnShipping: string;
  pairBottomCtaTitle: string;
  pairBottomCtaDesc: string;
  pairBottomCtaBtn: string;

  // Calculator Detail Page Sections
  calcScheduleSuffix: string;
  calcOfficialTitleSuffix: string;
  calcReferenceLabel: string;
  calcCompareOtherBtn: string;
  calcTableFeeType: string;
  calcTableRate: string;
  calcTableAppliesTo: string;
  calcTableDetails: string;
  calcFormulaHeadingPrefix: string;
  calcFormulaHeadingSuffix: string;
  calcTipsHeadingPrefix: string;
  calcTipsHeadingSuffix: string;
  calcExamplesHeadingPrefix: string;
  calcExamplesHeadingSuffix: string;
  calcExamplePrice: string;
  calcExampleShip: string;
  calcExampleCogs: string;
  calcFaqHeadingSuffix: string;
  calcRelatedComparePrefix: string;
  calcRelatedCompareSuffix: string;
  calcExploreOthersTitle: string;

  // Fee History Page & Charts
  historyPageBadge: string;
  historyPageTitle: string;
  historyPageSubtitle: string;
  historySectionTitle: string;
  historySectionSubtitle: string;
  historyViewAll: string;
  badgeIncrease: string;
  badgeDecrease: string;
  badgeRestructure: string;
  beforeLabel: string;
  afterLabel: string;
  filterAll: string;
  filterIncrease: string;
  filterDecrease: string;
  filterRestructure: string;
  filterRegionAll: string;
  chartPlatformsTitle: string;
  chartCompareLabel: string;
  chartCompareNone: string;
  chartSinceLabel: string;
  chartVsLabel: string;
  chartPeriodLow: string;
  chartPeriodHigh: string;
  chartCurrentRate: string;
  chartOpenCalcPrefix: string;
  chartOpenCalcSuffix: string;

  // Footer
  footerLocalBadge: string;
  footerColCalculators: string;
  footerFeeCalcSuffix: string;
  footerColCompareHistory: string;
  footerLinkMatrix: string;
  footerLinkBulk: string;
  footerLinkProfitLab: string;
  footerLinkHistory: string;
  footerColCompliance: string;
  footerLinkAbout: string;
  footerLinkDisclaimer: string;
  footerLinkPrivacy: string;
  footerLinkTerms: string;
  footerLinkContact: string;
  footerDisclaimerHeading: string;
  footerAuditedPrefix: string;
  footerAuditedDate: string;
  footerTrademarksNote: string;

  // About & Contact & 404
  aboutBadge: string;
  aboutTitlePrefix: string;
  aboutLead: string;
  aboutWhyTitle: string;
  aboutWhyBody: string;
  aboutMethodTitle: string;
  aboutMethod1Title: string;
  aboutMethod1Body: string;
  aboutMethod2Title: string;
  aboutMethod2Body: string;
  aboutMethod3Title: string;
  aboutMethod3Body: string;
  aboutMethod4Title: string;
  aboutMethod4Body: string;
  aboutSpotTitle: string;
  aboutSpotBodyPrefix: string;
  aboutSpotLinkLabel: string;

  contactTitlePrefix: string;
  contactLead: string;
  contactEmailTitle: string;
  contactEmailDesc: string;
  contactUpdateTitle: string;
  contactUpdateDesc: string;
  contactUpdateCta: string;
  contactNoteLabel: string;
  contactNoteBody: string;

  notFoundBadge: string;
  notFoundTitle: string;
  notFoundDesc: string;
  notFoundBackHome: string;
  notFoundPopularTitle: string;

  // Localized Hub SEO
  hubSeoTitle: string;
  hubSeoDescription: string;
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    brandSubtitle: "2026 Seller Fee Matrix",
    navUsCalc: "US Calculators",
    navUkCalc: "UK (£)",
    navCompare: "Compare",
    navBulk: "Bulk CSV",
    navProfitLab: "Profit Lab",
    navHistory: "Fee History",
    navAbout: "About",
    navCta: "Compare Profit",

    breadcrumbHome: "Home",
    breadcrumbCalculators: "Calculators",
    breadcrumbCompare: "Compare",
    breadcrumbHistory: "Fee Change History",
    breadcrumbBulk: "Bulk SKU Calculator",
    breadcrumbProfitLab: "Profit Lab",
    yesLabel: "Yes",
    noLabel: "No",
    cancelLabel: "Cancel",

    heroBadge:
      "15 US & UK Marketplaces Audited for 2026 • 100% Free & Browser-Local",
    heroTitleStart: "Know your exact seller profit",
    heroTitleHighlight: "before you list.",
    heroSubtitle:
      "Accurate 2026 US ($) & UK (£) marketplace fee calculators, reverse-pricing target solvers, historical fee timelines, and cross-platform profit comparisons.",
    heroBtnPrimary: "Pick a Platform Calculator",
    heroBtnSecondary: "Compare All Platforms",
    heroIndexTitle: "2026 Fee Index (US)",
    indexHikeLabel: "hike",
    indexCutLabel: "cut",
    indexSteadyLabel: "Steady",
    pillar1Title: "Reverse Pricing Solver",
    pillar1Desc:
      "Enter your item cost and target profit or margin — we solve the exact listing price even across piecewise fee cliffs.",
    pillar2Title: "Hidden Fees & History",
    pillar2Desc:
      "Models sales tax impact, Etsy UK 0.48% Regulatory Fee, Offsite Ads (12%/15%), Depop 12% Boosted, and tracks 2022–2026 fee hikes.",
    pillar3Title: "Private & Instant",
    pillar3Desc:
      "Every calculation runs 100% locally inside your browser. Zero accounts, zero paywalls, and no cost data sent to any server.",
    usSectionTitle: "US Marketplace Fee Calculators ($)",
    usSectionDesc:
      "10 major US platforms (incl. Amazon FBA & StockX) with granular ad toggles, live Money Flow Sankey, reverse pricing, and 2026 rate tables.",
    ukSectionTitle: "UK Marketplace Fee Calculators (£)",
    ukSectionDesc:
      "5 dedicated UK schedules including TikTok Shop UK 9%, Etsy UK 0.48% Regulatory Fee, Vinted UK £0, Depop UK, and eBay UK 0% Private Seller.",
    openCalculator: "Open Calculator",
    openUkCalculator: "Open UK Calculator",
    compareHomeTitle: "Where Does Your Product Earn the Most?",
    compareHomeDesc:
      "Switch between US ($) and UK (£) marketplaces to compare take-home profit side-by-side from a single cost entry.",
    compareHomeLink: "Open Full Comparison Page",
    scenariosTitle: "Specialized Seller Scenarios (POD, Digital & Affiliates)",
    scenariosDesc:
      "Pre-configured calculators for Printful, Printify, digital downloads, trading cards, and creator affiliate campaigns.",
    comparisonsTitle: "Head-to-Head Marketplace Fee Comparisons",
    comparisonsDesc:
      "Side-by-side 2026 fee tables and interactive calculators for the most cross-listed platform pairs.",
    historyBannerBadge: "2018 – 2026 Interactive Stock-Style Curves",
    historyBannerTitle: "2022–2026 Marketplace Fee Change Tracker",
    historyBannerDesc:
      "See how TikTok Shop, Etsy, eBay, Depop, Mercari, and Poshmark changed their seller fees over time — from 0% fee experiments to 2026 hikes.",
    historyBannerCta: "Explore Full Fee History",

    tabForward: "Fee & Profit Calculator",
    tabReverse: "Reverse Pricing",
    copySummary: "Copy Summary",
    copied: "Copied!",
    reset: "Reset",
    shareLink: "Share Link",
    linkCopied: "Link Copied",
    savePreset: "Save Preset",
    savePresetPlaceholder: "e.g. Bella Tee",
    saveBtn: "Save",
    itemSalePrice: "Item Sale Price",
    reverseTargetTitle: "Reverse Pricing Target",
    targetProfitBtn: "Target Profit",
    targetMarginBtn: "Target Margin (%)",
    reverseHelper:
      "Solves the exact listing price needed to keep your target profit or margin after every platform fee, shipping cost, and tax impact.",
    shippingSetup: "Shipping Setup",
    buyerPaysShipping: "Buyer Pays Shipping",
    freeShippingSellerPays: "Free Shipping (Seller Pays)",
    itemCogsCost: "Item / COGS Cost",
    sellerShippingCost: "Seller Label & Packaging",
    buyerShippingCharge: "Shipping Charged to Buyer",
    estSalesTax: "Est. Buyer Sales Tax (%)",
    addedCheckoutTax: "Added Checkout Tax (%)",
    categoryTier: "Category / Fee Tier",
    optionalFeesTitle: "Optional Fees & Ad Settings",
    tryRealExample: "Try a Real Example:",
    recommendedPrice: "Recommended Listing Price",
    estNetProfit: "Estimated Net Profit",
    marginLabel: "Margin",
    roiLabel: "ROI",
    breakEvenLabel: "Break-Even",
    totalPlatformFees: "Total Platform Fees",
    effectiveRate: "effective rate",
    payoutBeforeCosts: "Payout Before Costs",
    revenueLabel: "Revenue",
    itemizedFeeBreakdown: "Itemized Fee Breakdown",
    showMath: "Show math",
    hideMath: "Hide math",
    proMetricsTitle: "Paid Ads ROAS, Volume & Fee Hike Impact",
    maxAdCpaLabel: "Max Ad CPA",
    breakEvenRoasLabel: "Break-Even ROAS",
    perMonthUnit: "/mo",
    impactComparedTo: "Compared to",
    impactFeesVerbExtra: "2026 fees cost an extra",
    impactFeesVerbSave: "2026 fees save",
    impactPerOrder: "/order",
    impactOrAnnual: "— or",
    impactPerYearAt100: "/year at 100 sales/mo.",
    copyImpactStat: "Copy impact stat",
    copiedStat: "Copied stat!",
    monthlyPlannerTitle: "Monthly Net Profit Volume Planner",
    salesUnit: "sales",
    localPrivacyBadge: "Calculated locally in your browser — zero data uploaded.",
    shortDisclaimer:
      "Independent third-party estimator not affiliated with any marketplace. Results are for reference only and do not constitute financial or tax advice.",

    addonTiktokAffiliate: "Creator Affiliate Commission",
    addonEtsyOffsite: "Offsite Ads",
    addonEtsyOffsiteNone: "None (0%)",
    addonEtsyOffsiteUnder10k: "Under $10k/yr (15%)",
    addonEtsyOffsiteOver10k: "Over $10k/yr (12%)",
    addonEtsyRenewals: "Listing Renewals",
    addonEtsyUkFx: "Currency Conversion Fee (+2.5%)",
    addonDepopBoosted: "Boosted Listing (+12%)",
    addonEbayPromoted: "Promoted Listings Ad Rate",
    addonPoshShipDiscount: "Seller Shipping Discount",
    addonPoshFreeShip: "Free ($7.97)",
    addonMercariInstantPay: "Instant Pay Withdrawal ($3.00)",
    addonShopifyStandard: "Standard Card",
    addonShopifyPremium: "Premium / Amex (+0.6%)",
    addonShopifyIntl: "International Card (+1.0%)",
    addonShopifyThirdParty: "3rd-Party Payment Provider",
    addonAmazonFbaTier: "2026 FBA Fulfillment Tier",
    addonAmazonPeak: "Fuel & Holiday Peak Surcharge (+3.5% + $0.35)",
    addonAmazonPpc: "Amazon PPC Ad Spend (TACoS)",
    addonStockxShip: "US Inbound Seller Shipping ($5.00)",
    addonVintedPromo: "Optional Bump / Spotlight",
    addonVintedNone: "Organic (£0)",

    sankeyTitle: "Live Cashflow Money Flow",
    sankeyBuyerPays: "Buyer Total",
    sankeyNetProfit: "Your Net Profit",
    sankeyNetLoss: "Net Loss",
    sankeyCogs: "Item COGS",
    sankeyPlatformFees: "Platform Fees",
    sankeyShipping: "Shipping Label",
    sankeySalesTax: "Sales Tax",
    sankeyLossWarning: "Unprofitable order — net loss per sale",
    doctorTitle: "Profit Health Score",
    doctorScoreLabel: "Health Score",
    doctorStatusStrong: "Strong unit economics — ready for paid ads",
    doctorStatusModerate: "Healthy organic margin — watch paid ad CPA",
    doctorStatusRisky: "Tight margin — optimize price or bundle first",
    doctorStatusLoss: "Negative profit — raise price or cut costs",
    exportReportPng: "Export Card PNG",
    reportCardSubtitle: "2026 Profit Snapshot",
    reportCardWatermark: "Calculated 100% locally · 2026 Audited Fee Schedules",
    doctorCliffStockx: "Under $55.56 triggers StockX's $5.00 minimum fee floor — consider eBay or Depop.",
    doctorCliffPrefix: "Fee cliff detected! Pricing at",
    doctorApplyBtn: "Apply",
    doctorPriceBumpPrefix: "Raise price",
    doctorSwitchPrefix: "Same SKU on",
    aiStrategyBtn: "AI Pricing Tips",
    aiThinking: "Analyzing…",
    aiBadgeEdge: "Cloudflare Workers AI",
    aiBadgeSmartLocal: "Smart Profit Engine",
    aiCopyPrompt: "Copy ChatGPT Prompt",
    aiTipPricing: "Charm Pricing",
    aiTipBundle: "2-Pack Bundle",
    aiTipChannel: "Channel Strategy",

    heatmapBadge: "Cross-Platform Fee Atlas",
    heatmapTitle: "Price-Band Winner Matrix ($12 → $2,000)",
    heatmapSubtitle:
      "See which marketplace charges the lowest effective fee rate at every price tier — including $15 cliffs and $1,500 caps.",
    heatmapBestLegend: "Lowest Fee / Best Payout",
    heatmapWorstLegend: "Highest Effective Fee",
    heatmapFootnote: "Organic baseline rates (excl. optional paid ads).",

    labPageBadge: "Promo Trap Curve & Bundle Optimizer • 15 Marketplaces",
    labPageTitle: "Discount, Bundle & Paid Ads Profit Lab",
    labPageSubtitle:
      "Test how 5%–40% OFF sales erode unit profit, calculate exact volume lift required to break even, and build high-margin 2-Pack & 3-Pack bundles.",
    labDiscountBadge: "Promo Discount Trap Simulator",
    labDiscountTitle: "How Much Extra Volume Does a Sale Require?",
    labDiscountSubtitle:
      "Drag the discount slider to see your exact profit decay curve and break-even sales surge.",
    labPromoDiscount: "Promo Discount",
    labPromoPrice: "Discounted Sale Price",
    labTrapSentence1: "This discount cuts unit profit by",
    labTrapSentence2: ", so you must sell",
    labTrapSentence3: "more units just to earn the same total profit.",
    labUnprofitableDiscount: "Warning: This discount pushes unit profit below $0!",
    labBundleBadge: "Multi-Pack Profit Multiplier",
    labBundleTitle: "1-Pack vs. 2-Pack vs. 3-Pack Bundle Builder",
    labBundleSubtitle:
      "Paying your shipping label and per-order fixed fee once per checkout dramatically multiplies net profit.",
    labExtraShip: "Extra Ship",
    labPackUnit: "Pack",
    labBundlePrice: "Bundle Price",
    labVsSinglePack: "profit vs. 1-pack",

    aiSpotlightTitle: "One-Sentence Profit Copilot",
    aiSpotlightBadge: "Natural language → Exact 2026 math",
    aiSpotlightPlaceholder:
      "e.g. $9 mug sold for $34.99 free shipping $5.50 label, Etsy vs TikTok 15% affiliate vs Amazon FBA",
    aiSpotlightBtn: "Compare Now",
    aiTryExamples: "Try:",
    aiExample1: "$9 mug sold for $34.99 free shipping $5.50 label, Etsy vs TikTok 15% affiliate",
    aiExample2: "$180 sneakers sold for $240 on StockX vs eBay vs Depop",
    aiExample3: "£7 vintage jacket sold for £32 on Vinted UK vs Depop UK vs Etsy UK",
    aiOpenPrefilled: "Open Pre-Filled",
    bulkAiPasteBtn: "AI Paste Quotes",
    bulkAiPasteTitle: "Paste messy supplier quotes or chat text (one item per line)",
    bulkAiPastePlaceholder:
      "Graphic Hoodie cost $11 sell $39.99 qty 60\nCeramic Mug cost $5.50 sell $24.99 qty 45\nTote Bag cost $4 sell $22 qty 80",
    bulkAiParseRun: "Convert to SKU Rows",

    embedTogglePrefix: "Embed this",
    embedToggleSuffix: "Calculator on your blog or newsletter (Free)",
    embedDescription:
      "Writing a seller guide on WordPress, Substack, Ghost, or Notion? Copy the responsive embed code below to offer a live 2026 calculator directly inside your article — always kept up to date.",
    embedCopyCode: "Copy Embed Code",
    embedCodeCopied: "Embed Code Copied!",
    embedPreviewWidget: "Preview Widget",

    bulkPageBadge: "CSV Import & Excel Export • Auto-Saved Locally",
    bulkPageTitle: "Bulk SKU Profit & Pricing Workbench",
    bulkPageSubtitle:
      "Drop in your product catalog CSV or edit rows inline to calculate 2026 platform fees, reverse target-margin retail prices, Break-Even ROAS, and monthly portfolio profit across up to 500 SKUs at once.",
    bulkTargetMarketplace: "Target Marketplace",
    bulkUsGroup: "United States (USD $)",
    bulkUkGroup: "United Kingdom (GBP £)",
    bulkCalcMode: "Calculation Mode",
    bulkModeProfit: "Profit Check",
    bulkModeTargetMargin: "Target Margin",
    bulkShippingSetup: "Shipping Setup",
    bulkBuyerPays: "Buyer Pays",
    bulkFreeShip: "Free Ship",
    bulkSalesTax: "Sales Tax (%)",
    bulkKpiRevenue: "Est. Monthly Revenue",
    bulkKpiFees: "Est. Monthly Fees",
    bulkKpiProfit: "Est. Monthly Net Profit",
    bulkKpiMargin: "Portfolio Avg. Margin",
    bulkProfitableUnit: "profitable",
    bulkImportCsv: "Import CSV",
    bulkExportCsv: "Export Excel / CSV",
    bulkSampleCsv: "Sample CSV",
    bulkAddSku: "Add SKU",
    bulkResetTitle: "Reset to sample SKUs",
    bulkColSku: "SKU / Product",
    bulkColPrice: "Price",
    bulkColTargetPct: "Target %",
    bulkColCost: "Cost",
    bulkColBuyerShip: "Buyer Ship",
    bulkColSellerShip: "Seller Ship",
    bulkColQtyMo: "Qty/Mo",
    bulkColListPrice: "List Price",
    bulkColFees: "Fees",
    bulkColNetProfit: "Net Profit",
    bulkColMargin: "Margin",
    bulkColBeRoas: "BE ROAS",
    bulkColMoProfit: "Mo. Profit",
    bulkFooterPrivacy:
      "Drag & drop any CSV file above. All SKU data is auto-saved locally in your browser — never uploaded.",
    bulkSkuCountSuffix: "SKUs",
    bulkNoticeEmpty: "No valid rows found in CSV. Check column format.",
    bulkNoticeImportedPrefix: "Imported",
    bulkNoticeImportedMid: "SKUs from",
    bulkNoticeReset: "Reset to 5 sample SKUs.",
    bulkNewProductPrefix: "New Product",

    comparePageBadge: "15-Platform US & UK Profit Matrix • 2026 Rates",
    comparePageTitle: "Multi-Platform Seller Fee & Profit Comparison",
    comparePageSubtitle:
      "Wondering where a product makes the highest net profit? Enter your economics once to rank US ($) or UK (£) marketplaces side-by-side.",
    compareGuidesTitle: "Head-to-Head Marketplace Fee Guides",
    compareGuidesSubtitle:
      "Deep-dive comparisons between the most frequently cross-listed platforms.",
    compareSideBySideCta: "Compare Side-by-Side",
    compareInputTitle: "Enter Your Product Economics Once",
    compareInputSubtitle:
      "Compare 2026 baseline organic fees across marketplaces instantly.",
    salePriceShort: "Sale Price",
    itemCostShort: "Item Cost",
    buyerShipShort: "Buyer Ship",
    sellerShipShort: "Seller Ship",
    taxShort: "Sales Tax (%)",
    sortProfit: "Sort: Profit",
    sortFees: "Sort: Lowest Fees",
    colPlatform: "Platform",
    colTotalFees: "Total Fees",
    colEffFee: "Eff. Fee %",
    colNetProfit: "Net Profit",
    colMargin: "Margin",
    colAction: "Calculator",
    bestPayoutBadge: "Best Payout",
    vsBest: "vs #1",
    customizeBtn: "Customize",
    compareFooterBaseline: "Baseline organic rates shown.",
    compareFooterEngine: "Local Engine",

    pairVerdictPrefix: "2026 Fee Verdict:",
    pairFeesSuffix: "Fees",
    pairFullCalculator: "Full Calculator",
    pairFeeOnTax: "Fee on buyer sales tax:",
    pairFeeOnShipping: "Fee on buyer shipping:",
    pairBottomCtaTitle:
      "Want to compare across all 12 US & UK marketplaces at once?",
    pairBottomCtaDesc:
      "Switch between US ($) and UK (£) profit matrices to see every platform ranked together.",
    pairBottomCtaBtn: "Open Full Profit Matrix",

    calcScheduleSuffix: "Schedule",
    calcOfficialTitleSuffix: "Official Fee Breakdown",
    calcReferenceLabel: "Reference:",
    calcCompareOtherBtn: "Compare vs. Other Platforms",
    calcTableFeeType: "Fee Type",
    calcTableRate: "2026 Rate",
    calcTableAppliesTo: "Applies To",
    calcTableDetails: "Key Details",
    calcFormulaHeadingPrefix: "Step-by-Step",
    calcFormulaHeadingSuffix: "Fee Formula",
    calcTipsHeadingPrefix: "Practical Margin Tips for",
    calcTipsHeadingSuffix: "Sellers",
    calcExamplesHeadingPrefix: "Real-World",
    calcExamplesHeadingSuffix: "Pricing Examples",
    calcExamplePrice: "Price",
    calcExampleShip: "Buyer Ship",
    calcExampleCogs: "COGS",
    calcFaqHeadingSuffix: "Seller Fee FAQs (2026)",
    calcRelatedComparePrefix: "Compare",
    calcRelatedCompareSuffix: "Against Other Marketplaces",
    calcExploreOthersTitle: "Explore Other 2026 Fee Calculators",

    historyPageBadge: "2018 – 2026 Audited Fee Index",
    historyPageTitle: "Marketplace Seller Fee Change Tracker",
    historyPageSubtitle:
      "Explore interactive step-trend curves and audited policy milestones from 2018 through 2026 — watch TikTok Shop jump to 6% (US) and 9% (UK), Mercari’s 0% → 10% reversal, Depop’s 10% fee elimination, and eBay’s step-by-step climb to 13.6%.",
    historySectionTitle: "Historical Fee Changes (2018–2026)",
    historySectionSubtitle:
      "Verified timeline of official commission hikes, fee cuts, and policy shifts.",
    historyViewAll: "View All-Platform Fee Tracker",
    badgeIncrease: "Fee Increase",
    badgeDecrease: "Fee Reduction",
    badgeRestructure: "Policy Shift",
    beforeLabel: "Before",
    afterLabel: "After",
    filterAll: "All Changes",
    filterIncrease: "Fee Increases",
    filterDecrease: "Fee Reductions",
    filterRestructure: "Policy Shifts",
    filterRegionAll: "All (US & UK)",
    chartPlatformsTitle: "Platforms",
    chartCompareLabel: "Compare:",
    chartCompareNone: "None",
    chartSinceLabel: "since",
    chartVsLabel: "vs",
    chartPeriodLow: "Period Low",
    chartPeriodHigh: "Period High",
    chartCurrentRate: "2026 Current",
    chartOpenCalcPrefix: "Open",
    chartOpenCalcSuffix: "Calculator",

    footerLocalBadge: "100% Browser-Local",
    footerColCalculators: "US ($) & UK (£) Calculators",
    footerFeeCalcSuffix: "Fee Calculator",
    footerColCompareHistory: "Compare & Fee History",
    footerLinkMatrix: "15-Platform Profit Matrix",
    footerLinkBulk: "Bulk SKU CSV Workbench",
    footerLinkProfitLab: "Discount & Bundle Profit Lab",
    footerLinkHistory: "2022–2026 Fee Change Tracker",
    footerColCompliance: "Compliance & Info",
    footerLinkAbout: "About & Methodology",
    footerLinkDisclaimer: "Disclaimer & FTC Disclosure",
    footerLinkPrivacy: "Privacy Policy",
    footerLinkTerms: "Terms of Service",
    footerLinkContact: "Contact & Fee Updates",
    footerDisclaimerHeading: "Independent Third-Party Disclaimer",
    footerAuditedPrefix: "Fee schedules audited:",
    footerAuditedDate: "December 2026",
    footerTrademarksNote:
      "All third-party trademarks belong to their respective owners and are used strictly for descriptive reference.",

    aboutBadge: "Independent Seller Tooling",
    aboutTitlePrefix: "About",
    aboutLead:
      "is an independent, browser-based financial calculator suite designed to help resellers, handmade creators, livestream sellers, print-on-demand shops, and DTC brands understand their true net profit before listing a product.",
    aboutWhyTitle: "Why We Built This Tool",
    aboutWhyBody:
      "Many marketplace fee calculators online rely on outdated fee rates, ignore sales tax impact on payment processing, or omit optional marketing deductions like Etsy Offsite Ads, Depop Boosted Listings, and TikTok Shop creator affiliate commissions. We built this suite to give sellers transparent, formula-backed numbers — including Reverse Pricing, Bulk CSV pricing, and 2018–2026 fee change timelines — without paywalls or sign-up gates.",
    aboutMethodTitle: "Our Calculation & Audit Methodology",
    aboutMethod1Title: "Public Official Schedules:",
    aboutMethod1Body:
      "Every US ($) and UK (£) fee schedule is modeled from publicly available official platform documentation.",
    aboutMethod2Title: "Tax & Regulatory Precision:",
    aboutMethod2Body:
      "We distinguish between platforms that assess fees on buyer sales tax and shipping and those that exclude tax, plus UK-specific fees such as Etsy UK’s 0.48% Regulatory Operating Fee.",
    aboutMethod3Title: "Piecewise Reverse Pricing:",
    aboutMethod3Body:
      "Our solver accurately handles real fee thresholds and caps (Poshmark $15, eBay $10/$7,500, Whatnot $1,500, Etsy $100 Offsite Ads cap).",
    aboutMethod4Title: "100% Client-Side Privacy:",
    aboutMethod4Body:
      "Your product costs, margins, CSV spreadsheets, and pricing inputs never leave your browser.",
    aboutSpotTitle: "Spot a Marketplace Fee Change?",
    aboutSpotBodyPrefix:
      "Platforms update fee schedules regularly. If you notice a rate change or regional nuance we should add, please reach out via our",
    aboutSpotLinkLabel: "Contact page",

    contactTitlePrefix: "Contact",
    contactLead:
      "Have a marketplace fee change to report, a category rate you would like us to add, or feedback on a calculator? We welcome seller input.",
    contactEmailTitle: "General Email",
    contactEmailDesc:
      "For general inquiries, partnership questions, or privacy requests:",
    contactUpdateTitle: "Report a Fee Schedule Update",
    contactUpdateDesc:
      "Spotted a recent policy change on TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari, or Shopify? Email us with a link to the official announcement and we will audit it promptly.",
    contactUpdateCta: "Send Fee Update Report →",
    contactNoteLabel: "Note:",
    contactNoteBody:
      "is an independent calculator website. We cannot access your marketplace seller account, dispute payouts, or modify orders on any platform.",

    notFoundBadge: "404 • Page Not Found",
    notFoundTitle: "We couldn't find that calculator page.",
    notFoundDesc:
      "The link may have moved, or the URL may have a typo. Jump straight back to our 2026 seller fee calculators or the 12-platform profit matrix.",
    notFoundBackHome: "Back to Home",
    notFoundPopularTitle: "Popular 2026 Calculators",

    hubSeoTitle:
      "TallyPayout — 2026 US & UK E-Commerce Seller Fee & Profit Calculators",
    hubSeoDescription:
      "Calculate exact 2026 US & UK marketplace fees, reverse-pricing targets, historical fee changes, and cross-platform profit for TikTok Shop, Etsy, Whatnot, Depop, eBay, Poshmark, Mercari, and Shopify.",
  },

  zh: {
    brandSubtitle: "2026 跨境电商费率矩阵",
    navUsCalc: "美国站计算器",
    navUkCalc: "英国站 (£)",
    navCompare: "多平台对比",
    navBulk: "批量选品表",
    navProfitLab: "利润沙盘",
    navHistory: "历史费率",
    navAbout: "关于本站",
    navCta: "跨平台比价",

    breadcrumbHome: "首页",
    breadcrumbCalculators: "费率计算器",
    breadcrumbCompare: "多平台对比",
    breadcrumbHistory: "历史费率变更",
    breadcrumbBulk: "批量 SKU 选品表",
    breadcrumbProfitLab: "折扣与套装沙盘",
    yesLabel: "计入",
    noLabel: "不计入",
    cancelLabel: "取消",

    heroBadge: "覆盖 15 个美/英主流平台 2026 最新费率 • 纯前端本地免费计算",
    heroTitleStart: "上架之前，先算清",
    heroTitleHighlight: "每一单真实净利润。",
    heroSubtitle:
      "专为跨境电商卖家、二手转卖（Reseller）、直播带货与 POD 按需印刷卖家打造：覆盖美区（$）与英区（£）2026 官方费率、目标利润反推定价、平台历史费率演变与跨平台同屏利润对比。",
    heroBtnPrimary: "选择平台计算器",
    heroBtnSecondary: "对比全部平台利润",
    heroIndexTitle: "2026 平台费率指数（美区）",
    indexHikeLabel: "上调",
    indexCutLabel: "下调",
    indexSteadyLabel: "保持稳定",
    pillar1Title: "目标利润反推定价",
    pillar1Desc:
      "输入采购成本、运费和目标净赚金额/利润率，自动精准反推出应该标价多少（自动处理分段费率断点）。",
    pillar2Title: "隐藏成本 + 历史费率追踪",
    pillar2Desc:
      "精准计入消费税对通道费的影响、Etsy 英国 0.48% 监管费、站外广告、达人佣金，并完整收录 2022–2026 平台涨跌费史。",
    pillar3Title: "100% 浏览器本地隐私",
    pillar3Desc:
      "所有计算完全在您的浏览器本地执行，无需注册登录，绝不收集或上传您的进货成本与定价数据。",
    usSectionTitle: "美国站平台费率计算器（USD $）",
    usSectionDesc:
      "覆盖 10 大美国热门平台（含 Amazon FBA 与 StockX），支持资金流向桑基图、利润体检分、广告开关与 2026 最新费率表。",
    ukSectionTitle: "英国站平台费率计算器（GBP £）",
    ukSectionDesc:
      "覆盖 5 大英国平台：含 Vinted UK £0 佣金、TikTok Shop 英区 9%、Etsy 英区 0.48% 监管费、Depop 英区与 eBay 英区个人 0%。",
    openCalculator: "打开计算器",
    openUkCalculator: "打开英国站计算器",
    compareHomeTitle: "同一件货，挂哪个平台最赚钱？",
    compareHomeDesc:
      "输入一次成本、售价和运费，一键切换美国站（$）或英国站（£），横排对比各平台扣除手续费后的真实到手净利润。",
    compareHomeLink: "打开完整对比页",
    scenariosTitle: "热门细分场景计算器（POD / 数字商品 / 达人带货）",
    scenariosDesc:
      "预填 Printful、Printify、Etsy 数字模板、球星卡直播与 TikTok 达人带货常用成本参数。",
    comparisonsTitle: "热门平台两两费率对比",
    comparisonsDesc:
      "针对多平台铺货卖家，直观对比两个平台 2026 费率结构与真实到手差价。",
    historyBannerBadge: "2018 – 2026 股市级交互费率走势曲线",
    historyBannerTitle: "2022–2026 欧美电商平台历史费率变更档案",
    historyBannerDesc:
      "完整记录 TikTok Shop 从 2% 涨到 6%/9%、Etsy 英国监管费涨至 0.48%、Depop 取消 10% 佣金、Mercari 与 Poshmark 费率反转等关键历史节点。",
    historyBannerCta: "查看完整历史费率变更",

    tabForward: "费率与利润计算",
    tabReverse: "反推定价（目标利润）",
    copySummary: "复制核算明细",
    copied: "已复制！",
    reset: "重置默认",
    shareLink: "复制分享链接",
    linkCopied: "链接已复制",
    savePreset: "存为产品预设",
    savePresetPlaceholder: "例如：纯棉卫衣",
    saveBtn: "保存",
    itemSalePrice: "商品售价",
    reverseTargetTitle: "反推定价目标设置",
    targetProfitBtn: "目标净利润",
    targetMarginBtn: "目标利润率 (%)",
    reverseHelper:
      "自动反推出在当前平台扣除所有佣金、通道费、运费和税费影响后，达成目标利润所需的最低商品标价。",
    shippingSetup: "运费承担方式",
    buyerPaysShipping: "买家付运费",
    freeShippingSellerPays: "包邮（卖家承担）",
    itemCogsCost: "商品采购 / 制作成本",
    sellerShippingCost: "卖家实际物流与包材费",
    buyerShippingCharge: "向买家收取的运费",
    estSalesTax: "预估买家消费税 (%)",
    addedCheckoutTax: "额外结算税率 (%)",
    categoryTier: "类目 / 套餐费率档位",
    optionalFeesTitle: "可选推广费与附加费开关",
    tryRealExample: "一键套用真实案例：",
    recommendedPrice: "建议商品标价",
    estNetProfit: "预估净利润",
    marginLabel: "净利率",
    roiLabel: "投资回报率 ROI",
    breakEvenLabel: "保本售价",
    totalPlatformFees: "平台总手续费",
    effectiveRate: "综合费率",
    payoutBeforeCosts: "扣费后到手（扣成本前）",
    revenueLabel: "含运费营收",
    itemizedFeeBreakdown: "逐项扣费明细",
    showMath: "展开算式",
    hideMath: "收起算式",
    proMetricsTitle: "广告盈亏 ROAS、月单量目标与历史涨费影响",
    maxAdCpaLabel: "最大可承受广告 CPA",
    breakEvenRoasLabel: "盈亏平衡 ROAS",
    perMonthUnit: "/月",
    impactComparedTo: "对比",
    impactFeesVerbExtra: "2026 费率每单多扣",
    impactFeesVerbSave: "2026 费率每单省下",
    impactPerOrder: "/单",
    impactOrAnnual: "—— 按月出 100 单算，每年相差",
    impactPerYearAt100: "/年。",
    copyImpactStat: "复制涨跌影响文案",
    copiedStat: "已复制数据！",
    monthlyPlannerTitle: "月度净利润单量测算",
    salesUnit: "单/月",
    localPrivacyBadge: "所有数据 100% 在本地浏览器计算，绝不上传服务器。",
    shortDisclaimer:
      "本站为独立第三方估算工具，与所涉平台无官方关联。结果基于公开费率估算，仅供参考，不构成财务或税务建议。",

    addonTiktokAffiliate: "达人带货分佣比例",
    addonEtsyOffsite: "Etsy 站外广告（Offsite Ads）",
    addonEtsyOffsiteNone: "未触发 (0%)",
    addonEtsyOffsiteUnder10k: "年销 < $10k (15%)",
    addonEtsyOffsiteOver10k: "年销 ≥ $10k (12%)",
    addonEtsyRenewals: "上架续费次数",
    addonEtsyUkFx: "货币转换手续费 (+2.5%)",
    addonDepopBoosted: "开启推广位 Boosted Listing (+12%)",
    addonEbayPromoted: "eBay 站内广告推广费率",
    addonPoshShipDiscount: "卖家补贴买家运费",
    addonPoshFreeShip: "全额包邮 ($7.97)",
    addonMercariInstantPay: "即时提现手续费 ($3.00)",
    addonShopifyStandard: "普通信用卡",
    addonShopifyPremium: "高端卡 / Amex (+0.6%)",
    addonShopifyIntl: "国际跨境卡 (+1.0%)",
    addonShopifyThirdParty: "使用第三方收款网关",
    addonAmazonFbaTier: "2026 FBA 尺寸重量配送档位",
    addonAmazonPeak: "燃油物流与旺季附加费 (+3.5% + $0.35)",
    addonAmazonPpc: "亚马逊站内 PPC 广告占比 (TACoS)",
    addonStockxShip: "发往 StockX 卖家头程运费 ($5.00)",
    addonVintedPromo: "可选推广位 (Bump / Spotlight)",
    addonVintedNone: "自然流量 (£0)",

    sankeyTitle: "实时资金流向桑基图",
    sankeyBuyerPays: "买家实付总额",
    sankeyNetProfit: "你的净利润",
    sankeyNetLoss: "单笔亏损",
    sankeyCogs: "进货成本",
    sankeyPlatformFees: "平台扣费",
    sankeyShipping: "物流包材",
    sankeySalesTax: "买家消费税",
    sankeyLossWarning: "警告：当前定价每单亏损",
    doctorTitle: "商品利润体检分",
    doctorScoreLabel: "利润健康分",
    doctorStatusStrong: "盈利结构健康 —— 具备充足广告投放空间",
    doctorStatusModerate: "自然流量利润良好 —— 投付费广告需严控 CPA",
    doctorStatusRisky: "毛利偏薄 —— 建议先提价或做 2 件装组合",
    doctorStatusLoss: "当前处于亏损 —— 请提高售价或压缩成本",
    exportReportPng: "导出利润海报 PNG",
    reportCardSubtitle: "2026 选品利润简报",
    reportCardWatermark: "100% 本地浏览器测算 · 2026 官方费率核实",
    doctorCliffStockx: "售价低于 $55.56 会触发 StockX $5 最低收费门槛，建议改挂 eBay 或 Depop。",
    doctorCliffPrefix: "触发费率悬崖！改标价为",
    doctorApplyBtn: "一键应用",
    doctorPriceBumpPrefix: "微调提价",
    doctorSwitchPrefix: "同款商品换到",
    aiStrategyBtn: "AI 定价诊断",
    aiThinking: "智能分析中…",
    aiBadgeEdge: "Cloudflare Workers AI",
    aiBadgeSmartLocal: "智能定价策略引擎",
    aiCopyPrompt: "复制给 ChatGPT",
    aiTipPricing: "心理定价建议",
    aiTipBundle: "2 件装凑单策略",
    aiTipChannel: "渠道与广告建议",

    heatmapBadge: "全价位平台费率全景图",
    heatmapTitle: "全价格带胜者热力矩阵（$12 → $2,000）",
    heatmapSubtitle:
      "一眼看清每个价位段哪个平台综合扣费最低、在哪里会触发 $15 断点或 $1,500 封顶。",
    heatmapBestLegend: "当前价位最低扣费",
    heatmapWorstLegend: "当前价位最高扣费",
    heatmapFootnote: "展示各平台 2026 基础自然流量费率（不含可选广告）。",

    labPageBadge: "折扣陷阱曲线与套装利润倍增器 • 15 大平台",
    labPageTitle: "大促折扣、组合套装与广告沙盘实验室",
    labPageSubtitle:
      "直观模拟打 5%–40% 折对单件利润的杀伤力、算出保利润需多卖多少单，并同屏对比 1 件装 / 2 件装 / 3 件装利润暴增效果。",
    labDiscountBadge: "大促折扣陷阱模拟器",
    labDiscountTitle: "打折促销，到底要多卖多少单才不亏？",
    labDiscountSubtitle:
      "拖动折扣滑块，实时查看单件利润衰减曲线与回本所需销量增幅。",
    labPromoDiscount: "促销折扣力度",
    labPromoPrice: "折后售价",
    labTrapSentence1: "这个折扣会让你的单件净利直接缩水",
    labTrapSentence2: "，你必须多卖",
    labTrapSentence3: "的订单量，才能赚回原来的总利润。",
    labUnprofitableDiscount: "危险警告：当前折扣已经让你每卖一单都在亏钱！",
    labBundleBadge: "组合套装利润倍增器",
    labBundleTitle: "1 件装 vs 2 件装 vs 3 件装利润对比",
    labBundleSubtitle:
      "每单物流首重与固定通道费只需付一次，卖 2 件装 9 折往往能让单笔净利直接翻倍。",
    labExtraShip: "续重运费",
    labPackUnit: "件装",
    labBundlePrice: "套装售价",
    labVsSinglePack: "净利较单件提升",

    aiSpotlightTitle: "一句话智能算账 & 跨平台选品推荐",
    aiSpotlightBadge: "自然语言识别 → 2026 精确引擎秒算",
    aiSpotlightPlaceholder:
      "例如：拿货 $9 的陶瓷杯，卖 $34.99 包邮，运费 $5.5，挂 Etsy 还是 TikTok 15% 达人划算？",
    aiSpotlightBtn: "立即比价",
    aiTryExamples: "点我试试：",
    aiExample1: "拿货 $9 的陶瓷杯卖 $34.99 包邮，运费 $5.5，Etsy 还是 TikTok 15% 达人划算？",
    aiExample2: "成本 $180 的球鞋卖 $240，StockX、eBay 和 Depop 哪个赚得多？",
    aiExample3: "英国站拿货 £7 的复古外套卖 £32，Vinted UK 和 Depop UK 对比",
    aiOpenPrefilled: "带参数精算",
    bulkAiPasteBtn: "AI 粘贴报价识别",
    bulkAiPasteTitle: "直接粘贴杂乱的微信 / 1688 / 供应商报价文本（每行一件商品）",
    bulkAiPastePlaceholder:
      "重磅卫衣 成本 45元 卖 39.99 月销 60\n陶瓷马克杯 成本 $5.5 卖 $24.99 月销 45\n帆布托特包 成本 $4 卖 $22 月销 80",
    bulkAiParseRun: "一键生成 SKU 表格",

    embedTogglePrefix: "免费将此",
    embedToggleSuffix: "计算器嵌入你的博客、公众号文章或独立站",
    embedDescription:
      "正在用 WordPress、Substack、Ghost 或 Notion 撰写跨境选品/运营攻略？复制下方响应式代码，即可把实时同步 2026 最新费率的计算器直接嵌入文章中。",
    embedCopyCode: "复制嵌入代码",
    embedCodeCopied: "已复制嵌入代码！",
    embedPreviewWidget: "预览嵌入组件",

    bulkPageBadge: "CSV 导入与 Excel 导出 • 浏览器本地自动保存",
    bulkPageTitle: "批量 SKU 选品与定价利润工作台",
    bulkPageSubtitle:
      "拖入你的选品 CSV 表格或直接在线编辑，一次核算最多 500 个 SKU 的 2026 平台手续费、目标净利率反推定价、广告盈亏平衡 ROAS 与整店月度净利润。",
    bulkTargetMarketplace: "目标销售平台",
    bulkUsGroup: "美国站 (USD $)",
    bulkUkGroup: "英国站 (GBP £)",
    bulkCalcMode: "测算模式",
    bulkModeProfit: "算利润",
    bulkModeTargetMargin: "反推目标售价",
    bulkShippingSetup: "运费设置",
    bulkBuyerPays: "买家付运费",
    bulkFreeShip: "卖家包邮",
    bulkSalesTax: "预估消费税 (%)",
    bulkKpiRevenue: "预估月总营收",
    bulkKpiFees: "预估月平台总扣费",
    bulkKpiProfit: "预估月总净利润",
    bulkKpiMargin: "产品组合平均净利率",
    bulkProfitableUnit: "盈利",
    bulkImportCsv: "导入 CSV",
    bulkExportCsv: "导出 Excel / CSV",
    bulkSampleCsv: "下载示例 CSV",
    bulkAddSku: "新增一行 SKU",
    bulkResetTitle: "恢复为 5 条示例 SKU",
    bulkColSku: "SKU / 商品名称",
    bulkColPrice: "售价",
    bulkColTargetPct: "目标净利率 %",
    bulkColCost: "进货成本",
    bulkColBuyerShip: "收买家运费",
    bulkColSellerShip: "卖家实付运费",
    bulkColQtyMo: "月销量",
    bulkColListPrice: "建议标价",
    bulkColFees: "单件扣费",
    bulkColNetProfit: "单件净利",
    bulkColMargin: "净利率",
    bulkColBeRoas: "保本 ROAS",
    bulkColMoProfit: "月净利润",
    bulkFooterPrivacy:
      "支持直接拖拽任意 CSV 文件到表格区域导入。所有 SKU 成本与定价均仅保存在您的本地浏览器，绝不上传服务器。",
    bulkSkuCountSuffix: "个 SKU",
    bulkNoticeEmpty: "未在 CSV 中解析到有效数据行，请检查列名格式。",
    bulkNoticeImportedPrefix: "已成功导入",
    bulkNoticeImportedMid: "条 SKU，来源：",
    bulkNoticeReset: "已恢复为 5 条默认示例 SKU。",
    bulkNewProductPrefix: "新商品",

    comparePageBadge: "15 大美/英跨境平台利润矩阵 • 2026 最新费率",
    comparePageTitle: "多平台卖家费率与净利润同屏对比",
    comparePageSubtitle:
      "拿不准同一款货挂哪个平台赚得最多？只需输入一次成本、售价与运费，即可一键横排对比美区（$）或英区（£）全部平台真实到手利润。",
    compareGuidesTitle: "热门平台两两费率深度对比",
    compareGuidesSubtitle:
      "针对跨平台多店铺货卖家，拆解最常同时运营的平台费率差异。",
    compareSideBySideCta: "查看详细对比",
    compareInputTitle: "输入一次商品成本与售价",
    compareInputSubtitle:
      "立即横排对比各平台 2026 基础自然流量费率与真实到手净利润。",
    salePriceShort: "售价",
    itemCostShort: "采购成本",
    buyerShipShort: "买家运费",
    sellerShipShort: "卖家运费",
    taxShort: "消费税 (%)",
    sortProfit: "按利润从高到低",
    sortFees: "按费用从低到高",
    colPlatform: "平台",
    colTotalFees: "总手续费",
    colEffFee: "综合费率",
    colNetProfit: "预估净利润",
    colMargin: "净利率",
    colAction: "精细计算",
    bestPayoutBadge: "最高净利",
    vsBest: "比第1名",
    customizeBtn: "进阶设置",
    compareFooterBaseline: "当前展示各平台基础自然流量标准费率。",
    compareFooterEngine: "本地离线引擎",

    pairVerdictPrefix: "2026 费率核心结论：",
    pairFeesSuffix: "费率表",
    pairFullCalculator: "打开完整计算器",
    pairFeeOnTax: "消费税是否计入扣费基数：",
    pairFeeOnShipping: "买家运费是否计入扣费基数：",
    pairBottomCtaTitle: "想一次性横排对比全部 12 个美/英平台？",
    pairBottomCtaDesc:
      "切换到完整多平台利润矩阵，输入一次成本即可查看所有美区（$）与英区（£）平台净利排名。",
    pairBottomCtaBtn: "打开完整对比矩阵",

    calcScheduleSuffix: "官方费率",
    calcOfficialTitleSuffix: "2026 官方费率明细表",
    calcReferenceLabel: "数据来源：",
    calcCompareOtherBtn: "与其他平台横向对比",
    calcTableFeeType: "费用项目",
    calcTableRate: "2026 费率",
    calcTableAppliesTo: "计费基数",
    calcTableDetails: "规则说明",
    calcFormulaHeadingPrefix: "拆解",
    calcFormulaHeadingSuffix: "逐项计算公式",
    calcTipsHeadingPrefix: "实用利润优化建议：",
    calcTipsHeadingSuffix: "卖家避坑指南",
    calcExamplesHeadingPrefix: "真实场景测算案例：",
    calcExamplesHeadingSuffix: "定价示例",
    calcExamplePrice: "售价",
    calcExampleShip: "买家运费",
    calcExampleCogs: "进货成本",
    calcFaqHeadingSuffix: "卖家常见问题 FAQ (2026)",
    calcRelatedComparePrefix: "跨平台对比：",
    calcRelatedCompareSuffix: "与其他平台费率 PK",
    calcExploreOthersTitle: "探索其他 2026 平台计算器",

    historyPageBadge: "2018 – 2026 核实费率演变指数",
    historyPageTitle: "欧美电商平台历史费率变更追踪",
    historyPageSubtitle:
      "像看股市 K 线一样直观浏览 2018 至 2026 各大平台抽佣演变——包括 TikTok Shop 涨至 6%（美）/ 9%（英）、Mercari 从 0% 反转回 10%、Depop 取消 10% 佣金与 eBay 阶梯涨价至 13.6%。",
    historySectionTitle: "平台历史费率变更记录（2018–2026）",
    historySectionSubtitle:
      "核实整理该平台历次官方涨价、降费与收费模式调整节点。",
    historyViewAll: "查看全平台费率变更史",
    badgeIncrease: "费率上调",
    badgeDecrease: "费率下调",
    badgeRestructure: "规则重构",
    beforeLabel: "调整前",
    afterLabel: "调整后",
    filterAll: "全部记录",
    filterIncrease: "费率上调",
    filterDecrease: "费率下调",
    filterRestructure: "规则重构",
    filterRegionAll: "全部 (美/英)",
    chartPlatformsTitle: "平台观察列表",
    chartCompareLabel: "叠加对比：",
    chartCompareNone: "不叠加",
    chartSinceLabel: "自",
    chartVsLabel: "对比",
    chartPeriodLow: "历史最低",
    chartPeriodHigh: "历史最高",
    chartCurrentRate: "2026 当前",
    chartOpenCalcPrefix: "打开",
    chartOpenCalcSuffix: "计算器",

    footerLocalBadge: "100% 浏览器本地计算",
    footerColCalculators: "美区 ($) 与英区 (£) 计算器",
    footerFeeCalcSuffix: "费率计算器",
    footerColCompareHistory: "跨平台对比与历史费率",
    footerLinkMatrix: "15 平台净利润对比矩阵",
    footerLinkBulk: "批量 SKU 选品工作台 (CSV)",
    footerLinkProfitLab: "折扣与套装利润沙盘",
    footerLinkHistory: "2022–2026 历史费率追踪",
    footerColCompliance: "方法论与合规信息",
    footerLinkAbout: "关于本站与核算方法",
    footerLinkDisclaimer: "免责声明与独立性说明",
    footerLinkPrivacy: "隐私政策",
    footerLinkTerms: "服务条款",
    footerLinkContact: "联系我们与反馈费率更新",
    footerDisclaimerHeading: "独立第三方工具免责声明",
    footerAuditedPrefix: "费率核对日期：",
    footerAuditedDate: "2026年12月",
    footerTrademarksNote:
      "所有第三方平台商标均归各自权利人所有，本站仅作指示性说明使用。",

    aboutBadge: "独立第三方卖家工具",
    aboutTitlePrefix: "关于",
    aboutLead:
      "是一个独立的纯浏览器端跨境电商财务核算工具矩阵，帮助跨境卖家、二手转卖商、手作商家、直播带货与 POD 按需印刷卖家在上架前算清每一单真实净利润。",
    aboutWhyTitle: "为什么打造这个工具",
    aboutWhyBody:
      "网上许多旧版计算器费率滞后、忽略买家消费税对收款通道费的影响，也常漏掉 Etsy 站外广告、Depop 推广费和 TikTok 达人佣金。我们希望提供完全透明、公式可查、无需注册付费的免费工具——集反推定价、批量 CSV 选品与 2018–2026 历史费率于一体。",
    aboutMethodTitle: "我们的费率核对与计算方法论",
    aboutMethod1Title: "基于官方公开费率表：",
    aboutMethod1Body:
      "所有美区（$）与英区（£）费率模型均依据各平台公开官方文档逐项核对建模。",
    aboutMethod2Title: "税费与监管费精准区分：",
    aboutMethod2Body:
      "精确区分是否对买家消费税与运费抽佣的平台规则，并单独建模 Etsy 英国 0.48% 监管运营费等区域专项费用。",
    aboutMethod3Title: "分段函数精准反推定价：",
    aboutMethod3Body:
      "反推算法自动处理平台真实费率断点与封顶规则（如 Poshmark $15 门槛、eBay $10/$7,500 档位、Whatnot $1,500 封顶与 Etsy $100 广告封顶）。",
    aboutMethod4Title: "100% 本地隐私零上传：",
    aboutMethod4Body:
      "您的采购成本、利润率、批量 CSV 选品表与定价预设全部保存在本地浏览器中，绝不上传任何服务器。",
    aboutSpotTitle: "发现平台费率有最新变动？",
    aboutSpotBodyPrefix:
      "各大电商平台会不定期调整佣金政策。如果您发现任何新费率或类目细则尚未收录，欢迎随时通过我们的",
    aboutSpotLinkLabel: "联系页面告知我们",

    contactTitlePrefix: "联系",
    contactLead:
      "有最新的平台官方费率变动需要补充、希望新增特定类目规则，或者对计算器有任何优化建议？欢迎随时给我们发邮件。",
    contactEmailTitle: "常规联系邮箱",
    contactEmailDesc: "用于一般咨询、内容合作或隐私相关请求：",
    contactUpdateTitle: "提交平台费率更新线索",
    contactUpdateDesc:
      "在 TikTok Shop、Etsy、eBay、Whatnot、Depop、Poshmark、Mercari 或 Shopify 上发现了最新调费公告？附上官方链接发给我们，我们会第一时间核实更新。",
    contactUpdateCta: "发送费率更新邮件 →",
    contactNoteLabel: "提示：",
    contactNoteBody:
      "为独立第三方计算器网站，我们无法访问您的任何平台卖家后台，也无法处理平台订单或结算申诉。",

    notFoundBadge: "404 • 页面未找到",
    notFoundTitle: "抱歉，未找到您访问的计算器页面。",
    notFoundDesc:
      "该链接可能已迁移或网址有误。您可以直接返回首页，或打开 12 平台净利润对比矩阵。",
    notFoundBackHome: "返回首页",
    notFoundPopularTitle: "热门 2026 平台计算器",

    hubSeoTitle: "TallyPayout — 2026 欧美电商卖家费率与利润计算器（中文版）",
    hubSeoDescription:
      "免费 2026 TikTok Shop 美区/英区、Etsy、eBay、Whatnot、Depop、Poshmark、Mercari、Shopify 手续费与净利润计算器。支持目标利润反推定价、历史费率追踪与跨平台利润对比。",
  },

  es: {
    brandSubtitle: "Matriz de Comisiones 2026",
    navUsCalc: "EE. UU. ($)",
    navUkCalc: "Reino Unido (£)",
    navCompare: "Comparar",
    navBulk: "Lote CSV",
    navProfitLab: "Lab Margen",
    navHistory: "Historial",
    navAbout: "Acerca de",
    navCta: "Comparar Ganancia",

    breadcrumbHome: "Inicio",
    breadcrumbCalculators: "Calculadoras",
    breadcrumbCompare: "Comparar",
    breadcrumbHistory: "Historial de Tarifas",
    breadcrumbBulk: "Calculadora CSV por Lotes",
    breadcrumbProfitLab: "Lab de Ofertas",
    yesLabel: "Sí",
    noLabel: "No",
    cancelLabel: "Cancelar",

    heroBadge:
      "15 plataformas de EE. UU. y Reino Unido auditadas 2026 • 100% Gratis y Local",
    heroTitleStart: "Conoce tu ganancia real",
    heroTitleHighlight: "antes de publicar.",
    heroSubtitle:
      "Calculadoras precisas de comisiones 2026 (USD $ y GBP £), precio inverso para ganancia objetivo, historial oficial de cambios de tarifas y comparador multiplataforma.",
    heroBtnPrimary: "Elegir Calculadora",
    heroBtnSecondary: "Comparar Todas las Plataformas",
    heroIndexTitle: "Índice de Tarifas 2026 (EE. UU.)",
    indexHikeLabel: "subida",
    indexCutLabel: "bajada",
    indexSteadyLabel: "Estable",
    pillar1Title: "Precio Inverso Automático",
    pillar1Desc:
      "Ingresa tu costo y ganancia o margen objetivo: calculamos el precio exacto de venta incluso con tramos escalonados.",
    pillar2Title: "Costos Ocultos e Historial",
    pillar2Desc:
      "Incluye impuestos en comisiones, Etsy Offsite Ads (12%/15%), Depop Boost 12%, afiliados de TikTok y el historial 2022–2026.",
    pillar3Title: "100% Privado y Local",
    pillar3Desc:
      "Todos los cálculos se ejecutan en tu navegador. Sin cuentas, sin muros de pago y sin enviar tus costos a ningún servidor.",
    usSectionTitle: "Calculadoras de Comisiones EE. UU. ($)",
    usSectionDesc:
      "8 plataformas principales de EE. UU. con ajustes de anuncios, precio inverso, historial de tarifas y tablas 2026.",
    ukSectionTitle: "Calculadoras de Comisiones Reino Unido (£)",
    ukSectionDesc:
      "Tarifas oficiales del Reino Unido: TikTok Shop UK 9%, Etsy UK (tasa regulatoria 0.48%), Depop UK y eBay UK 0% particulares.",
    openCalculator: "Abrir Calculadora",
    openUkCalculator: "Abrir Calculadora UK",
    compareHomeTitle: "¿Dónde Gana Más Tu Producto?",
    compareHomeDesc:
      "Cambia entre EE. UU. ($) y Reino Unido (£) para comparar ganancias netas al instante ingresando tus costos una sola vez.",
    compareHomeLink: "Ver Comparador Completo",
    scenariosTitle: "Escenarios Especializados (POD, Digital y Afiliados)",
    scenariosDesc:
      "Preconfigurados para Printful, Printify, productos digitales, cartas coleccionables y afiliados de TikTok Shop.",
    comparisonsTitle: "Comparaciones Directas Entre Plataformas",
    comparisonsDesc:
      "Tablas 2026 y calculadoras lado a lado para las plataformas más usadas en cross-listing.",
    historyBannerBadge: "Curvas Interactivas 2018 – 2026",
    historyBannerTitle: "Historial de Cambios de Tarifas (2022–2026)",
    historyBannerDesc:
      "Consulta cómo TikTok Shop, Etsy, eBay, Depop, Mercari y Poshmark han subido, bajado o revertido sus comisiones.",
    historyBannerCta: "Ver Historial Completo",

    tabForward: "Comisiones y Ganancia",
    tabReverse: "Precio Inverso",
    copySummary: "Copiar Resumen",
    copied: "¡Copiado!",
    reset: "Restablecer",
    shareLink: "Copiar Enlace",
    linkCopied: "Enlace Copiado",
    savePreset: "Guardar Preajuste",
    savePresetPlaceholder: "ej. Camiseta",
    saveBtn: "Guardar",
    itemSalePrice: "Precio de Venta",
    reverseTargetTitle: "Objetivo de Precio Inverso",
    targetProfitBtn: "Ganancia Objetivo",
    targetMarginBtn: "Margen Objetivo (%)",
    reverseHelper:
      "Calcula el precio mínimo de publicación necesario para conservar tu ganancia o margen tras comisiones, envío e impuestos.",
    shippingSetup: "Configuración de Envío",
    buyerPaysShipping: "Comprador Paga Envío",
    freeShippingSellerPays: "Envío Gratis (Vendedor Paga)",
    itemCogsCost: "Costo del Producto (COGS)",
    sellerShippingCost: "Costo Real de Envío y Empaque",
    buyerShippingCharge: "Envío Cobrado al Comprador",
    estSalesTax: "Impuesto de Venta Est. (%)",
    addedCheckoutTax: "Impuesto Adicional (%)",
    categoryTier: "Categoría / Plan",
    optionalFeesTitle: "Comisiones Opcionales y Anuncios",
    tryRealExample: "Probar un Ejemplo Real:",
    recommendedPrice: "Precio Recomendado",
    estNetProfit: "Ganancia Neta Estimada",
    marginLabel: "Margen",
    roiLabel: "ROI",
    breakEvenLabel: "Punto de Equilibrio",
    totalPlatformFees: "Comisiones Totales",
    effectiveRate: "tasa efectiva",
    payoutBeforeCosts: "Pago Antes de Costos",
    revenueLabel: "Ingresos",
    itemizedFeeBreakdown: "Desglose de Comisiones",
    showMath: "Ver fórmula",
    hideMath: "Ocultar fórmula",
    proMetricsTitle: "ROAS de Anuncios, Volumen e Impacto de Subidas",
    maxAdCpaLabel: "CPA Máx. de Anuncio",
    breakEvenRoasLabel: "ROAS de Equilibrio",
    perMonthUnit: "/mes",
    impactComparedTo: "Frente a",
    impactFeesVerbExtra: "las tarifas 2026 cuestan extra",
    impactFeesVerbSave: "las tarifas 2026 ahorran",
    impactPerOrder: "/pedido",
    impactOrAnnual: "— o",
    impactPerYearAt100: "/año con 100 ventas/mes.",
    copyImpactStat: "Copiar dato de impacto",
    copiedStat: "¡Dato copiado!",
    monthlyPlannerTitle: "Planificador de Ventas Mensuales",
    salesUnit: "ventas",
    localPrivacyBadge:
      "Calculado localmente en tu navegador — cero datos enviados.",
    shortDisclaimer:
      "Herramienta independiente de terceros sin afiliación oficial. Resultados solo de referencia; no constituyen asesoría financiera ni fiscal.",

    addonTiktokAffiliate: "Comisión de Afiliado Creador",
    addonEtsyOffsite: "Anuncios Externos (Offsite Ads)",
    addonEtsyOffsiteNone: "Ninguno (0%)",
    addonEtsyOffsiteUnder10k: "Menos de $10k/año (15%)",
    addonEtsyOffsiteOver10k: "Más de $10k/año (12%)",
    addonEtsyRenewals: "Renovaciones de Listado",
    addonEtsyUkFx: "Comisión por Cambio de Divisa (+2.5%)",
    addonDepopBoosted: "Listado Promocionado (+12%)",
    addonEbayPromoted: "Tasa de Anuncios Promocionados",
    addonPoshShipDiscount: "Descuento de Envío del Vendedor",
    addonPoshFreeShip: "Gratis ($7.97)",
    addonMercariInstantPay: "Retiro Instantáneo ($3.00)",
    addonShopifyStandard: "Tarjeta Estándar",
    addonShopifyPremium: "Premium / Amex (+0.6%)",
    addonShopifyIntl: "Tarjeta Internacional (+1.0%)",
    addonShopifyThirdParty: "Pasarela de Pago Externa",
    addonAmazonFbaTier: "Nivel Logístico FBA 2026",
    addonAmazonPeak: "Recargo Combustible y Temporada Alta (+3.5% + $0.35)",
    addonAmazonPpc: "Gasto Amazon PPC (TACoS)",
    addonStockxShip: "Envío Estándar del Vendedor ($5.00)",
    addonVintedPromo: "Bump / Destacado Opcional",
    addonVintedNone: "Orgánico (£0)",

    sankeyTitle: "Flujo de Dinero en Vivo",
    sankeyBuyerPays: "Paga el Comprador",
    sankeyNetProfit: "Tu Ganancia Neta",
    sankeyNetLoss: "Pérdida Neta",
    sankeyCogs: "Costo Producto",
    sankeyPlatformFees: "Comisiones",
    sankeyShipping: "Envío Vendedor",
    sankeySalesTax: "Impuesto",
    sankeyLossWarning: "Pedido no rentable — pérdida por venta",
    doctorTitle: "Diagnóstico de Margen",
    doctorScoreLabel: "Salud Margen",
    doctorStatusStrong: "Márgenes sólidos — apto para anuncios pagados",
    doctorStatusModerate: "Buen margen orgánico — controla tu CPA",
    doctorStatusRisky: "Margen ajustado — sube precio o crea packs",
    doctorStatusLoss: "Sin rentabilidad — ajusta precio o costos",
    exportReportPng: "Exportar Tarjeta PNG",
    reportCardSubtitle: "Resumen de Ganancia 2026",
    reportCardWatermark: "Calculado 100% localmente · Tarifas 2026 verificadas",
    doctorCliffStockx: "Por debajo de $55.56 aplica la tarifa mínima de $5 en StockX — prueba eBay o Depop.",
    doctorCliffPrefix: "¡Salto de tarifa detectado! Publicar a",
    doctorApplyBtn: "Aplicar",
    doctorPriceBumpPrefix: "Subir precio",
    doctorSwitchPrefix: "Mismo producto en",
    aiStrategyBtn: "Consejos IA",
    aiThinking: "Analizando…",
    aiBadgeEdge: "Cloudflare Workers AI",
    aiBadgeSmartLocal: "Motor Inteligente",
    aiCopyPrompt: "Copiar para ChatGPT",
    aiTipPricing: "Precio Psicológico",
    aiTipBundle: "Pack de 2 Unidades",
    aiTipChannel: "Estrategia del Canal",

    heatmapBadge: "Atlas de Tarifas 2026",
    heatmapTitle: "Matriz Ganadora por Rango de Precio ($12 → $2,000)",
    heatmapSubtitle:
      "Descubre qué plataforma cobra menos comisión efectiva en cada tramo de precio.",
    heatmapBestLegend: "Menor Comisión",
    heatmapWorstLegend: "Mayor Comisión",
    heatmapFootnote: "Tarifas orgánicas base (sin anuncios opcionales).",

    labPageBadge: "Simulador de Descuentos y Packs • 15 Plataformas",
    labPageTitle: "Laboratorio de Ofertas, Packs y Anuncios",
    labPageSubtitle:
      "Comprueba cómo un 5%–40% de descuento reduce tu beneficio, cuántas ventas extra necesitas y cuánto más ganas con packs de 2 o 3 unidades.",
    labDiscountBadge: "Trampa de los Descuentos",
    labDiscountTitle: "¿Cuántas Ventas Extra Exige un Descuento?",
    labDiscountSubtitle:
      "Mueve el deslizador para ver la caída real de ganancia por pedido.",
    labPromoDiscount: "Descuento Promo",
    labPromoPrice: "Precio con Descuento",
    labTrapSentence1: "Este descuento reduce tu ganancia por unidad en un",
    labTrapSentence2: ", así que debes vender",
    labTrapSentence3: "más unidades solo para ganar lo mismo.",
    labUnprofitableDiscount: "¡Alerta: este descuento genera pérdida en cada venta!",
    labBundleBadge: "Multiplicador de Margen con Packs",
    labBundleTitle: "Comparativa Pack 1 vs. Pack 2 vs. Pack 3",
    labBundleSubtitle:
      "Al pagar el envío base y tarifa fija una sola vez, un pack de 2 puede duplicar tu beneficio.",
    labExtraShip: "Envío Extra",
    labPackUnit: "Uds.",
    labBundlePrice: "Precio Pack",
    labVsSinglePack: "beneficio vs. 1 ud.",

    aiSpotlightTitle: "Copiloto de Ganancias en Una Frase",
    aiSpotlightBadge: "Lenguaje natural → Cálculo exacto 2026",
    aiSpotlightPlaceholder:
      "ej. Taza costo $9 vendida a $34.99 envío gratis $5.50, Etsy vs TikTok 15% afiliado",
    aiSpotlightBtn: "Comparar",
    aiTryExamples: "Prueba:",
    aiExample1: "Taza costo $9 a $34.99 envío gratis $5.50, Etsy vs TikTok 15% afiliado",
    aiExample2: "Zapatillas costo $180 vendidas a $240 en StockX vs eBay vs Depop",
    aiExample3: "Chaqueta costo £7 vendida a £32 en Vinted UK vs Depop UK",
    aiOpenPrefilled: "Abrir Relleno",
    bulkAiPasteBtn: "Pegar Texto IA",
    bulkAiPasteTitle: "Pega cotizaciones de proveedor o texto libre (un producto por línea)",
    bulkAiPastePlaceholder:
      "Sudadera costo $11 precio $39.99 qty 60\nTaza costo $5.50 precio $24.99 qty 45",
    bulkAiParseRun: "Convertir a Filas SKU",

    embedTogglePrefix: "Inserta esta calculadora de",
    embedToggleSuffix: "en tu blog o boletín (Gratis)",
    embedDescription:
      "¿Escribes una guía en WordPress, Substack, Ghost o Notion? Copia el código adaptable inferior para incrustar esta calculadora 2026 actualizada automáticamente.",
    embedCopyCode: "Copiar Código",
    embedCodeCopied: "¡Código Copiado!",
    embedPreviewWidget: "Vista Previa",

    bulkPageBadge: "Importar CSV y Exportar Excel • Guardado Local Automático",
    bulkPageTitle: "Mesa de Ganancias y Precios por Lotes (CSV)",
    bulkPageSubtitle:
      "Arrastra tu catálogo CSV o edita filas en línea para calcular comisiones 2026, precios objetivo por margen, ROAS de equilibrio y beneficio mensual de hasta 500 SKUs a la vez.",
    bulkTargetMarketplace: "Plataforma Objetivo",
    bulkUsGroup: "Estados Unidos (USD $)",
    bulkUkGroup: "Reino Unido (GBP £)",
    bulkCalcMode: "Modo de Cálculo",
    bulkModeProfit: "Calcular Ganancia",
    bulkModeTargetMargin: "Margen Objetivo",
    bulkShippingSetup: "Envío",
    bulkBuyerPays: "Paga Comprador",
    bulkFreeShip: "Envío Gratis",
    bulkSalesTax: "Impuesto (%)",
    bulkKpiRevenue: "Ingresos Mensuales Est.",
    bulkKpiFees: "Comisiones Mensuales Est.",
    bulkKpiProfit: "Ganancia Neta Mensual Est.",
    bulkKpiMargin: "Margen Promedio",
    bulkProfitableUnit: "rentables",
    bulkImportCsv: "Importar CSV",
    bulkExportCsv: "Exportar Excel / CSV",
    bulkSampleCsv: "CSV de Ejemplo",
    bulkAddSku: "Añadir SKU",
    bulkResetTitle: "Restaurar 5 SKUs de ejemplo",
    bulkColSku: "SKU / Producto",
    bulkColPrice: "Precio",
    bulkColTargetPct: "Margen %",
    bulkColCost: "Costo",
    bulkColBuyerShip: "Envío Comp.",
    bulkColSellerShip: "Envío Vend.",
    bulkColQtyMo: "Uds/Mes",
    bulkColListPrice: "Precio Sug.",
    bulkColFees: "Comisiones",
    bulkColNetProfit: "Ganancia",
    bulkColMargin: "Margen",
    bulkColBeRoas: "ROAS Eq.",
    bulkColMoProfit: "Gan. Mes",
    bulkFooterPrivacy:
      "Arrastra y suelta cualquier archivo CSV arriba. Todos los datos se guardan localmente en tu navegador — nunca se suben.",
    bulkSkuCountSuffix: "SKUs",
    bulkNoticeEmpty:
      "No se encontraron filas válidas en el CSV. Verifica las columnas.",
    bulkNoticeImportedPrefix: "Se importaron",
    bulkNoticeImportedMid: "SKUs de",
    bulkNoticeReset: "Restaurado a 5 SKUs de ejemplo.",
    bulkNewProductPrefix: "Nuevo Producto",

    comparePageBadge: "Matriz de 15 Plataformas EE. UU. y UK • Tarifas 2026",
    comparePageTitle: "Comparador Multiplataforma de Comisiones y Ganancias",
    comparePageSubtitle:
      "¿Quieres saber dónde deja más margen tu producto? Ingresa tus costos una vez y compara plataformas de EE. UU. ($) o Reino Unido (£) lado a lado.",
    compareGuidesTitle: "Guías Comparativas Cara a Cara",
    compareGuidesSubtitle:
      "Análisis directo entre las plataformas más usadas para cross-listing.",
    compareSideBySideCta: "Comparar Cara a Cara",
    compareInputTitle: "Ingresa los Costos de Tu Producto Una Vez",
    compareInputSubtitle:
      "Compara al instante las comisiones orgánicas 2026 y tu ganancia neta.",
    salePriceShort: "Precio Venta",
    itemCostShort: "Costo",
    buyerShipShort: "Envío Comp.",
    sellerShipShort: "Envío Vend.",
    taxShort: "Impuesto (%)",
    sortProfit: "Orden: Ganancia",
    sortFees: "Orden: Menor Comisión",
    colPlatform: "Plataforma",
    colTotalFees: "Comisiones",
    colEffFee: "% Efectivo",
    colNetProfit: "Ganancia Neta",
    colMargin: "Margen",
    colAction: "Calculadora",
    bestPayoutBadge: "Mejor Pago",
    vsBest: "vs #1",
    customizeBtn: "Personalizar",
    compareFooterBaseline: "Se muestran tarifas orgánicas estándar.",
    compareFooterEngine: "Motor Local",

    pairVerdictPrefix: "Veredicto 2026:",
    pairFeesSuffix: "Tarifas",
    pairFullCalculator: "Calculadora Completa",
    pairFeeOnTax: "Comisión sobre impuesto:",
    pairFeeOnShipping: "Comisión sobre envío:",
    pairBottomCtaTitle:
      "¿Quieres comparar las 12 plataformas de EE. UU. y UK a la vez?",
    pairBottomCtaDesc:
      "Cambia entre las matrices de EE. UU. ($) y Reino Unido (£) para ver el ranking completo.",
    pairBottomCtaBtn: "Abrir Matriz Completa",

    calcScheduleSuffix: "Tarifas",
    calcOfficialTitleSuffix: "Desglose Oficial de Tarifas 2026",
    calcReferenceLabel: "Referencia:",
    calcCompareOtherBtn: "Comparar con Otras Plataformas",
    calcTableFeeType: "Tipo de Tarifa",
    calcTableRate: "Tasa 2026",
    calcTableAppliesTo: "Aplica A",
    calcTableDetails: "Detalles Clave",
    calcFormulaHeadingPrefix: "Fórmula Paso a Paso:",
    calcFormulaHeadingSuffix: "",
    calcTipsHeadingPrefix: "Consejos Prácticos de Margen para",
    calcTipsHeadingSuffix: "",
    calcExamplesHeadingPrefix: "Ejemplos Reales de Precios en",
    calcExamplesHeadingSuffix: "",
    calcExamplePrice: "Precio",
    calcExampleShip: "Envío Comp.",
    calcExampleCogs: "Costo",
    calcFaqHeadingSuffix: "Preguntas Frecuentes (2026)",
    calcRelatedComparePrefix: "Comparar",
    calcRelatedCompareSuffix: "con Otras Plataformas",
    calcExploreOthersTitle: "Explorar Otras Calculadoras 2026",

    historyPageBadge: "Índice Auditado de Tarifas 2018 – 2026",
    historyPageTitle: "Historial de Cambios de Comisiones",
    historyPageSubtitle:
      "Explora curvas interactivas y cambios oficiales desde 2018 hasta 2026: las subidas de TikTok Shop al 6% (US) y 9% (UK), el giro de Mercari de 0% a 10%, el 0% de Depop y el 13.6% de eBay.",
    historySectionTitle: "Historial de Cambios de Tarifas (2018–2026)",
    historySectionSubtitle:
      "Cronología verificada de subidas, bajadas y cambios de política oficial.",
    historyViewAll: "Ver Historial Global",
    badgeIncrease: "Subida de Tarifa",
    badgeDecrease: "Bajada de Tarifa",
    badgeRestructure: "Cambio de Política",
    beforeLabel: "Antes",
    afterLabel: "Después",
    filterAll: "Todos",
    filterIncrease: "Subidas",
    filterDecrease: "Bajadas",
    filterRestructure: "Cambios",
    filterRegionAll: "Todo (US y UK)",
    chartPlatformsTitle: "Plataformas",
    chartCompareLabel: "Comparar:",
    chartCompareNone: "Ninguna",
    chartSinceLabel: "desde",
    chartVsLabel: "vs",
    chartPeriodLow: "Mínimo",
    chartPeriodHigh: "Máximo",
    chartCurrentRate: "Actual 2026",
    chartOpenCalcPrefix: "Abrir Calculadora",
    chartOpenCalcSuffix: "",

    footerLocalBadge: "100% Local en Navegador",
    footerColCalculators: "Calculadoras US ($) y UK (£)",
    footerFeeCalcSuffix: "Calculadora",
    footerColCompareHistory: "Comparar e Historial",
    footerLinkMatrix: "Matriz de 15 Plataformas",
    footerLinkBulk: "Calculadora CSV por Lotes",
    footerLinkProfitLab: "Lab de Ofertas y Packs",
    footerLinkHistory: "Historial de Tarifas 2022–2026",
    footerColCompliance: "Información Legal",
    footerLinkAbout: "Acerca de y Metodología",
    footerLinkDisclaimer: "Aviso Legal",
    footerLinkPrivacy: "Privacidad",
    footerLinkTerms: "Términos de Uso",
    footerLinkContact: "Contacto y Actualizaciones",
    footerDisclaimerHeading: "Aviso Independiente de Terceros",
    footerAuditedPrefix: "Tarifas auditadas:",
    footerAuditedDate: "Diciembre 2026",
    footerTrademarksNote:
      "Todas las marcas pertenecen a sus respectivos propietarios y se usan únicamente con fines descriptivos.",

    aboutBadge: "Herramienta Independiente para Vendedores",
    aboutTitlePrefix: "Acerca de",
    aboutLead:
      "es un conjunto independiente de calculadoras en el navegador diseñado para ayudar a revendedores, artesanos, vendedores en vivo y marcas DTC a conocer su ganancia neta real antes de publicar.",
    aboutWhyTitle: "Por Qué Creamos Esta Herramienta",
    aboutWhyBody:
      "Muchas calculadoras en línea usan tarifas desactualizadas o ignoran impuestos y comisiones de anuncios como Etsy Offsite Ads, Depop Boost y afiliados de TikTok. Creamos esta suite gratuita, transparente y sin registro.",
    aboutMethodTitle: "Nuestra Metodología de Cálculo y Auditoría",
    aboutMethod1Title: "Tarifas Oficiales Públicas:",
    aboutMethod1Body:
      "Cada barómetro de EE. UU. ($) y Reino Unido (£) se modela según la documentación oficial pública.",
    aboutMethod2Title: "Precisión Fiscal y Regulatoria:",
    aboutMethod2Body:
      "Distinguimos si cada plataforma cobra comisión sobre impuestos y envío, además de tasas locales como el 0.48% regulatorio de Etsy UK.",
    aboutMethod3Title: "Precio Inverso por Tramos:",
    aboutMethod3Body:
      "Nuestro algoritmo resuelve exactamente umbrales y topes reales (Poshmark $15, eBay $10/$7,500, Whatnot $1,500, Etsy $100).",
    aboutMethod4Title: "100% Privacidad en el Cliente:",
    aboutMethod4Body:
      "Tus costos, márgenes y archivos CSV nunca salen de tu navegador.",
    aboutSpotTitle: "¿Detectaste un Cambio de Tarifas?",
    aboutSpotBodyPrefix:
      "Las plataformas actualizan sus comisiones con frecuencia. Si notas algún cambio reciente, escríbenos desde nuestra",
    aboutSpotLinkLabel: "página de Contacto",

    contactTitlePrefix: "Contactar con",
    contactLead:
      "¿Tienes un cambio de comisiones que reportar o sugerencias para mejorar una calculadora? Nos encantará leerte.",
    contactEmailTitle: "Correo General",
    contactEmailDesc:
      "Para consultas generales, colaboraciones o solicitudes de privacidad:",
    contactUpdateTitle: "Reportar Cambio de Tarifas",
    contactUpdateDesc:
      "¿Viste un ajuste oficial reciente en TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari o Shopify? Envíanos el enlace oficial y lo auditaremos.",
    contactUpdateCta: "Enviar Reporte de Tarifas →",
    contactNoteLabel: "Nota:",
    contactNoteBody:
      "es un sitio independiente de calculadoras. No tenemos acceso a tu cuenta de vendedor ni podemos gestionar pedidos o pagos.",

    notFoundBadge: "404 • Página No Encontrada",
    notFoundTitle: "No pudimos encontrar esa calculadora.",
    notFoundDesc:
      "El enlace puede haber cambiado o contener un error. Vuelve al inicio o abre la matriz de 12 plataformas.",
    notFoundBackHome: "Volver al Inicio",
    notFoundPopularTitle: "Calculadoras Populares 2026",

    hubSeoTitle:
      "TallyPayout — Calculadoras de Comisiones y Ganancias 2026 (Español)",
    hubSeoDescription:
      "Calcula comisiones exactas de 2026 para TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari y Shopify. Precio inverso, historial de tarifas y comparador de ganancias.",
  },

  de: {
    brandSubtitle: "Verkäufer-Gebührenmatrix 2026",
    navUsCalc: "US-Rechner ($)",
    navUkCalc: "UK (£)",
    navCompare: "Vergleich",
    navBulk: "CSV-Batch",
    navProfitLab: "Profit-Lab",
    navHistory: "Historie",
    navAbout: "Über uns",
    navCta: "Gewinn vergleichen",

    breadcrumbHome: "Startseite",
    breadcrumbCalculators: "Rechner",
    breadcrumbCompare: "Vergleich",
    breadcrumbHistory: "Gebühren-Historie",
    breadcrumbBulk: "CSV-Batch-Rechner",
    breadcrumbProfitLab: "Profit-Lab",
    yesLabel: "Ja",
    noLabel: "Nein",
    cancelLabel: "Abbrechen",

    heroBadge:
      "15 US- & UK-Marktplätze für 2026 geprüft • 100% Kostenlos & Lokal",
    heroTitleStart: "Kenne deinen echten Gewinn",
    heroTitleHighlight: "vor dem Einstellen.",
    heroSubtitle:
      "Präzise 2026 Gebührenrechner (USD $ & GBP £), Rückwärts-Preiskalkulation für Zielgewinne, historische Gebührenänderungen und Plattform-Gewinnvergleich.",
    heroBtnPrimary: "Plattform-Rechner wählen",
    heroBtnSecondary: "Alle Plattformen vergleichen",
    heroIndexTitle: "Gebühren-Index 2026 (US)",
    indexHikeLabel: "Anstieg",
    indexCutLabel: "Senkung",
    indexSteadyLabel: "Stabil",
    pillar1Title: "Rückwärts-Preiskalkulation",
    pillar1Desc:
      "Gib Einkaufspreis und Zielgewinn oder Zielmarge ein — wir berechnen den exakten Verkaufspreis inklusive Gebührenschwellen.",
    pillar2Title: "Versteckte Kosten & Historie",
    pillar2Desc:
      "Berücksichtigt Steuer-Effekte, Etsy UK 0,48% Regulierungsgebühr, Offsite Ads (12%/15%), Depop 12% Boost & Gebühren-Historie 2022–2026.",
    pillar3Title: "100% Privat im Browser",
    pillar3Desc:
      "Alle Berechnungen laufen lokal in deinem Browser. Kein Konto, keine Paywall, keine Datenübertragung an Server.",
    usSectionTitle: "US-Marktplatz Gebührenrechner ($)",
    usSectionDesc:
      "8 große US-Plattformen mit Werbe-Optionen, Zielpreis-Rechner, Gebühren-Historie und 2026 Gebührentabellen.",
    ukSectionTitle: "UK-Marktplatz Gebührenrechner (£)",
    ukSectionDesc:
      "Spezielle UK-Tarife: TikTok Shop UK 9%, Etsy UK (0,48% Regulierungsgebühr), Depop UK 2,9%+£0,30 & eBay UK 0% Privatverkäufer.",
    openCalculator: "Rechner öffnen",
    openUkCalculator: "UK-Rechner öffnen",
    compareHomeTitle: "Wo verdient dein Produkt am meisten?",
    compareHomeDesc:
      "Wechsle zwischen US ($) und UK (£) und vergleiche deinen Nettogewinn mit nur einer Kosteneingabe.",
    compareHomeLink: "Zum vollständigen Vergleich",
    scenariosTitle: "Spezialisierte Szenarien (POD, Digital & Affiliate)",
    scenariosDesc:
      "Vorkonfiguriert für Printful, Printify, digitale Downloads, Trading Cards und TikTok-Affiliate-Kampagnen.",
    comparisonsTitle: "Direkte Plattform-Gebührenvergleiche",
    comparisonsDesc:
      "2026 Gebührentabellen und interaktive Rechner für die wichtigsten Marktplatz-Paare.",
    historyBannerBadge: "2018 – 2026 Interaktive Gebühren-Kurven",
    historyBannerTitle: "Marktplatz-Gebührenhistorie (2022–2026)",
    historyBannerDesc:
      "Verfolge nach, wie TikTok Shop, Etsy, eBay, Depop, Mercari und Poshmark ihre Verkäufergebühren angepasst haben.",
    historyBannerCta: "Komplette Gebühren-Historie ansehen",

    tabForward: "Gebühren & Gewinn",
    tabReverse: "Zielpreis-Rechner",
    copySummary: "Übersicht kopieren",
    copied: "Kopiert!",
    reset: "Zurücksetzen",
    shareLink: "Link teilen",
    linkCopied: "Link kopiert",
    savePreset: "Vorlage speichern",
    savePresetPlaceholder: "z. B. Hoodie",
    saveBtn: "Speichern",
    itemSalePrice: "Verkaufspreis",
    reverseTargetTitle: "Ziel für Rückwärts-Kalkulation",
    targetProfitBtn: "Zielgewinn",
    targetMarginBtn: "Zielmarge (%)",
    reverseHelper:
      "Berechnet den genauen Verkaufspreis, um deinen Zielgewinn oder deine Zielmarge nach allen Gebühren, Versand und Steuern zu erreichen.",
    shippingSetup: "Versand-Option",
    buyerPaysShipping: "Käufer zahlt Versand",
    freeShippingSellerPays: "Kostenloser Versand (Verkäufer)",
    itemCogsCost: "Wareneinsatz / Einkaufspreis",
    sellerShippingCost: "Versand- & Verpackungskosten",
    buyerShippingCharge: "Versandkosten für Käufer",
    estSalesTax: "Gesch. Umsatzsteuer (%)",
    addedCheckoutTax: "Zusätzliche Steuer (%)",
    categoryTier: "Kategorie / Tarif",
    optionalFeesTitle: "Optionale Gebühren & Werbung",
    tryRealExample: "Praxisbeispiel laden:",
    recommendedPrice: "Empfohlener Verkaufspreis",
    estNetProfit: "Geschätzter Nettogewinn",
    marginLabel: "Marge",
    roiLabel: "ROI",
    breakEvenLabel: "Break-Even",
    totalPlatformFees: "Plattformgebühren gesamt",
    effectiveRate: "effektiver Satz",
    payoutBeforeCosts: "Auszahlung vor Kosten",
    revenueLabel: "Umsatz",
    itemizedFeeBreakdown: "Gebühren-Aufschlüsselung",
    showMath: "Formel zeigen",
    hideMath: "Formel ausblenden",
    proMetricsTitle: "Werbe-ROAS, Volumen & Gebührenerhöhungs-Effekt",
    maxAdCpaLabel: "Max. Werbe-CPA",
    breakEvenRoasLabel: "Break-Even ROAS",
    perMonthUnit: "/Mon.",
    impactComparedTo: "Im Vergleich zu",
    impactFeesVerbExtra: "kosten 2026-Gebühren extra",
    impactFeesVerbSave: "sparen 2026-Gebühren",
    impactPerOrder: "/Bestellung",
    impactOrAnnual: "— bzw.",
    impactPerYearAt100: "/Jahr bei 100 Verkäufen/Monat.",
    copyImpactStat: "Statistik kopieren",
    copiedStat: "Kopiert!",
    monthlyPlannerTitle: "Monatsziel-Volumenplaner",
    salesUnit: "Verkäufe",
    localPrivacyBadge:
      "100% lokal im Browser berechnet — keine Datenübertragung.",
    shortDisclaimer:
      "Unabhängiger Drittanbieter-Rechner ohne offizielle Verbindung zu den Marktplätzen. Alle Angaben ohne Gewähr; keine Steuer- oder Finanzberatung.",

    addonTiktokAffiliate: "Creator-Affiliate-Provision",
    addonEtsyOffsite: "Offsite Ads",
    addonEtsyOffsiteNone: "Keine (0%)",
    addonEtsyOffsiteUnder10k: "Unter $10k/Jahr (15%)",
    addonEtsyOffsiteOver10k: "Über $10k/Jahr (12%)",
    addonEtsyRenewals: "Angebotsverlängerungen",
    addonEtsyUkFx: "Währungsumrechnungsgebühr (+2,5%)",
    addonDepopBoosted: "Boosted Listing (+12%)",
    addonEbayPromoted: "Anzeigen-Gebührensatz",
    addonPoshShipDiscount: "Versandrabatt (Verkäufer)",
    addonPoshFreeShip: "Gratis ($7.97)",
    addonMercariInstantPay: "Sofortauszahlung ($3.00)",
    addonShopifyStandard: "Standardkarte",
    addonShopifyPremium: "Premium / Amex (+0,6%)",
    addonShopifyIntl: "Internationale Karte (+1,0%)",
    addonShopifyThirdParty: "Drittanbieter-Zahlungsdienst",
    addonAmazonFbaTier: "2026 FBA-Größenstufe",
    addonAmazonPeak: "Kraftstoff- & Peak-Zuschlag (+3,5% + $0,35)",
    addonAmazonPpc: "Amazon PPC Werbekosten (TACoS)",
    addonStockxShip: "US-Versand an StockX ($5,00)",
    addonVintedPromo: "Optionaler Push / Best Matches",
    addonVintedNone: "Organisch (£0)",

    sankeyTitle: "Live-Geldfluss-Diagramm",
    sankeyBuyerPays: "Käufer zahlt",
    sankeyNetProfit: "Dein Nettogewinn",
    sankeyNetLoss: "Nettoverlust",
    sankeyCogs: "Wareneinsatz",
    sankeyPlatformFees: "Gebühren",
    sankeyShipping: "Versandlabel",
    sankeySalesTax: "Steuer",
    sankeyLossWarning: "Unrentabel — Verlust pro Bestellung",
    doctorTitle: "Profit-Gesundheitscheck",
    doctorScoreLabel: "Profit-Score",
    doctorStatusStrong: "Starke Marge — ideal für bezahlte Werbung",
    doctorStatusModerate: "Solide organische Marge — CPA im Blick behalten",
    doctorStatusRisky: "Knappe Marge — erst Preis oder Bundle optimieren",
    doctorStatusLoss: "Negativer Gewinn — Preis erhöhen oder Kosten senken",
    exportReportPng: "PNG-Karte exportieren",
    reportCardSubtitle: "2026 Gewinn-Snapshot",
    reportCardWatermark: "100% lokal berechnet · Geprüfte 2026 Tarife",
    doctorCliffStockx: "Unter $55,56 greift die $5-Mindestgebühr bei StockX — eBay oder Depop prüfen.",
    doctorCliffPrefix: "Gebührenschwelle erkannt! Preis auf",
    doctorApplyBtn: "Übernehmen",
    doctorPriceBumpPrefix: "Preis anheben",
    doctorSwitchPrefix: "Gleiches Produkt auf",
    aiStrategyBtn: "KI-Preistipps",
    aiThinking: "Analysiere…",
    aiBadgeEdge: "Cloudflare Workers AI",
    aiBadgeSmartLocal: "Smarte Profit-Engine",
    aiCopyPrompt: "ChatGPT-Prompt kopieren",
    aiTipPricing: "Schwellenpreis",
    aiTipBundle: "2er-Bundle",
    aiTipChannel: "Kanal-Strategie",

    heatmapBadge: "Plattform-Gebührenatlas",
    heatmapTitle: "Preisband-Gewinnermatrix ($12 → $2.000)",
    heatmapSubtitle:
      "Sieh auf einen Blick, welcher Marktplatz in jeder Preisklasse die niedrigsten Gebühren hat.",
    heatmapBestLegend: "Niedrigste Gebühr",
    heatmapWorstLegend: "Höchste Gebühr",
    heatmapFootnote: "Organische Standardtarife ohne optionale Werbung.",

    labPageBadge: "Rabatt-Falle & Bundle-Optimierer • 15 Plattformen",
    labPageTitle: "Rabatt-, Bundle- & Werbe-Profit-Lab",
    labPageSubtitle:
      "Simuliere, wie 5%–40% Rabatt deinen Gewinn schmälern, wie viel Mehrabsatz du brauchst und wie 2er-/3er-Bundles deine Marge vervielfachen.",
    labDiscountBadge: "Rabatt-Fallen-Simulator",
    labDiscountTitle: "Wie viel mehr musst du bei einem Rabatt verkaufen?",
    labDiscountSubtitle:
      "Ziehe den Rabatt-Regler für die exakte Gewinn- und Break-Even-Kurve.",
    labPromoDiscount: "Aktionsrabatt",
    labPromoPrice: "Rabattpreis",
    labTrapSentence1: "Dieser Rabatt senkt deinen Stückgewinn um",
    labTrapSentence2: "— du musst",
    labTrapSentence3: "mehr Einheiten verkaufen, um gleich viel zu verdienen.",
    labUnprofitableDiscount: "Warnung: Mit diesem Rabatt machst du pro Verkauf Verlust!",
    labBundleBadge: "Multi-Pack Gewinn-Hebel",
    labBundleTitle: "1er- vs. 2er- vs. 3er-Bundle Vergleich",
    labBundleSubtitle:
      "Versandlabel und Fixgebühr fallen nur einmal an — Bundles steigern den Gewinn massiv.",
    labExtraShip: "Zusatzvers.",
    labPackUnit: "er-Pack",
    labBundlePrice: "Bundle-Preis",
    labVsSinglePack: "Gewinn vs. Einzelkauf",

    aiSpotlightTitle: "Ein-Satz-Profit-Copilot",
    aiSpotlightBadge: "Klartext → Exakte 2026 Berechnung",
    aiSpotlightPlaceholder:
      "z. B. Tasse Einkauf $9, Verkauf $34.99 Gratisversand $5.50, Etsy vs TikTok 15% Affiliate",
    aiSpotlightBtn: "Vergleichen",
    aiTryExamples: "Beispiele:",
    aiExample1: "Tasse Einkauf $9 Verkauf $34.99 Gratisversand $5.50, Etsy vs TikTok 15% Affiliate",
    aiExample2: "Sneaker Einkauf $180 Verkauf $240 auf StockX vs eBay vs Depop",
    aiExample3: "Vintage-Jacke Einkauf £7 Verkauf £32 auf Vinted UK vs Depop UK",
    aiOpenPrefilled: "Vorausgefüllt öffnen",
    bulkAiPasteBtn: "KI-Text einfügen",
    bulkAiPasteTitle: "Lieferanten-Text oder Preisliste einfügen (1 Produkt pro Zeile)",
    bulkAiPastePlaceholder:
      "Hoodie Einkauf $11 Preis $39.99 Menge 60\nTasse Einkauf $5.50 Preis $24.99 Menge 45",
    bulkAiParseRun: "In SKU-Zeilen umwandeln",

    embedTogglePrefix: "Diesen",
    embedToggleSuffix: "Rechner kostenlos im Blog einbetten",
    embedDescription:
      "Schreibst du einen Leitfaden auf WordPress, Substack, Ghost oder Notion? Kopiere den responsiven Einbettungscode unten für einen stets aktuellen 2026-Rechner.",
    embedCopyCode: "Embed-Code kopieren",
    embedCodeCopied: "Code kopiert!",
    embedPreviewWidget: "Widget ansehen",

    bulkPageBadge: "CSV-Import & Excel-Export • Lokal automatisch gespeichert",
    bulkPageTitle: "Bulk-SKU Gewinn- & Preiskalkulation (CSV)",
    bulkPageSubtitle:
      "Ziehe deine Produkt-CSV hierher oder bearbeite Zeilen direkt, um für bis zu 500 SKUs gleichzeitig 2026-Gebühren, Zielmargen-Preise, Break-Even ROAS und Monatsgewinn zu berechnen.",
    bulkTargetMarketplace: "Ziel-Marktplatz",
    bulkUsGroup: "Vereinigte Staaten (USD $)",
    bulkUkGroup: "Vereinigtes Königreich (GBP £)",
    bulkCalcMode: "Berechnungsmodus",
    bulkModeProfit: "Gewinn prüfen",
    bulkModeTargetMargin: "Zielmarge",
    bulkShippingSetup: "Versandart",
    bulkBuyerPays: "Käufer zahlt",
    bulkFreeShip: "Gratisversand",
    bulkSalesTax: "Steuer (%)",
    bulkKpiRevenue: "Gesch. Monatsumsatz",
    bulkKpiFees: "Gesch. Monatsgebühren",
    bulkKpiProfit: "Gesch. Monatsnettogewinn",
    bulkKpiMargin: "Ø Portfolio-Marge",
    bulkProfitableUnit: "profitabel",
    bulkImportCsv: "CSV importieren",
    bulkExportCsv: "Excel / CSV exportieren",
    bulkSampleCsv: "Beispiel-CSV",
    bulkAddSku: "SKU hinzufügen",
    bulkResetTitle: "Auf 5 Beispiel-SKUs zurücksetzen",
    bulkColSku: "SKU / Produkt",
    bulkColPrice: "Preis",
    bulkColTargetPct: "Ziel %",
    bulkColCost: "Einkauf",
    bulkColBuyerShip: "Käufer-Vers.",
    bulkColSellerShip: "Eig. Versand",
    bulkColQtyMo: "Menge/M",
    bulkColListPrice: "Zielpreis",
    bulkColFees: "Gebühren",
    bulkColNetProfit: "Nettogewinn",
    bulkColMargin: "Marge",
    bulkColBeRoas: "BE ROAS",
    bulkColMoProfit: "Mon.-Gewinn",
    bulkFooterPrivacy:
      "Ziehe eine beliebige CSV-Datei hier hinein. Alle SKU-Daten bleiben lokal in deinem Browser — kein Upload.",
    bulkSkuCountSuffix: "SKUs",
    bulkNoticeEmpty:
      "Keine gültigen Zeilen in der CSV gefunden. Bitte Spalten prüfen.",
    bulkNoticeImportedPrefix: "Importiert:",
    bulkNoticeImportedMid: "SKUs aus",
    bulkNoticeReset: "Auf 5 Beispiel-SKUs zurückgesetzt.",
    bulkNewProductPrefix: "Neues Produkt",

    comparePageBadge: "15-Plattformen US & UK Gewinnmatrix • 2026 Tarife",
    comparePageTitle: "Multi-Plattform Gebühren- & Gewinnvergleich",
    comparePageSubtitle:
      "Wo erzielt dein Produkt die höchste Nettomarge? Gib deine Kosten einmal ein und vergleiche US- ($) oder UK-Marktplätze (£) direkt nebeneinander.",
    compareGuidesTitle: "Direkte Marktplatz-Vergleiche",
    compareGuidesSubtitle:
      "Detailvergleiche der beliebtesten Cross-Listing-Plattformen.",
    compareSideBySideCta: "Direkt vergleichen",
    compareInputTitle: "Produktdaten einmal eingeben",
    compareInputSubtitle:
      "Vergleiche organische 2026 Basisgebühren und Nettogewinne sofort.",
    salePriceShort: "Verkaufspreis",
    itemCostShort: "Einkauf",
    buyerShipShort: "Käufer-Vers.",
    sellerShipShort: "Eig. Versand",
    taxShort: "Steuer (%)",
    sortProfit: "Nach Gewinn",
    sortFees: "Nach Gebühren",
    colPlatform: "Plattform",
    colTotalFees: "Gebühren",
    colEffFee: "Eff. %",
    colNetProfit: "Nettogewinn",
    colMargin: "Marge",
    colAction: "Rechner",
    bestPayoutBadge: "Höchster Gewinn",
    vsBest: "vs #1",
    customizeBtn: "Anpassen",
    compareFooterBaseline: "Organische Standardtarife werden angezeigt.",
    compareFooterEngine: "Lokale Engine",

    pairVerdictPrefix: "2026 Gebühren-Fazit:",
    pairFeesSuffix: "Gebühren",
    pairFullCalculator: "Zum Rechner",
    pairFeeOnTax: "Gebühr auf Steuer:",
    pairFeeOnShipping: "Gebühr auf Versand:",
    pairBottomCtaTitle:
      "Alle 12 US- & UK-Marktplätze auf einmal vergleichen?",
    pairBottomCtaDesc:
      "Wechsle zwischen US ($) und UK (£), um jede Plattform im Ranking zu sehen.",
    pairBottomCtaBtn: "Zur kompletten Matrix",

    calcScheduleSuffix: "Tarif",
    calcOfficialTitleSuffix: "Offizielle Gebührenübersicht 2026",
    calcReferenceLabel: "Quelle:",
    calcCompareOtherBtn: "Mit anderen Plattformen vergleichen",
    calcTableFeeType: "Gebührenart",
    calcTableRate: "2026 Satz",
    calcTableAppliesTo: "Gilt für",
    calcTableDetails: "Details",
    calcFormulaHeadingPrefix: "Schritt-für-Schritt",
    calcFormulaHeadingSuffix: "Gebührenformel",
    calcTipsHeadingPrefix: "Praxis-Margentipps für",
    calcTipsHeadingSuffix: "Verkäufer",
    calcExamplesHeadingPrefix: "Praxisbeispiele:",
    calcExamplesHeadingSuffix: "Preiskalkulation",
    calcExamplePrice: "Preis",
    calcExampleShip: "Käufer-Vers.",
    calcExampleCogs: "Einkauf",
    calcFaqHeadingSuffix: "Häufige Fragen (2026)",
    calcRelatedComparePrefix: "",
    calcRelatedCompareSuffix: "im direkten Plattform-Vergleich",
    calcExploreOthersTitle: "Weitere 2026 Gebührenrechner",

    historyPageBadge: "2018 – 2026 Geprüfter Gebühren-Index",
    historyPageTitle: "Marktplatz-Gebührenänderungen im Zeitverlauf",
    historyPageSubtitle:
      "Entdecke interaktive Trendkurven und offizielle Gebührenänderungen von 2018 bis 2026 — TikTok Shop (6% US / 9% UK), Mercari (0% → 10%), Depop (0%) und eBay (13,6%).",
    historySectionTitle: "Historische Gebührenänderungen (2018–2026)",
    historySectionSubtitle:
      "Verifizierte Chronik offizieller Gebührenerhöhungen, Senkungen und Modellwechsel.",
    historyViewAll: "Alle Plattform-Änderungen",
    badgeIncrease: "Erhöhung",
    badgeDecrease: "Senkung",
    badgeRestructure: "Strukturwechsel",
    beforeLabel: "Vorher",
    afterLabel: "Nachher",
    filterAll: "Alle",
    filterIncrease: "Erhöhungen",
    filterDecrease: "Senkungen",
    filterRestructure: "Strukturwechsel",
    filterRegionAll: "Alle (US & UK)",
    chartPlatformsTitle: "Plattformen",
    chartCompareLabel: "Vergleich:",
    chartCompareNone: "Keine",
    chartSinceLabel: "seit",
    chartVsLabel: "vs",
    chartPeriodLow: "Zeitraum-Tief",
    chartPeriodHigh: "Zeitraum-Hoch",
    chartCurrentRate: "Aktuell 2026",
    chartOpenCalcPrefix: "",
    chartOpenCalcSuffix: "Rechner öffnen",

    footerLocalBadge: "100% Lokal im Browser",
    footerColCalculators: "US ($) & UK (£) Rechner",
    footerFeeCalcSuffix: "Gebührenrechner",
    footerColCompareHistory: "Vergleich & Historie",
    footerLinkMatrix: "15-Plattformen Gewinnmatrix",
    footerLinkBulk: "Bulk-SKU CSV-Rechner",
    footerLinkProfitLab: "Rabatt- & Bundle-Lab",
    footerLinkHistory: "2022–2026 Gebühren-Tracker",
    footerColCompliance: "Rechtliches & Info",
    footerLinkAbout: "Über uns & Methodik",
    footerLinkDisclaimer: "Haftungsausschluss",
    footerLinkPrivacy: "Datenschutz",
    footerLinkTerms: "Nutzungsbedingungen",
    footerLinkContact: "Kontakt & Gebühren-Update",
    footerDisclaimerHeading: "Unabhängiger Drittanbieter-Hinweis",
    footerAuditedPrefix: "Tarife geprüft:",
    footerAuditedDate: "Dezember 2026",
    footerTrademarksNote:
      "Alle Marken gehören ihren jeweiligen Eigentümern und dienen ausschließlich der Beschreibung.",

    aboutBadge: "Unabhängige Verkäufer-Tools",
    aboutTitlePrefix: "Über",
    aboutLead:
      "ist eine unabhängige, browserbasierte Rechner-Suite für Reseller, Handmades, Livestream-Verkäufer, POD-Shops und DTC-Marken zur exakten Nettogewinn-Berechnung.",
    aboutWhyTitle: "Warum wir dieses Tool entwickelt haben",
    aboutWhyBody:
      "Viele Online-Rechner nutzen veraltete Sätze oder blenden Steuern und Werbegebühren wie Etsy Offsite Ads, Depop Boost und TikTok-Affiliate aus. Wir bieten transparente, kostenlose Berechnungen lokal im Browser.",
    aboutMethodTitle: "Unsere Berechnungs- & Prüfmethodik",
    aboutMethod1Title: "Offizielle Gebührentabellen:",
    aboutMethod1Body:
      "Alle US- ($) und UK-Tarife (£) basieren auf öffentlich zugänglichen offiziellen Dokumentationen.",
    aboutMethod2Title: "Steuer- & Regulierungs-Präzision:",
    aboutMethod2Body:
      "Wir unterscheiden exakt, ob Steuern und Versand in die Gebührenbasis einfließen — inklusive Etsy UK 0,48% Regulierungsgebühr.",
    aboutMethod3Title: "Stückweise Zielpreis-Berechnung:",
    aboutMethod3Body:
      "Berücksichtigt reale Schwellen und Obergrenzen (Poshmark $15, eBay $10/$7.500, Whatnot $1.500, Etsy $100).",
    aboutMethod4Title: "100% Datenschutz im Browser:",
    aboutMethod4Body:
      "Einkaufspreise, Margen und CSV-Tabellen verlassen niemals deinen Browser.",
    aboutSpotTitle: "Gebührenänderung entdeckt?",
    aboutSpotBodyPrefix:
      "Marktplätze passen Gebühren regelmäßig an. Melde uns Änderungen gerne über unsere",
    aboutSpotLinkLabel: "Kontaktseite",

    contactTitlePrefix: "Kontakt zu",
    contactLead:
      "Möchtest du eine neue Gebührenänderung melden oder Feedback zu einem Rechner geben? Wir freuen uns über deine Nachricht.",
    contactEmailTitle: "Allgemeine E-Mail",
    contactEmailDesc:
      "Für allgemeine Fragen, Partnerschaften oder Datenschutzanfragen:",
    contactUpdateTitle: "Gebühren-Update melden",
    contactUpdateDesc:
      "Neue Tarifänderung bei TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari oder Shopify gesehen? Sende uns den offiziellen Link.",
    contactUpdateCta: "Update per E-Mail melden →",
    contactNoteLabel: "Hinweis:",
    contactNoteBody:
      "ist eine unabhängige Rechner-Website ohne Zugriff auf Marktplatz-Konten oder Auszahlungen.",

    notFoundBadge: "404 • Seite nicht gefunden",
    notFoundTitle: "Diese Rechner-Seite wurde nicht gefunden.",
    notFoundDesc:
      "Der Link wurde möglicherweise verschoben. Kehre zur Startseite oder zur 12-Plattformen-Matrix zurück.",
    notFoundBackHome: "Zur Startseite",
    notFoundPopularTitle: "Beliebte 2026 Rechner",

    hubSeoTitle:
      "TallyPayout — 2026 E-Commerce Gebühren- & Gewinnrechner (Deutsch)",
    hubSeoDescription:
      "Berechne 2026 Verkäufergebühren, Zielpreise, historische Gebührenänderungen und Nettogewinne für TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari und Shopify.",
  },

  fr: {
    brandSubtitle: "Matrice de Frais Vendeur 2026",
    navUsCalc: "US ($)",
    navUkCalc: "Royaume-Uni (£)",
    navCompare: "Comparer",
    navBulk: "Lot CSV",
    navProfitLab: "Labo Marge",
    navHistory: "Historique",
    navAbout: "À propos",
    navCta: "Comparer Profits",

    breadcrumbHome: "Accueil",
    breadcrumbCalculators: "Calculateurs",
    breadcrumbCompare: "Comparer",
    breadcrumbHistory: "Historique des Frais",
    breadcrumbBulk: "Calculateur CSV en Lot",
    breadcrumbProfitLab: "Labo Promos",
    yesLabel: "Oui",
    noLabel: "Non",
    cancelLabel: "Annuler",

    heroBadge:
      "15 plateformes US & UK vérifiées pour 2026 • 100% Gratuit & Local",
    heroTitleStart: "Connaissez votre bénéfice réel",
    heroTitleHighlight: "avant de publier.",
    heroSubtitle:
      "Calculateurs précis de frais vendeur 2026 (USD $ & GBP £), calcul de prix inversé, historique officiel des tarifs et comparateur de marge multi-plateformes.",
    heroBtnPrimary: "Choisir un Calculateur",
    heroBtnSecondary: "Comparer les Plateformes",
    heroIndexTitle: "Indice de Frais 2026 (US)",
    indexHikeLabel: "hausse",
    indexCutLabel: "baisse",
    indexSteadyLabel: "Stable",
    pillar1Title: "Calcul de Prix Inversé",
    pillar1Desc:
      "Indiquez votre coût et votre bénéfice ou marge cible : nous calculons le prix de vente exact même avec des paliers.",
    pillar2Title: "Frais Cachés & Historique",
    pillar2Desc:
      "Intègre taxes, frais réglementaires Etsy UK (0,48%), Offsite Ads (12%/15%), Depop Boost 12% et l'historique 2022–2026.",
    pillar3Title: "100% Privé dans le Navigateur",
    pillar3Desc:
      "Tous les calculs s'exécutent localement. Aucun compte requis et aucune donnée envoyée vers un serveur.",
    usSectionTitle: "Calculateurs de Frais US ($)",
    usSectionDesc:
      "8 grandes plateformes américaines avec options publicitaires, prix inversé, historique et barèmes 2026.",
    ukSectionTitle: "Calculateurs de Frais Royaume-Uni (£)",
    ukSectionDesc:
      "Barèmes britanniques dédiés : TikTok Shop UK 9%, Etsy UK (0,48% réglementaire), Depop UK et eBay UK 0% particuliers.",
    openCalculator: "Ouvrir le Calculateur",
    openUkCalculator: "Ouvrir Calculateur UK",
    compareHomeTitle: "Où Votre Produit Rapporte-t-il le Plus ?",
    compareHomeDesc:
      "Basculez entre les marchés US ($) et UK (£) pour comparer instantanément votre bénéfice net.",
    compareHomeLink: "Voir le Comparateur Complet",
    scenariosTitle: "Scénarios Spécialisés (POD, Digital & Affiliation)",
    scenariosDesc:
      "Préconfigurés pour Printful, Printify, fichiers numériques, cartes à collectionner et affiliés TikTok Shop.",
    comparisonsTitle: "Comparatifs Directs de Frais",
    comparisonsDesc:
      "Tableaux 2026 et calculateurs côte à côte pour les duos de plateformes les plus utilisés.",
    historyBannerBadge: "Courbes Interactives 2018 – 2026",
    historyBannerTitle: "Historique des Changements de Tarifs (2022–2026)",
    historyBannerDesc:
      "Découvrez comment TikTok Shop, Etsy, eBay, Depop, Mercari et Poshmark ont modifié leurs commissions vendeurs.",
    historyBannerCta: "Voir l'Historique Complet",

    tabForward: "Frais & Bénéfice",
    tabReverse: "Prix Inversé",
    copySummary: "Copier le Résumé",
    copied: "Copié !",
    reset: "Réinitialiser",
    shareLink: "Partager le Lien",
    linkCopied: "Lien Copié",
    savePreset: "Enregistrer Modèle",
    savePresetPlaceholder: "ex. T-shirt Coton",
    saveBtn: "Enregistrer",
    itemSalePrice: "Prix de Vente",
    reverseTargetTitle: "Objectif de Prix Inversé",
    targetProfitBtn: "Bénéfice Cible",
    targetMarginBtn: "Marge Cible (%)",
    reverseHelper:
      "Calcule le prix exact nécessaire pour atteindre votre bénéfice ou marge cible après frais, livraison et taxes.",
    shippingSetup: "Mode de Livraison",
    buyerPaysShipping: "Acheteur Paie l'Envoi",
    freeShippingSellerPays: "Livraison Gratuite (Vendeur)",
    itemCogsCost: "Coût d'Achat / Production",
    sellerShippingCost: "Frais d'Envoi & Emballage",
    buyerShippingCharge: "Port Facturé à l'Acheteur",
    estSalesTax: "Taxe de Vente Est. (%)",
    addedCheckoutTax: "Taxe Additionnelle (%)",
    categoryTier: "Catégorie / Offre",
    optionalFeesTitle: "Frais Optionnels & Publicité",
    tryRealExample: "Essayer un Exemple :",
    recommendedPrice: "Prix de Vente Recommandé",
    estNetProfit: "Bénéfice Net Estimé",
    marginLabel: "Marge",
    roiLabel: "ROI",
    breakEvenLabel: "Seuil de Rentabilité",
    totalPlatformFees: "Total Frais Plateforme",
    effectiveRate: "taux effectif",
    payoutBeforeCosts: "Versement Avant Coûts",
    revenueLabel: "Chiffre d'affaires",
    itemizedFeeBreakdown: "Détail des Frais",
    showMath: "Voir calcul",
    hideMath: "Masquer calcul",
    proMetricsTitle: "ROAS Publicitaire, Volume & Impact des Hausses",
    maxAdCpaLabel: "CPA Pub Max",
    breakEvenRoasLabel: "ROAS Seuil",
    perMonthUnit: "/mois",
    impactComparedTo: "Par rapport à",
    impactFeesVerbExtra: "les frais 2026 coûtent en plus",
    impactFeesVerbSave: "les frais 2026 économisent",
    impactPerOrder: "/commande",
    impactOrAnnual: "— soit",
    impactPerYearAt100: "/an à 100 ventes/mois.",
    copyImpactStat: "Copier l'impact",
    copiedStat: "Stat copiée !",
    monthlyPlannerTitle: "Planificateur d'Objectif Mensuel",
    salesUnit: "ventes",
    localPrivacyBadge:
      "Calculé localement dans votre navigateur — zéro donnée transmise.",
    shortDisclaimer:
      "Outil indépendant non affilié aux plateformes citées. Résultats indicatifs uniquement ; ne constitue pas un conseil financier ou fiscal.",

    addonTiktokAffiliate: "Commission d'Affiliation Créateur",
    addonEtsyOffsite: "Publicités Hors Site (Offsite Ads)",
    addonEtsyOffsiteNone: "Aucune (0%)",
    addonEtsyOffsiteUnder10k: "Moins de $10k/an (15%)",
    addonEtsyOffsiteOver10k: "Plus de $10k/an (12%)",
    addonEtsyRenewals: "Renouvellements d'Annonce",
    addonEtsyUkFx: "Frais de Conversion de Devise (+2,5%)",
    addonDepopBoosted: "Annonce Boostée (+12%)",
    addonEbayPromoted: "Taux d'Annonces Sponsorisées",
    addonPoshShipDiscount: "Remise d'Envoi Vendeur",
    addonPoshFreeShip: "Gratuit ($7.97)",
    addonMercariInstantPay: "Retrait Instantané ($3.00)",
    addonShopifyStandard: "Carte Standard",
    addonShopifyPremium: "Premium / Amex (+0,6%)",
    addonShopifyIntl: "Carte Internationale (+1,0%)",
    addonShopifyThirdParty: "Passerelle de Paiement Tierce",
    addonAmazonFbaTier: "Palier Expédition FBA 2026",
    addonAmazonPeak: "Surcharge Carburant & Haute Saison (+3,5% + $0,35)",
    addonAmazonPpc: "Budget Pub Amazon PPC (TACoS)",
    addonStockxShip: "Envoi Vendeur vers StockX ($5,00)",
    addonVintedPromo: "Boost / Vitrine Optionnel",
    addonVintedNone: "Organique (£0)",

    sankeyTitle: "Flux de Trésorerie en Direct",
    sankeyBuyerPays: "Total Acheteur",
    sankeyNetProfit: "Bénéfice Net",
    sankeyNetLoss: "Perte Nette",
    sankeyCogs: "Coût Produit",
    sankeyPlatformFees: "Frais Plateforme",
    sankeyShipping: "Port Vendeur",
    sankeySalesTax: "Taxe",
    sankeyLossWarning: "Commande déficitaire — perte par vente",
    doctorTitle: "Score de Santé Marge",
    doctorScoreLabel: "Score Marge",
    doctorStatusStrong: "Excellente rentabilité — prêt pour la pub",
    doctorStatusModerate: "Bonne marge organique — surveillez le CPA",
    doctorStatusRisky: "Marge serrée — ajustez le prix ou créez un lot",
    doctorStatusLoss: "Rentabilité négative — augmentez le prix",
    exportReportPng: "Exporter Carte PNG",
    reportCardSubtitle: "Bilan Rentabilité 2026",
    reportCardWatermark: "Calculé 100% localement · Barèmes 2026 vérifiés",
    doctorCliffStockx: "Sous $55,56, le minimum de $5 StockX s'applique — comparez eBay ou Depop.",
    doctorCliffPrefix: "Seuil de frais détecté ! Vendre à",
    doctorApplyBtn: "Appliquer",
    doctorPriceBumpPrefix: "Ajuster le prix",
    doctorSwitchPrefix: "Même produit sur",
    aiStrategyBtn: "Conseils IA",
    aiThinking: "Analyse…",
    aiBadgeEdge: "Cloudflare Workers AI",
    aiBadgeSmartLocal: "Moteur Stratégique",
    aiCopyPrompt: "Copier pour ChatGPT",
    aiTipPricing: "Prix Psychologique",
    aiTipBundle: "Lot de 2 Articles",
    aiTipChannel: "Stratégie Canal",

    heatmapBadge: "Atlas des Frais 2026",
    heatmapTitle: "Matrice Gagnante par Tranche de Prix ($12 → $2 000)",
    heatmapSubtitle:
      "Identifiez instantanément la plateforme la moins chère pour chaque palier de prix.",
    heatmapBestLegend: "Frais les Plus Bas",
    heatmapWorstLegend: "Frais les Plus Hauts",
    heatmapFootnote: "Tarifs organiques standards hors publicité.",

    labPageBadge: "Simulateur Promos & Lots • 15 Plateformes",
    labPageTitle: "Laboratoire Promos, Lots & Publicité",
    labPageSubtitle:
      "Visualisez l'impact réel d'une remise de 5%–40% sur votre marge et comparez les bénéfices en lot de 1, 2 ou 3 articles.",
    labDiscountBadge: "Piège des Remises",
    labDiscountTitle: "Combien Vendre en Plus Après une Promo ?",
    labDiscountSubtitle:
      "Glissez le curseur pour voir la baisse de profit et le volume requis.",
    labPromoDiscount: "Remise Promo",
    labPromoPrice: "Prix Remisé",
    labTrapSentence1: "Cette remise réduit votre profit unitaire de",
    labTrapSentence2: "— il faut vendre",
    labTrapSentence3: "d'unités en plus pour gagner autant.",
    labUnprofitableDiscount: "Attention : cette remise vous fait perdre de l'argent !",
    labBundleBadge: "Multiplicateur de Marge par Lots",
    labBundleTitle: "Comparatif Lot ×1 vs Lot ×2 vs Lot ×3",
    labBundleSubtitle:
      "Les frais de port et fixes ne sont payés qu'une fois par commande : un lot ×2 double souvent la marge.",
    labExtraShip: "Port Suppl.",
    labPackUnit: "Pack",
    labBundlePrice: "Prix du Lot",
    labVsSinglePack: "profit vs. 1 unité",

    aiSpotlightTitle: "Copilote Marge en Une Phrase",
    aiSpotlightBadge: "Langage naturel → Calcul exact 2026",
    aiSpotlightPlaceholder:
      "ex. Mug coût $9 vendu $34.99 livraison gratuite $5.50, Etsy vs TikTok 15% affilié",
    aiSpotlightBtn: "Comparer",
    aiTryExamples: "Essayer :",
    aiExample1: "Mug coût $9 vendu $34.99 livraison gratuite $5.50, Etsy vs TikTok 15% affilié",
    aiExample2: "Sneakers coût $180 vendues $240 sur StockX vs eBay vs Depop",
    aiExample3: "Veste coût £7 vendue £32 sur Vinted UK vs Depop UK",
    aiOpenPrefilled: "Ouvrir Pré-rempli",
    bulkAiPasteBtn: "Coller Texte IA",
    bulkAiPasteTitle: "Collez vos tarifs fournisseur en texte libre (un article par ligne)",
    bulkAiPastePlaceholder:
      "Sweat coût $11 prix $39.99 qté 60\nMug coût $5.50 prix $24.99 qté 45",
    bulkAiParseRun: "Convertir en Lignes SKU",

    embedTogglePrefix: "Intégrer ce calculateur",
    embedToggleSuffix: "sur votre blog ou newsletter (Gratuit)",
    embedDescription:
      "Vous rédigez un guide sur WordPress, Substack, Ghost ou Notion ? Copiez ce code responsive pour intégrer un calculateur 2026 toujours à jour.",
    embedCopyCode: "Copier le Code",
    embedCodeCopied: "Code Copié !",
    embedPreviewWidget: "Aperçu du Widget",

    bulkPageBadge: "Import CSV & Export Excel • Sauvegarde Locale Auto",
    bulkPageTitle: "Calculateur de Marges & Prix en Lot (CSV)",
    bulkPageSubtitle:
      "Glissez votre catalogue CSV ou éditez en ligne pour calculer en un coup jusqu'à 500 SKUs : frais 2026, prix cible par marge, ROAS seuil et bénéfice mensuel.",
    bulkTargetMarketplace: "Plateforme Cible",
    bulkUsGroup: "États-Unis (USD $)",
    bulkUkGroup: "Royaume-Uni (GBP £)",
    bulkCalcMode: "Mode de Calcul",
    bulkModeProfit: "Calculer Bénéfice",
    bulkModeTargetMargin: "Marge Cible",
    bulkShippingSetup: "Livraison",
    bulkBuyerPays: "Port Acheteur",
    bulkFreeShip: "Livraison Gratuite",
    bulkSalesTax: "Taxe (%)",
    bulkKpiRevenue: "CA Mensuel Est.",
    bulkKpiFees: "Frais Mensuels Est.",
    bulkKpiProfit: "Bénéfice Net Mensuel Est.",
    bulkKpiMargin: "Marge Moyenne",
    bulkProfitableUnit: "rentables",
    bulkImportCsv: "Importer CSV",
    bulkExportCsv: "Exporter Excel / CSV",
    bulkSampleCsv: "CSV Exemple",
    bulkAddSku: "Ajouter SKU",
    bulkResetTitle: "Réinitialiser aux 5 SKUs d'exemple",
    bulkColSku: "SKU / Produit",
    bulkColPrice: "Prix",
    bulkColTargetPct: "Cible %",
    bulkColCost: "Coût",
    bulkColBuyerShip: "Port Achet.",
    bulkColSellerShip: "Port Vend.",
    bulkColQtyMo: "Qté/Mois",
    bulkColListPrice: "Prix Cible",
    bulkColFees: "Frais",
    bulkColNetProfit: "Bénéfice",
    bulkColMargin: "Marge",
    bulkColBeRoas: "ROAS Seuil",
    bulkColMoProfit: "Bén. Mois",
    bulkFooterPrivacy:
      "Glissez-déposez n'importe quel fichier CSV ci-dessus. Vos données restent enregistrées localement dans votre navigateur.",
    bulkSkuCountSuffix: "SKUs",
    bulkNoticeEmpty:
      "Aucune ligne valide trouvée dans le CSV. Vérifiez les colonnes.",
    bulkNoticeImportedPrefix: "Importé",
    bulkNoticeImportedMid: "SKUs depuis",
    bulkNoticeReset: "Réinitialisé aux 5 SKUs d'exemple.",
    bulkNewProductPrefix: "Nouveau Produit",

    comparePageBadge: "Matrice 15 Plateformes US & UK • Tarifs 2026",
    comparePageTitle: "Comparateur Multi-Plateformes de Frais & Bénéfices",
    comparePageSubtitle:
      "Où votre produit génère-t-il le plus de marge nette ? Saisissez vos coûts une fois pour classer les marchés US ($) ou UK (£).",
    compareGuidesTitle: "Guides Comparatifs Face-à-Face",
    compareGuidesSubtitle:
      "Comparaisons détaillées des duos de plateformes les plus utilisés.",
    compareSideBySideCta: "Comparer Face-à-Face",
    compareInputTitle: "Saisissez Vos Coûts Une Seule Fois",
    compareInputSubtitle:
      "Comparez instantanément les frais organiques 2026 et votre bénéfice net.",
    salePriceShort: "Prix Vente",
    itemCostShort: "Coût",
    buyerShipShort: "Port Achet.",
    sellerShipShort: "Port Vend.",
    taxShort: "Taxe (%)",
    sortProfit: "Tri : Bénéfice",
    sortFees: "Tri : Frais Bas",
    colPlatform: "Plateforme",
    colTotalFees: "Total Frais",
    colEffFee: "% Effectif",
    colNetProfit: "Bénéfice Net",
    colMargin: "Marge",
    colAction: "Calculateur",
    bestPayoutBadge: "Meilleur Net",
    vsBest: "vs #1",
    customizeBtn: "Personnaliser",
    compareFooterBaseline: "Frais organiques standards affichés.",
    compareFooterEngine: "Moteur Local",

    pairVerdictPrefix: "Verdict Frais 2026 :",
    pairFeesSuffix: "Frais",
    pairFullCalculator: "Calculateur Complet",
    pairFeeOnTax: "Frais sur taxe acheteur :",
    pairFeeOnShipping: "Frais sur livraison :",
    pairBottomCtaTitle:
      "Comparer les 12 plateformes US & UK en une seule vue ?",
    pairBottomCtaDesc:
      "Basculez entre les marchés US ($) et UK (£) pour voir le classement complet.",
    pairBottomCtaBtn: "Ouvrir la Matrice Complète",

    calcScheduleSuffix: "Barème",
    calcOfficialTitleSuffix: "Barème Officiel des Frais 2026",
    calcReferenceLabel: "Référence :",
    calcCompareOtherBtn: "Comparer avec d'Autres Plateformes",
    calcTableFeeType: "Type de Frais",
    calcTableRate: "Tarif 2026",
    calcTableAppliesTo: "S'applique à",
    calcTableDetails: "Détails Clés",
    calcFormulaHeadingPrefix: "Formule Étape par Étape :",
    calcFormulaHeadingSuffix: "",
    calcTipsHeadingPrefix: "Conseils Pratiques de Marge pour",
    calcTipsHeadingSuffix: "",
    calcExamplesHeadingPrefix: "Exemples Concrets sur",
    calcExamplesHeadingSuffix: "",
    calcExamplePrice: "Prix",
    calcExampleShip: "Port Achet.",
    calcExampleCogs: "Coût",
    calcFaqHeadingSuffix: "Questions Fréquentes (2026)",
    calcRelatedComparePrefix: "Comparer",
    calcRelatedCompareSuffix: "avec d'Autres Plateformes",
    calcExploreOthersTitle: "Explorer d'Autres Calculateurs 2026",

    historyPageBadge: "Indice Audité des Frais 2018 – 2026",
    historyPageTitle: "Suivi Historique des Commissions Vendeur",
    historyPageSubtitle:
      "Explorez les courbes interactives et jalons officiels de 2018 à 2026 — TikTok Shop à 6% (US) et 9% (UK), Mercari (0% → 10%), Depop (0%) et eBay (13,6%).",
    historySectionTitle: "Historique des Changements de Frais (2018–2026)",
    historySectionSubtitle:
      "Chronologie vérifiée des hausses, baisses et refontes officielles des commissions.",
    historyViewAll: "Voir Tout l'Historique",
    badgeIncrease: "Hausse",
    badgeDecrease: "Baisse",
    badgeRestructure: "Refonte",
    beforeLabel: "Avant",
    afterLabel: "Après",
    filterAll: "Tout",
    filterIncrease: "Hausses",
    filterDecrease: "Baisses",
    filterRestructure: "Refontes",
    filterRegionAll: "Tout (US & UK)",
    chartPlatformsTitle: "Plateformes",
    chartCompareLabel: "Comparer :",
    chartCompareNone: "Aucune",
    chartSinceLabel: "depuis",
    chartVsLabel: "vs",
    chartPeriodLow: "Plus Bas",
    chartPeriodHigh: "Plus Haut",
    chartCurrentRate: "Actuel 2026",
    chartOpenCalcPrefix: "Ouvrir le Calculateur",
    chartOpenCalcSuffix: "",

    footerLocalBadge: "100% Local dans le Navigateur",
    footerColCalculators: "Calculateurs US ($) & UK (£)",
    footerFeeCalcSuffix: "Calculateur",
    footerColCompareHistory: "Comparateur & Historique",
    footerLinkMatrix: "Matrice 15 Plateformes",
    footerLinkBulk: "Calculateur CSV en Lot",
    footerLinkProfitLab: "Labo Promos & Lots",
    footerLinkHistory: "Suivi des Frais 2022–2026",
    footerColCompliance: "Conformité & Infos",
    footerLinkAbout: "À Propos & Méthodologie",
    footerLinkDisclaimer: "Avertissement",
    footerLinkPrivacy: "Confidentialité",
    footerLinkTerms: "Conditions d'Utilisation",
    footerLinkContact: "Contact & Mises à Jour",
    footerDisclaimerHeading: "Avertissement Indépendant",
    footerAuditedPrefix: "Barèmes vérifiés :",
    footerAuditedDate: "Décembre 2026",
    footerTrademarksNote:
      "Toutes les marques tierces appartiennent à leurs propriétaires respectifs et sont citées à titre descriptif.",

    aboutBadge: "Outils Indépendants pour Vendeurs",
    aboutTitlePrefix: "À propos de",
    aboutLead:
      "est une suite indépendante de calculateurs dans le navigateur conçue pour aider revendeurs, créateurs, vendeurs live et marques DTC à connaître leur bénéfice net exact.",
    aboutWhyTitle: "Pourquoi Nous Avons Créé Cet Outil",
    aboutWhyBody:
      "Beaucoup de calculateurs en ligne utilisent des taux obsolètes ou oublient taxes et options publicitaires comme Etsy Offsite Ads, Depop Boost ou les affiliés TikTok. Nous proposons des outils gratuits, transparents et sans inscription.",
    aboutMethodTitle: "Notre Méthodologie de Calcul & Audit",
    aboutMethod1Title: "Barèmes Officiels Publics :",
    aboutMethod1Body:
      "Chaque barème US ($) et UK (£) est modélisé à partir des documentations officielles publiques.",
    aboutMethod2Title: "Précision Fiscale & Réglementaire :",
    aboutMethod2Body:
      "Nous distinguons les frais sur taxes/livraison ainsi que les frais locaux comme les 0,48% réglementaires d'Etsy UK.",
    aboutMethod3Title: "Prix Inversé par Paliers :",
    aboutMethod3Body:
      "Notre solveur gère les seuils et plafonds réels (Poshmark $15, eBay $10/$7 500, Whatnot $1 500, Etsy $100).",
    aboutMethod4Title: "100% Confidentialité Locale :",
    aboutMethod4Body:
      "Vos coûts, marges et fichiers CSV ne quittent jamais votre navigateur.",
    aboutSpotTitle: "Vous Avez Repéré un Changement de Tarif ?",
    aboutSpotBodyPrefix:
      "Les plateformes ajustent régulièrement leurs frais. Signalez-nous toute évolution via notre",
    aboutSpotLinkLabel: "page Contact",

    contactTitlePrefix: "Contacter",
    contactLead:
      "Un changement de commission à signaler, une catégorie à ajouter ou une suggestion ? Vos retours sont les bienvenus.",
    contactEmailTitle: "E-mail Général",
    contactEmailDesc:
      "Pour toute question générale, partenariat ou demande de confidentialité :",
    contactUpdateTitle: "Signaler une Mise à Jour de Frais",
    contactUpdateDesc:
      "Vous avez vu une annonce récente sur TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari ou Shopify ? Envoyez-nous le lien officiel.",
    contactUpdateCta: "Envoyer un Signalement →",
    contactNoteLabel: "Note :",
    contactNoteBody:
      "est un site indépendant de calcul. Nous ne pouvons pas accéder à votre compte vendeur ni modifier vos commandes.",

    notFoundBadge: "404 • Page Introuvable",
    notFoundTitle: "Nous n'avons pas trouvé cette page.",
    notFoundDesc:
      "Le lien a peut-être été déplacé. Revenez à l'accueil ou ouvrez la matrice des 12 plateformes.",
    notFoundBackHome: "Retour à l'Accueil",
    notFoundPopularTitle: "Calculateurs Populaires 2026",

    hubSeoTitle:
      "TallyPayout — Calculateurs de Frais & Bénéfices E-Commerce 2026 (Français)",
    hubSeoDescription:
      "Calculez vos frais vendeur 2026 exacts, prix inversés, historique des tarifs et marges nettes sur TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari et Shopify.",
  },
};

export function isValidLocale(val: string): val is Locale {
  return (
    val === "en" ||
    val === "zh" ||
    val === "es" ||
    val === "de" ||
    val === "fr"
  );
}
