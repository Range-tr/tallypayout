import { Locale } from "@/i18n/translations";

export interface StudioTranslationDict {
  navAudit: string;
  navAuditDesc: string;

  // Homepage Live 15-Platform Profit Arena
  arenaBadge: string;
  arenaTitle: string;
  arenaSubtitle: string;
  arenaPresetApparel: string;
  arenaPresetSneakers: string;
  arenaPresetPod: string;
  arenaPresetElectronics: string;
  arenaPresetCliff: string;
  arenaUsMarket: string;
  arenaUkMarket: string;
  arenaSalePrice: string;
  arenaUnitCost: string;
  arenaShipCost: string;
  arenaReturnRate: string;
  arenaCrossBorderToggle: string;
  arenaCrossBorderHint: string;
  arenaBestBadge: string;
  arenaSpreadPrefix: string;
  arenaSpreadMid: string;
  arenaSpreadMonthly: string;
  arenaCliffPoshmark: string;
  arenaCliffEbaySneaker: string;
  arenaEffectiveFee: string;
  arenaReturnAdjustedNote: string;
  arenaOpenCalcHint: string;

  // Calculator Real-World Stress Panel (Returns + Cross-Border)
  stressBadge: string;
  stressTitle: string;
  stressSubtitle: string;
  stressTabReturns: string;
  stressTabCrossBorder: string;
  retRateLabel: string;
  retShipLabel: string;
  retWriteOffLabel: string;
  retPlatformRuleLabel: string;
  retLossPerReturn: string;
  retBlendedProfit: string;
  retProfitEroded: string;
  retMaxCeiling: string;
  retZeroNotice: string;

  cbSourcingCny: string;
  cbWeightG: string;
  cbFreightPerKg: string;
  cbExchangeRate: string;
  cbTariffPct: string;
  cbVatPct: string;
  cbFxSpreadPct: string;
  cbNetRmb: string;
  cbNetLocal: string;
  cbLandedCost: string;
  cbVatExtracted: string;
  cbFxFee: string;
  cbLandedRoi: string;

  // Settlement CSV Profit Auditor (/statement-audit/)
  auditBadge: string;
  auditTitle: string;
  auditSubtitle: string;
  auditUploadBtn: string;
  auditDemoBtn: string;
  auditExportBtn: string;
  auditDefaultCogsLabel: string;
  auditDropHint: string;
  auditPrivacyNote: string;
  auditKpiGross: string;
  auditKpiBleed: string;
  auditKpiLosingOrders: string;
  auditKpiTrueNet: string;
  auditOfOrders: string;
  auditSkuSectionTitle: string;
  auditSkuSectionSub: string;
  auditOrderSectionTitle: string;
  auditColSku: string;
  auditColOrders: string;
  auditColRefunds: string;
  auditColGross: string;
  auditColFeesAds: string;
  auditColShipRefund: string;
  auditColCogs: string;
  auditColNet: string;
  auditColStatus: string;
  auditStatusBleeding: string;
  auditStatusThin: string;
  auditStatusHealthy: string;
  auditColOrderId: string;
  auditColPlatformFee: string;
  auditColAdFee: string;
  auditColShipping: string;
  auditColRefund: string;

  // Upgraded Editorial Motion Homepage & Command Pill
  cmdPrompt1: string;
  cmdPrompt2: string;
  cmdPrompt3: string;
  cmdPrompt4: string;
  cmdAskAiPrefix: string;
  cmdQuickToolsLabel: string;
  navStartBtn: string;

  heroTwoTone1: string;
  heroTwoTone2: string;
  heroTwoTone3Muted: string;
  heroFreeBold: string;
  heroFreeSub: string;
  heroJoinBtn: string;
  heroUsedAcross: string;

  showcaseTabArena: string;
  showcaseTabAi: string;
  showcaseTabAudit: string;
  showcaseTabStress: string;
  showcaseTabHistory: string;

  kpiMarketplacesLabel: string;
  kpiYearsValue: string;
  kpiYearsLabel: string;
  kpiBulkLabel: string;
  kpiPrivacyLabel: string;

  canvasBadge: string;
  canvasTitle1: string;
  canvasTitle2Muted: string;
  canvasDragMe: string;
  canvasResetPos: string;
  acc1Title: string;
  acc1Desc: string;
  acc2Title: string;
  acc2Desc: string;
  acc3Title: string;
  acc3Desc: string;
  acc4Title: string;
  acc4Desc: string;

  cardPoshTitle: string;
  cardPoshBadge: string;
  cardPoshList: string;
  cardPoshNet: string;
  cardAmzBadge: string;
  cardAmzSub: string;
  cardEbayTitle: string;
  cardEbayDesc: string;
  cardZeroTitle: string;
  cardZeroDesc: string;

  wallBadge: string;
  wallTitle1: string;
  wallTitle2Muted: string;
  wallAccUsTitle: string;
  wallAccUsDesc: string;
  wallAccUkTitle: string;
  wallAccUkDesc: string;
  wallAccZeroTitle: string;
  wallAccZeroDesc: string;

  snapTitle1: string;
  snapTitle2Muted: string;

  // 26-Platform Category Groups, Personal Store Defaults, SKU Vault, Inline Converters & Policy Pulse
  groupAll: string;
  groupPinned: string;
  groupFlagship: string;
  groupResale: string;
  groupUk: string;
  groupPayments: string;

  wsDefaultsBtn: string;
  wsVaultBtn: string;
  wsPulseBtn: string;

  defaultsTitle: string;
  defaultsSub: string;
  defaultsShopName: string;
  defaultsShopPlaceholder: string;
  defaultsPinnedLabel: string;
  defaultsPackCost: string;
  defaultsShipCost: string;
  defaultsReturnPct: string;
  defaultsMarginFloor: string;
  defaultsFxUsd: string;
  defaultsFxGbp: string;
  defaultsAutoApply: string;
  defaultsSaveBtn: string;
  defaultsSavedToast: string;

  vaultTitle: string;
  vaultSub: string;
  vaultEmpty: string;
  vaultSaveSkuBtn: string;
  vaultSavedToast: string;
  vaultSkuPlaceholder: string;
  vaultStatusReady: string;
  vaultStatusOpt: string;
  vaultStatusPass: string;
  vaultExportCsv: string;
  vaultCopyBackup: string;
  vaultImportBackup: string;
  vaultOpenCalc: string;

  calcApplyDefaults: string;
  calcDefaultsActive: string;
  calcPinPlatform: string;
  calcPinned: string;
  calcFloorAbove: string;
  calcFloorBelow: string;
  convToggleBtn: string;
  convRmbLabel: string;
  convApplyCost: string;
  convDimLabel: string;
  convWeightG: string;
  convMatchedTier: string;
  convApplyTier: string;

  wishTitle: string;
  wishSub: string;
  wishPulseNote: string;
  wishVoteLabel: string;
  wishCustomPlaceholder: string;
  wishSubmitBtn: string;
  wishCopiedToast: string;

  vaultCountLabel: string;
  vaultAvgMarginLabel: string;
  vaultFilterAll: string;
  wsLocalFooter: string;
}

export const STUDIO_TRANSLATIONS: Record<Locale, StudioTranslationDict> = {
  en: {
    navAudit: "Statement Audit",
    navAuditDesc: "Drop exported order CSVs to spot money-losing SKUs & hidden fee bleed",

    arenaBadge: "INTERACTIVE SANDBOX · ZERO TYPING REQUIRED",
    arenaTitle: "Live 26-Channel Profit & Return Stress Arena",
    arenaSubtitle:
      "Drag price or return rate — watch real 2027 take-home profit, refund penalties, and cross-border RMB payouts re-rank instantly.",
    arenaPresetApparel: "Apparel ($42)",
    arenaPresetSneakers: "Sneakers ($220)",
    arenaPresetPod: "Handmade / POD ($35)",
    arenaPresetElectronics: "Electronics ($129)",
    arenaPresetCliff: "$15 Cliff Test",
    arenaUsMarket: "US Market ($) · 10",
    arenaUkMarket: "UK Market (£) · 5",
    arenaSalePrice: "Item Sale Price",
    arenaUnitCost: "Item Cost (COGS)",
    arenaShipCost: "Shipping Label",
    arenaReturnRate: "Return Rate Stress",
    arenaCrossBorderToggle: "Cross-Border Mode (¥ CNY Sourcing + Freight + VAT/FX)",
    arenaCrossBorderHint:
      "Models wholesale ¥ CNY cost, ¥48/kg air freight (350g), 20% UK output VAT extraction, and 0.7% withdrawal FX spread.",
    arenaBestBadge: "#1 Highest Net",
    arenaSpreadPrefix: "Channel Gap:",
    arenaSpreadMid: "beats lowest platform by",
    arenaSpreadMonthly: "per order (at 100 orders/mo:",
    arenaCliffPoshmark:
      "Poshmark $15 Cliff Active: Listing at $14.99 ($2.95 flat fee) nets MORE than $15.00 (20% fee)!",
    arenaCliffEbaySneaker:
      "eBay $150 Sneaker Tier Active: eBay FVF drops to 8% ($0 per-order fee) at $150+!",
    arenaEffectiveFee: "eff. fee",
    arenaReturnAdjustedNote: "incl. return bleed",
    arenaOpenCalcHint: "Click any bar to open full calculator with these exact numbers →",

    stressBadge: "REAL-WORLD PROFIT KILLERS",
    stressTitle: "Return Black-Hole & Cross-Border (¥ / VAT / Tariff / FX) Lab",
    stressSubtitle:
      "Standard calculators assume 0% returns and domestic currency. Stress-test what you actually keep after refunds, freight, VAT, and FX.",
    stressTabReturns: "Return & Refund Bleed",
    stressTabCrossBorder: "Cross-Border (¥ CNY · VAT · FX)",
    retRateLabel: "Expected Return Rate (%)",
    retShipLabel: "Return Label Paid by Seller",
    retWriteOffLabel: "Damaged / Unsellable COGS Loss (%)",
    retPlatformRuleLabel: "2027 Platform Return Fee Rule:",
    retLossPerReturn: "Out-of-Pocket Loss per Returned Order",
    retBlendedProfit: "True Blended Profit / Shipped Order",
    retProfitEroded: "Profit Eroded by Returns",
    retMaxCeiling: "Break-Even Return Rate Ceiling",
    retZeroNotice: "Drag Return Rate above 0% to reveal hidden refund bleeding.",

    cbSourcingCny: "Factory / Wholesale Cost (¥ CNY)",
    cbWeightG: "Parcel Weight (g)",
    cbFreightPerKg: "First-Leg Freight (¥ / kg)",
    cbExchangeRate: "FX Rate (¥ CNY per $/£)",
    cbTariffPct: "Import Duty / Tariff (% of Cost)",
    cbVatPct: "Output VAT Included in Price (%)",
    cbFxSpreadPct: "Payout Withdrawal FX Fee (%)",
    cbNetRmb: "True Take-Home Profit (¥ RMB)",
    cbNetLocal: "Net Profit in Store Currency",
    cbLandedCost: "Total Landed Cost (COGS + Freight + Duty + Last-Mile)",
    cbVatExtracted: "Output VAT Extracted from Gross Sale",
    cbFxFee: "Payout FX Withdrawal Spread",
    cbLandedRoi: "True Landed ROI",

    auditBadge: "100% BROWSER-LOCAL FORENSIC AUDITOR",
    auditTitle: "Marketplace Settlement CSV Profit Auditor",
    auditSubtitle:
      "Drop your exported order or payout CSV from Etsy, eBay, TikTok Shop, Amazon, or Shopify to expose money-losing orders, ad bleed, and refund drag — zero server upload.",
    auditUploadBtn: "Import Order CSV",
    auditDemoBtn: "Load 12-Order Realistic Demo",
    auditExportBtn: "Export Audited CSV",
    auditDefaultCogsLabel: "Fallback COGS (% of Sale if not in CSV)",
    auditDropHint: "Drag & drop any settlement CSV here, or click Import Order CSV above.",
    auditPrivacyNote: "100% local in your browser — financial statements never leave your device.",
    auditKpiGross: "Audited Gross Sales",
    auditKpiBleed: "Fees + Ads + Refund Bleed",
    auditKpiLosingOrders: "Money-Losing Orders",
    auditKpiTrueNet: "True Pocketed Net Profit",
    auditOfOrders: "of orders lost money",
    auditSkuSectionTitle: "SKU Profit & Bleeder Diagnostics (Worst First)",
    auditSkuSectionSub: "Automatically surfaces SKUs silently losing money after ad spend, shipping labels, and refunds.",
    auditOrderSectionTitle: "Order-by-Order Forensic Breakdown",
    auditColSku: "SKU / Product",
    auditColOrders: "Orders",
    auditColRefunds: "Refunds",
    auditColGross: "Gross",
    auditColFeesAds: "Fees + Ads",
    auditColShipRefund: "Ship + Refund",
    auditColCogs: "Est. COGS",
    auditColNet: "True Net",
    auditColStatus: "Health",
    auditStatusBleeding: "Losing Money",
    auditStatusThin: "Thin (<15%)",
    auditStatusHealthy: "Healthy",
    auditColOrderId: "Order ID",
    auditColPlatformFee: "Platform Fee",
    auditColAdFee: "Ad / Creator",
    auditColShipping: "Shipping",
    auditColRefund: "Refund",

    cmdPrompt1: "Try \"$45 TikTok vs Etsy\"",
    cmdPrompt2: "Try \"Amazon FBA 2027\"",
    cmdPrompt3: "Try \"CSV loss audit\"",
    cmdPrompt4: "Try \"Poshmark $15 cliff\"",
    cmdAskAiPrefix: "Run AI Profit Copilot for",
    cmdQuickToolsLabel: "Calculators & Studio Workbenches",
    navStartBtn: "Open Arena",

    heroTwoTone1: "Price smarter.",
    heroTwoTone2: "Spot hidden fee bleed.",
    heroTwoTone3Muted: "Keep your true payout.",
    heroFreeBold: "Free & 100% browser-local.",
    heroFreeSub: "Zero sign-up · 2027 US & UK schedules.",
    heroJoinBtn: "Try Live Studio",
    heroUsedAcross: "Audited across 26 US ($) & UK (£) platforms & gateways",

    showcaseTabArena: "26-Platform Arena",
    showcaseTabAi: "AI Profit Copilot",
    showcaseTabAudit: "CSV Statement Audit",
    showcaseTabStress: "Returns & Cross-Border",
    showcaseTabHistory: "2018–2027 Fee Curves",

    kpiMarketplacesLabel: "US ($) & UK (£) Marketplaces",
    kpiYearsValue: "9+",
    kpiYearsLabel: "Years of Fee Changes Tracked",
    kpiBulkLabel: "Bulk SKUs Priced Locally",
    kpiPrivacyLabel: "Client-Side · Zero Upload",

    canvasBadge: "Interactive Profit Studio",
    canvasTitle1: "Every hidden margin killer.",
    canvasTitle2Muted: "Exposed before you list.",
    canvasDragMe: "Drag canvas",
    canvasResetPos: "Center",
    acc1Title: "Explore 2027 fee cliffs on an interactive canvas",
    acc1Desc: "Pan across real threshold traps — from Poshmark's $15 cliff and eBay's $150 sneaker tier to Jan 2027 Amazon FBA fulfillment shifts.",
    acc2Title: "Catch money-losing SKUs from order CSVs",
    acc2Desc: "Drop exported payout statements to automatically surface SKUs bleeding cash after ad spend, shipping labels, and refund penalties.",
    acc3Title: "Reverse-price for your exact target margin",
    acc3Desc: "Slide your desired net margin and compute the exact retail price required across Etsy, TikTok Shop, eBay, and Amazon simultaneously.",
    acc4Title: "Track 2018–2027 commission hikes & cuts",
    acc4Desc: "Compare multi-year fee trajectories — see which marketplaces raised take-rates and which dropped seller fees to 0%.",

    cardPoshTitle: "Poshmark $15 Cliff",
    cardPoshBadge: "+$0.04 Trick",
    cardPoshList: "List",
    cardPoshNet: "Net",
    cardAmzBadge: "Jan 15 Rule",
    cardAmzSub: "$32 Small Std ($3.70 FBA)",
    cardEbayTitle: "eBay $150+ Sneakers",
    cardEbayDesc: "Per-order $0.40 fee waived + FVF drops by 5.6% at $150+.",
    cardZeroTitle: "0% Commission",
    cardZeroDesc: "Depop US charges only 3.3% + $0.45 processing; Vinted UK is £0 seller fee.",

    wallBadge: "26 Marketplace & Payment Calculators",
    wallTitle1: "All 26 channels.",
    wallTitle2Muted: "Decoded to the exact cent.",
    wallAccUsTitle: "16 US ($) Retail & Resale Marketplaces",
    wallAccUsDesc: "Covers Amazon FBA, Walmart WFS, Temu Local, TikTok Shop, Etsy, eBay, StockX, GOAT, Grailed, Reverb, TCGplayer & Faire.",
    wallAccUkTitle: "6 UK (£) Marketplace Calculators",
    wallAccUkDesc: "Includes Amazon UK (2% DST), Etsy UK, TikTok UK, eBay UK, plus £0-fee Vinted and Depop UK with 20% VAT support.",
    wallAccZeroTitle: "Direct Storefronts & Payment Gateways",
    wallAccZeroDesc: "Compare Shopify, Stripe, PayPal Commercial Cross-Border, and Gumroad Creator payouts against marketplace take-rates.",

    snapTitle1: "Real seller scenarios,",
    snapTitle2Muted: "stress-tested across every tier.",

    groupAll: "All 26 Channels",
    groupPinned: "My Pinned",
    groupFlagship: "Major Retail (7)",
    groupResale: "Resale & Niche (9)",
    groupUk: "UK Market £ (6)",
    groupPayments: "Payments & Creator (4)",

    wsDefaultsBtn: "My Store",
    wsVaultBtn: "SKU Vault",
    wsPulseBtn: "2027 Pulse · Request Platform",

    defaultsTitle: "My Store Defaults",
    defaultsSub: "Saved 100% locally in your browser — personalize your pinned platforms, baseline costs, and target margin floor.",
    defaultsShopName: "Workspace Nickname",
    defaultsShopPlaceholder: "e.g. My Cross-Border Desk",
    defaultsPinnedLabel: "Pinned Primary Platforms (shown first)",
    defaultsPackCost: "Packaging / Mailer Cost ($)",
    defaultsShipCost: "Default Shipping Label ($)",
    defaultsReturnPct: "Typical Return Rate (%)",
    defaultsMarginFloor: "Target Net Margin Red-Line (%)",
    defaultsFxUsd: "USD → CNY Rate (¥)",
    defaultsFxGbp: "GBP → CNY Rate (¥)",
    defaultsAutoApply: "Auto-prefill my shipping & packaging defaults in calculators",
    defaultsSaveBtn: "Save My Store Defaults",
    defaultsSavedToast: "Saved locally!",

    vaultTitle: "My SKU Profit Vault",
    vaultSub: "Bookmark candidate products as you research, tag decisions, compare margins, or export a local backup.",
    vaultEmpty: "No saved SKUs yet. Open any calculator and click 'Save to SKU Vault' to build your private shortlist.",
    vaultSaveSkuBtn: "Save to SKU Vault",
    vaultSavedToast: "Saved to SKU Vault!",
    vaultSkuPlaceholder: "Product / SKU name (e.g. Canvas Tote)",
    vaultStatusReady: "Ready to List",
    vaultStatusOpt: "Negotiate Cost",
    vaultStatusPass: "Too Thin",
    vaultExportCsv: "Export CSV",
    vaultCopyBackup: "Copy Sync Backup",
    vaultImportBackup: "Import Backup",
    vaultOpenCalc: "Re-open",

    calcApplyDefaults: "Apply My Store Defaults",
    calcDefaultsActive: "Store Defaults Applied",
    calcPinPlatform: "Pin to My Store",
    calcPinned: "Pinned",
    calcFloorAbove: "above your margin floor",
    calcFloorBelow: "below your margin floor",
    convToggleBtn: "¥ RMB / cm·g → inch·lb & FBA Converter",
    convRmbLabel: "Factory Quote (¥ RMB)",
    convApplyCost: "Fill COGS",
    convDimLabel: "Parcel L × W × H (cm)",
    convWeightG: "Weight (g)",
    convMatchedTier: "2027 FBA Tier Match:",
    convApplyTier: "Apply FBA Tier",

    wishTitle: "2027 Fee Policy Pulse & Platform Wishlist",
    wishSub: "All 26 calculators are verified against January 2027 published schedules. Vote or request your next marketplace below.",
    wishPulseNote: "Latest sync: Jan 15, 2027 Amazon FBA Standard-Size rates, Walmart WFS, GOAT cash-out & Gumroad direct split.",
    wishVoteLabel: "Vote for next calculator addition (saved locally + copyable feedback):",
    wishCustomPlaceholder: "Request a platform, country domain, or report a fee change...",
    wishSubmitBtn: "Copy Feedback / Email Us",
    wishCopiedToast: "Feedback copied!",

    vaultCountLabel: "Saved SKUs",
    vaultAvgMarginLabel: "Avg Margin",
    vaultFilterAll: "All",
    wsLocalFooter: "100% Browser-Local Workspace",
  },

  zh: {
    navAudit: "账单照妖镜",
    navAuditDesc: "拖入平台导出的真实订单 CSV，一秒揪出偷偷亏钱的 SKU 与退货广告黑洞",

    arenaBadge: "首屏零打字实时沙盘 · 拖动滑块即刻重排",
    arenaTitle: "26 大渠道实时净利 & 退货/跨境压力测试擂台",
    arenaSubtitle:
      "拖动售价或退货率滑块，实时同屏对比 2027 真实到手利润、平台退货罚金与跨境人民币结汇净利。",
    arenaPresetApparel: "女装服饰 ($42)",
    arenaPresetSneakers: "潮流球鞋 ($220)",
    arenaPresetPod: "手作 / POD ($35)",
    arenaPresetElectronics: "3C 数码 ($129)",
    arenaPresetCliff: "$15 悬崖实测",
    arenaUsMarket: "美国站 ($) · 10 平台",
    arenaUkMarket: "英国站 (£) · 5 平台",
    arenaSalePrice: "商品标价",
    arenaUnitCost: "拿货成本",
    arenaShipCost: "尾程面单费",
    arenaReturnRate: "退货率压力测试",
    arenaCrossBorderToggle: "跨境卖家模式（人民币工厂拿货 + 头程 + 英国 VAT + 结汇损耗）",
    arenaCrossBorderHint:
      "自动折算人民币采购成本、350g 空派头程（¥48/kg）、英区 20% 含税售价销项 VAT 剥离及 0.7% 提现汇损。",
    arenaBestBadge: "#1 到手最高",
    arenaSpreadPrefix: "跨平台利润差：",
    arenaSpreadMid: "比垫底平台每单多赚",
    arenaSpreadMonthly: "（按月销 100 单算多赚：",
    arenaCliffPoshmark:
      "触发 Poshmark $15 费率悬崖：标价 $14.99（固定扣 $2.95）实际到手比标 $15.00（扣 20%）赚得更多！",
    arenaCliffEbaySneaker:
      "触发 eBay $150 球鞋优惠档：售价满 $150 成交费直降至 8%（且免每单固定费）！",
    arenaEffectiveFee: "综合费率",
    arenaReturnAdjustedNote: "已扣退货损耗",
    arenaOpenCalcHint: "点击任意平台条形图，一键带入当前参数进入完整精算页 →",

    stressBadge: "真实经营隐形杀手实测",
    stressTitle: "退货黑洞 & 跨境全链路（¥ 人民币 · 头程 · 关税 · VAT · 结汇）实验室",
    stressSubtitle:
      "普通计算器默认 0 退货且只算本土币种。在这里一键测出扣除平台退款罚金、头程物流、20% 英国 VAT 与提现汇损后的真实底牌。",
    stressTabReturns: "退货损耗与平台罚金",
    stressTabCrossBorder: "跨境模式（¥ 采购 · 头程 · VAT · 结汇）",
    retRateLabel: "预估退货率 (%)",
    retShipLabel: "卖家承担退货运费",
    retWriteOffLabel: "退回商品折损 / 报废率 (%)",
    retPlatformRuleLabel: "2027 该平台退货扣费规则：",
    retLossPerReturn: "每发生 1 单退货的净倒贴亏损",
    retBlendedProfit: "摊薄退货后的真实单均净利",
    retProfitEroded: "被退货吞噬的利润比例",
    retMaxCeiling: "盈亏平衡最高退货率生死线",
    retZeroNotice: "向右拖动退货率滑块，立即测算退货对真实净利的杀伤力。",

    cbSourcingCny: "工厂 / 批发拿货价 (¥ RMB)",
    cbWeightG: "单件打包克重 (g)",
    cbFreightPerKg: "头程空派/海运单价 (¥ / kg)",
    cbExchangeRate: "实时汇率 (¥ RMB / 外币)",
    cbTariffPct: "申报关税税率 (% 按拿货价)",
    cbVatPct: "售价内含销项 VAT 税率 (%)",
    cbFxSpreadPct: "第三方收款提现汇损 (%)",
    cbNetRmb: "单均真实到手净利 (¥ 人民币)",
    cbNetLocal: "店铺原币种净利",
    cbLandedCost: "全链路落地总成本（拿货 + 头程 + 关税 + 尾程）",
    cbVatExtracted: "从含税售价剥离的销项 VAT",
    cbFxFee: "收款结汇手续费损耗",
    cbLandedRoi: "跨境全链路真实 ROI",

    auditBadge: "100% 浏览器纯本地查账 · 绝不上传财务数据",
    auditTitle: "平台真实结算单 CSV 利润照妖镜",
    auditSubtitle:
      "直接拖入从 Etsy、eBay、TikTok Shop、Amazon 或 Shopify 导出的订单/账单 CSV，一秒揪出表面出单热闹、实则因广告和退货在偷偷亏钱的 SKU。",
    auditUploadBtn: "导入平台账单 CSV",
    auditDemoBtn: "一键加载 12 单真实感演示账单",
    auditExportBtn: "导出查账报告 CSV",
    auditDefaultCogsLabel: "默认成本率（CSV 未含成本列时按售价 % 估算）",
    auditDropHint: "将任意平台导出的订单 CSV 文件拖入此处，或点击上方「一键加载演示账单」体验。",
    auditPrivacyNote: "所有账单均在您的浏览器本地内存中解析，绝不上传任何服务器。",
    auditKpiGross: "账单总销售额 (GMV)",
    auditKpiBleed: "佣金 + 广告 + 退款总失血",
    auditKpiLosingOrders: "实际亏钱订单数",
    auditKpiTrueNet: "扣除一切后真实落袋净利",
    auditOfOrders: "的订单实际在倒贴亏钱",
    auditSkuSectionTitle: "SKU 盈亏体检榜（亏钱货品自动置顶报警）",
    auditSkuSectionSub: "自动按真实落袋净利从低到高排序，优先暴露被退货、低客单固定费和广告吞噬的亏损款。",
    auditOrderSectionTitle: "逐笔订单资金去向明细",
    auditColSku: "SKU / 商品名称",
    auditColOrders: "总单数",
    auditColRefunds: "退货单",
    auditColGross: "总销售额",
    auditColFeesAds: "佣金+广告",
    auditColShipRefund: "运费+退款",
    auditColCogs: "商品成本",
    auditColNet: "真实净利",
    auditColStatus: "健康度",
    auditStatusBleeding: "倒贴亏损",
    auditStatusThin: "微利 (<15%)",
    auditStatusHealthy: "利润健康",
    auditColOrderId: "订单号",
    auditColPlatformFee: "平台佣金",
    auditColAdFee: "广告/达人",
    auditColShipping: "物流面单",
    auditColRefund: "退款金额",

    cmdPrompt1: "试试 \"TikTok 对比 Etsy $45\"",
    cmdPrompt2: "试试 \"Amazon FBA 2027\"",
    cmdPrompt3: "试试 \"CSV 账单查亏损\"",
    cmdPrompt4: "试试 \"英国 20% VAT 净利\"",
    cmdAskAiPrefix: "用 AI 利润助手直接测算：",
    cmdQuickToolsLabel: "直达平台计算器与专业工作台",
    navStartBtn: "立即实测",

    heroTwoTone1: "算清每一单成本。",
    heroTwoTone2: "揪出隐形退货黑洞。",
    heroTwoTone3Muted: "守住真实落袋净利。",
    heroFreeBold: "永久免费 · 100% 浏览器本地运算",
    heroFreeSub: "免注册登录 · 同步 2027 美英最新费率",
    heroJoinBtn: "体验实时沙盘",
    heroUsedAcross: "完整覆盖 26 大美英主流电商平台与收款通道",

    showcaseTabArena: "26 平台实时擂台",
    showcaseTabAi: "AI 一句话精算",
    showcaseTabAudit: "CSV 账单照妖镜",
    showcaseTabStress: "退货与跨境 ¥/VAT",
    showcaseTabHistory: "2018–2027 费率曲线",

    kpiMarketplacesLabel: "美英主流电商平台全覆盖",
    kpiYearsValue: "9 年+",
    kpiYearsLabel: "2018–2027 历年佣金变动追踪",
    kpiBulkLabel: "本地批量选品反推 SKU 上限",
    kpiPrivacyLabel: "纯前端计算 · 财务零上传",

    canvasBadge: "交互式利润精算画布",
    canvasTitle1: "每一处吞噬利润的暗礁，",
    canvasTitle2Muted: "在上架前一目了然。",
    canvasDragMe: "按住拖动画布",
    canvasResetPos: "回正",
    acc1Title: "在可拖拽画布上透视 2027 费率悬崖",
    acc1Desc: "自由拖动查看真实定价盲区：从 Poshmark $15 临界点、eBay $150 球鞋降佣档，到 2027 年 1 月 Amazon FBA 履约费上调。",
    acc2Title: "导入真实账单 CSV 自动标红亏损款",
    acc2Desc: "拖入平台结算单，一秒揪出表面出单热闹、实则被达人佣金、广告与退货罚金掏空的倒贴 SKU。",
    acc3Title: "滑动目标利润率，跨平台反推安全标价",
    acc3Desc: "设定您期望的净利率，实时同屏反推在 Etsy、TikTok Shop、eBay 与 Amazon 上分别需要标多少售价。",
    acc4Title: "纵览 2018–2027 九年平台涨佣与免佣史",
    acc4Desc: "清晰对比哪些平台连年上调综合抽成，哪些平台彻底取消卖家成交佣金转向零佣金模式。",

    cardPoshTitle: "Poshmark $15 费率悬崖",
    cardPoshBadge: "多赚技巧",
    cardPoshList: "标价",
    cardPoshNet: "净利",
    cardAmzBadge: "1月15日新规",
    cardAmzSub: "$32 小号标准件 ($3.70 FBA)",
    cardEbayTitle: "eBay $150+ 球鞋专档",
    cardEbayDesc: "满 $150 免除 $0.40 固定费，成交佣金直降 5.6% 至 8%。",
    cardZeroTitle: "0% 卖家佣金模式",
    cardZeroDesc: "Depop 美区仅收 3.3%+$0.45 通道费；Vinted 英国站卖家 £0 佣金。",

    wallBadge: "26 大平台与收款通道精算库",
    wallTitle1: "26 大电商与收款通道，",
    wallTitle2Muted: "精确拆解到每一分钱。",
    wallAccUsTitle: "16 大美国站 ($) 综合与垂直平台",
    wallAccUsDesc: "完整覆盖 Amazon FBA、Walmart WFS、Temu 本土/半托管、TikTok Shop、Etsy、eBay、StockX、GOAT、Grailed、Reverb、TCGplayer 与 Faire 批发。",
    wallAccUkTitle: "6 大英国站 (£) 独立计算器",
    wallAccUkDesc: "内置 Amazon UK（含 2% 数字服务税）、Etsy UK、TikTok UK、eBay UK，以及 Vinted / Depop UK 免佣与 20% VAT 剥离。",
    wallAccZeroTitle: "独立站与跨境高频收款通道",
    wallAccZeroDesc: "一键对比 Shopify、Stripe、PayPal 商业跨境收款及 Gumroad 数字创作者抽成。",

    snapTitle1: "真实卖家高频场景，",
    snapTitle2Muted: "跨价格带深度对决。",

    groupAll: "全部 26 渠道",
    groupPinned: "我的主营",
    groupFlagship: "主流综合电商 (7)",
    groupResale: "潮牌球鞋垂直 (9)",
    groupUk: "英国站 £ (6)",
    groupPayments: "独立站与收款 (4)",

    wsDefaultsBtn: "我的店铺底牌",
    wsVaultBtn: "我的选品本",
    wsPulseBtn: "2027 费率动态 · 许愿新平台",

    defaultsTitle: "我的店铺默认底牌",
    defaultsSub: "100% 保存在您的浏览器本地——设定一次主营平台、包材运费与利润红线，打开即您的专属工作台。",
    defaultsShopName: "工作台昵称",
    defaultsShopPlaceholder: "例如：我的美英跨境选品台",
    defaultsPinnedLabel: "常驻置顶主营平台（点击星标收藏）",
    defaultsPackCost: "默认单件包材费 ($)",
    defaultsShipCost: "默认尾程面单费 ($)",
    defaultsReturnPct: "日常预估退货率 (%)",
    defaultsMarginFloor: "最低目标净利率红线 (%)",
    defaultsFxUsd: "美元兑人民币汇率 (¥)",
    defaultsFxGbp: "英镑兑人民币汇率 (¥)",
    defaultsAutoApply: "打开计算器时自动带入我的包材与默认运费底牌",
    defaultsSaveBtn: "保存我的店铺底牌",
    defaultsSavedToast: "已保存在本地！",

    vaultTitle: "我的选品利润本",
    vaultSub: "选品测款时随手收藏候选 SKU，标记上架决策、横向比对人民币净利，支持一键导出备份。",
    vaultEmpty: "选品本还是空的。在任意计算器点击「★ 存入我的选品本」，即可把测算过的潜力款沉淀在这里。",
    vaultSaveSkuBtn: "存入我的选品本",
    vaultSavedToast: "已存入选品本！",
    vaultSkuPlaceholder: "输入商品/款号备注（如：重磅卫衣-03）",
    vaultStatusReady: "准备上架",
    vaultStatusOpt: "待压供应链成本",
    vaultStatusPass: "利润太薄放弃",
    vaultExportCsv: "导出 Excel/CSV",
    vaultCopyBackup: "复制跨设备同步码",
    vaultImportBackup: "导入同步码",
    vaultOpenCalc: "重新精算",

    calcApplyDefaults: "带入我的店铺底牌",
    calcDefaultsActive: "已启用店铺底牌",
    calcPinPlatform: "设为主营平台",
    calcPinned: "已置顶主营",
    calcFloorAbove: "高于您的净利红线",
    calcFloorBelow: "低于您的净利红线",
    convToggleBtn: "¥ 人民币拿货 / 厘米·克 ↔ 英寸·磅 & FBA 自动配档",
    convRmbLabel: "1688/工厂拿货价 (¥ RMB)",
    convApplyCost: "填入成本",
    convDimLabel: "包裹 长 × 宽 × 高 (cm)",
    convWeightG: "实重 (g)",
    convMatchedTier: "自动匹配 2027 FBA 档位：",
    convApplyTier: "应用该 FBA 档位",

    wishTitle: "2027 官方费率核验动态 & 新平台许愿池",
    wishSub: "全站 26 大渠道均已核验至 2027 年 1 月最新费率规则。欢迎为下一批想用的平台投票或提交费率纠错。",
    wishPulseNote: "最近同步：2027.01.15 Amazon FBA 标准件新规、Walmart WFS、GOAT 提现费及 PayPal/Stripe 跨境通道。",
    wishVoteLabel: "点选您希望优先新增的平台（本地记录投票 + 一键反馈）：",
    wishCustomPlaceholder: "填写想增加的平台（如 Shopee 东南亚、Mercari 日本、Amazon 德国站）或纠错建议……",
    wishSubmitBtn: "复制反馈并发送邮件",
    wishCopiedToast: "反馈内容已复制！",

    vaultCountLabel: "已存款式",
    vaultAvgMarginLabel: "平均净利率",
    vaultFilterAll: "全部",
    wsLocalFooter: "100% 浏览器本地专属工作台",
  },

  es: {
    navAudit: "Auditor CSV",
    navAuditDesc: "Analiza archivos CSV de pedidos para detectar SKUs con pérdidas y fugas por devoluciones",

    arenaBadge: "ARENA INTERACTIVA · SIN ESCRIBIR",
    arenaTitle: "Arena en Vivo de Ganancia Real en 26 Canales",
    arenaSubtitle:
      "Arrastra el precio o la tasa de devolución y compara al instante la ganancia neta 2027 tras comisiones y reembolsos.",
    arenaPresetApparel: "Moda ($42)",
    arenaPresetSneakers: "Zapatillas ($220)",
    arenaPresetPod: "Artesanía / POD ($35)",
    arenaPresetElectronics: "Electrónica ($129)",
    arenaPresetCliff: "Umbral $15",
    arenaUsMarket: "EE. UU. ($) · 10",
    arenaUkMarket: "Reino Unido (£) · 5",
    arenaSalePrice: "Precio de Venta",
    arenaUnitCost: "Costo Producto",
    arenaShipCost: "Etiqueta Envío",
    arenaReturnRate: "Tasa de Devolución",
    arenaCrossBorderToggle: "Modo Transfronterizo (Compra ¥ CNY + Flete + IVA/FX)",
    arenaCrossBorderHint:
      "Simula costo en ¥ CNY, flete aéreo (350g), extracción de IVA 20% UK y comisión cambiaria 0.7%.",
    arenaBestBadge: "#1 Mayor Ganancia",
    arenaSpreadPrefix: "Brecha:",
    arenaSpreadMid: "supera al último por",
    arenaSpreadMonthly: "por pedido (100 pedidos/mes:",
    arenaCliffPoshmark:
      "Alerta Poshmark $15: ¡Publicar a $14.99 ($2.95 fijo) deja MÁS ganancia que $15.00 (20%)!",
    arenaCliffEbaySneaker:
      "Tarifa Zapatillas eBay $150+: ¡La comisión baja al 8% a partir de $150!",
    arenaEffectiveFee: "comisión ef.",
    arenaReturnAdjustedNote: "incl. devoluciones",
    arenaOpenCalcHint: "Haz clic en cualquier barra para abrir su calculadora completa →",

    stressBadge: "FACTORES REALES DE MARGEN",
    stressTitle: "Simulador de Devoluciones y Comercio Transfronterizo (¥ / IVA / Arancel / FX)",
    stressSubtitle:
      "Descubre cuánto ganas realmente después de penalizaciones por reembolso, flete internacional, IVA y cambio de divisa.",
    stressTabReturns: "Impacto de Devoluciones",
    stressTabCrossBorder: "Transfronterizo (¥ CNY · IVA · FX)",
    retRateLabel: "Tasa de Devolución Estimada (%)",
    retShipLabel: "Envío de Retorno Pagado por Vendedor",
    retWriteOffLabel: "Merma de Producto Devuelto (%)",
    retPlatformRuleLabel: "Regla de Reembolso 2027:",
    retLossPerReturn: "Pérdida Neta por Pedido Devuelto",
    retBlendedProfit: "Ganancia Real Ajustada / Pedido",
    retProfitEroded: "Ganancia Erosionada por Devoluciones",
    retMaxCeiling: "Tasa Máxima de Devolución sin Pérdidas",
    retZeroNotice: "Sube la tasa de devolución por encima de 0% para simular pérdidas ocultas.",

    cbSourcingCny: "Costo Fábrica (¥ CNY)",
    cbWeightG: "Peso Paquete (g)",
    cbFreightPerKg: "Flete Internacional (¥ / kg)",
    cbExchangeRate: "Tipo de Cambio (¥ por $/£)",
    cbTariffPct: "Arancel de Importación (%)",
    cbVatPct: "IVA Incluido en Precio (%)",
    cbFxSpreadPct: "Comisión Retiro Divisa (%)",
    cbNetRmb: "Ganancia Neta Real (¥ RMB)",
    cbNetLocal: "Ganancia en Moneda Local",
    cbLandedCost: "Costo Total Puesto en Destino",
    cbVatExtracted: "IVA Extraído del Precio Bruto",
    cbFxFee: "Costo de Conversión de Retiro",
    cbLandedRoi: "ROI Real Total",

    auditBadge: "AUDITORÍA CSV 100% LOCAL EN TU NAVEGADOR",
    auditTitle: "Auditor Forense de Liquidaciones CSV",
    auditSubtitle:
      "Arrastra tu CSV de pedidos de Etsy, eBay, TikTok Shop, Amazon o Shopify para detectar pedidos con pérdidas, gasto publicitario y sangría por reembolsos.",
    auditUploadBtn: "Importar CSV",
    auditDemoBtn: "Cargar Demo de 12 Pedidos",
    auditExportBtn: "Exportar CSV Auditado",
    auditDefaultCogsLabel: "Costo Estimado (% si falta en CSV)",
    auditDropHint: "Arrastra aquí tu archivo CSV de pedidos o prueba la Demo.",
    auditPrivacyNote: "Procesado 100% localmente: tus estados financieros nunca se suben.",
    auditKpiGross: "Ventas Brutas",
    auditKpiBleed: "Comisiones + Ads + Reembolsos",
    auditKpiLosingOrders: "Pedidos con Pérdida",
    auditKpiTrueNet: "Ganancia Neta Real",
    auditOfOrders: "de los pedidos perdieron dinero",
    auditSkuSectionTitle: "Diagnóstico por SKU (Pérdidas Primero)",
    auditSkuSectionSub: "Destaca primero los productos que pierden dinero tras anuncios, envíos y devoluciones.",
    auditOrderSectionTitle: "Desglose Forense Pedido por Pedido",
    auditColSku: "SKU / Producto",
    auditColOrders: "Pedidos",
    auditColRefunds: "Reembolsos",
    auditColGross: "Bruto",
    auditColFeesAds: "Comis. + Ads",
    auditColShipRefund: "Envío + Reemb.",
    auditColCogs: "Costo",
    auditColNet: "Neto Real",
    auditColStatus: "Estado",
    auditStatusBleeding: "En Pérdida",
    auditStatusThin: "Margen Bajo",
    auditStatusHealthy: "Rentable",
    auditColOrderId: "ID Pedido",
    auditColPlatformFee: "Comisión",
    auditColAdFee: "Ads / Afiliado",
    auditColShipping: "Envío",
    auditColRefund: "Reembolso",

    cmdPrompt1: "Prueba \"$45 TikTok vs Etsy\"",
    cmdPrompt2: "Prueba \"Amazon FBA 2027\"",
    cmdPrompt3: "Prueba \"Auditoría CSV\"",
    cmdPrompt4: "Prueba \"Umbral Poshmark $15\"",
    cmdAskAiPrefix: "Calcular con IA para",
    cmdQuickToolsLabel: "Calculadoras y Herramientas",
    navStartBtn: "Abrir Arena",

    heroTwoTone1: "Fija mejores precios.",
    heroTwoTone2: "Detecta fugas ocultas.",
    heroTwoTone3Muted: "Protege tu ganancia neta.",
    heroFreeBold: "Gratis y 100% local en tu navegador.",
    heroFreeSub: "Sin registro · Tarifas EE. UU. y UK 2027.",
    heroJoinBtn: "Probar Estudio",
    heroUsedAcross: "26 plataformas y pasarelas de EE. UU. ($) y UK (£)",

    showcaseTabArena: "Arena 26 Canales",
    showcaseTabAi: "Copiloto IA",
    showcaseTabAudit: "Auditoría CSV",
    showcaseTabStress: "Devoluciones y FX",
    showcaseTabHistory: "Historial 2018–2027",

    kpiMarketplacesLabel: "Mercados EE. UU. ($) y UK (£)",
    kpiYearsValue: "9+",
    kpiYearsLabel: "Años de Tarifas Auditadas",
    kpiBulkLabel: "SKUs Masivos en Local",
    kpiPrivacyLabel: "100% Privado · Sin Subidas",

    canvasBadge: "Estudio Interactivo de Margen",
    canvasTitle1: "Cada fuga oculta de margen.",
    canvasTitle2Muted: "Revelada antes de publicar.",
    canvasDragMe: "Arrástrame",
    canvasResetPos: "Centrar",
    acc1Title: "Explora umbrales de tarifas 2027 en el lienzo",
    acc1Desc: "Arrastra las tarjetas para ver el salto de $15 en Poshmark, el nivel de $150 en eBay y las tarifas Amazon FBA 2027.",
    acc2Title: "Detecta SKUs en pérdida desde tus CSV",
    acc2Desc: "Analiza reportes de pedidos localmente para descubrir productos que pierden dinero tras anuncios y devoluciones.",
    acc3Title: "Calcula precios inversos según tu margen meta",
    acc3Desc: "Ajusta tu margen objetivo y obtén al instante el precio de venta exacto en Etsy, TikTok Shop, eBay y Amazon.",
    acc4Title: "Compara subidas y recortes 2018–2027",
    acc4Desc: "Visualiza la evolución histórica de comisiones en las 15 plataformas.",

    cardPoshTitle: "Umbral Poshmark $15",
    cardPoshBadge: "Truco +$0.04",
    cardPoshList: "Precio",
    cardPoshNet: "Neto",
    cardAmzBadge: "Regla 15 Ene",
    cardAmzSub: "$32 Estándar ($3.70 FBA)",
    cardEbayTitle: "eBay Sneakers $150+",
    cardEbayDesc: "Sin cargo fijo de $0.40 y comisión reducida al 8% desde $150.",
    cardZeroTitle: "0% Comisión",
    cardZeroDesc: "Depop EE. UU. solo cobra pago (3.3%+$0.45); Vinted UK es £0.",

    wallBadge: "15 Calculadoras Oficiales de Tarifas",
    wallTitle1: "Las 15 plataformas.",
    wallTitle2Muted: "Calculadas al centavo.",
    wallAccUsTitle: "10 Calculadoras de EE. UU. ($)",
    wallAccUsDesc: "Incluye base con impuesto estatal, procesamiento de pagos, niveles FBA y penalizaciones por reembolso.",
    wallAccUkTitle: "5 Calculadoras del Reino Unido (£)",
    wallAccUkDesc: "Incluye extracción de 20% IVA UK, tarifas regulatorias y plataformas con 0% comisión.",
    wallAccZeroTitle: "0% Comisión vs Canales de Alto Tráfico",
    wallAccZeroDesc: "Compara Depop y Vinted UK frente a TikTok Shop, Amazon FBA y Etsy.",

    snapTitle1: "Escenarios reales de venta,",
    snapTitle2Muted: "probados en cada rango de precio.",

    groupAll: "26 Canales",
    groupPinned: "Mis Favoritos",
    groupFlagship: "Retail Principal (7)",
    groupResale: "Reventa y Nicho (9)",
    groupUk: "Reino Unido £ (6)",
    groupPayments: "Pagos y Creadores (4)",

    wsDefaultsBtn: "Mi Tienda",
    wsVaultBtn: "Mis SKUs",
    wsPulseBtn: "Pulso 2027 · Sugerir Plataforma",

    defaultsTitle: "Ajustes Base de Mi Tienda",
    defaultsSub: "Guardado 100% localmente en tu navegador — personaliza tus plataformas favoritas, costos y margen mínimo.",
    defaultsShopName: "Nombre de tu Estudio",
    defaultsShopPlaceholder: "Ej. Mi Estudio E-Commerce",
    defaultsPinnedLabel: "Plataformas Fijadas",
    defaultsPackCost: "Costo Empaque ($)",
    defaultsShipCost: "Envío Base ($)",
    defaultsReturnPct: "Tasa Devolución (%)",
    defaultsMarginFloor: "Margen Neto Mínimo (%)",
    defaultsFxUsd: "Tasa USD → CNY (¥)",
    defaultsFxGbp: "Tasa GBP → CNY (¥)",
    defaultsAutoApply: "Aplicar automáticamente mis costos base al abrir calculadoras",
    defaultsSaveBtn: "Guardar Mis Ajustes",
    defaultsSavedToast: "¡Guardado localmente!",

    vaultTitle: "Mi Libreta de SKUs",
    vaultSub: "Guarda productos candidatos, etiqueta decisiones, compara márgenes o exporta una copia local.",
    vaultEmpty: "Aún no hay SKUs guardados. Pulsa 'Guardar en Mis SKUs' en cualquier calculadora.",
    vaultSaveSkuBtn: "Guardar en Mis SKUs",
    vaultSavedToast: "¡SKU guardado!",
    vaultSkuPlaceholder: "Nombre o código SKU",
    vaultStatusReady: "Listo",
    vaultStatusOpt: "Optimizar",
    vaultStatusPass: "Descartar",
    vaultExportCsv: "Exportar CSV",
    vaultCopyBackup: "Copiar Respaldo",
    vaultImportBackup: "Importar",
    vaultOpenCalc: "Abrir",

    calcApplyDefaults: "Aplicar Ajustes de Mi Tienda",
    calcDefaultsActive: "Ajustes Activos",
    calcPinPlatform: "Fijar Plataforma",
    calcPinned: "Fijada",
    calcFloorAbove: "sobre tu margen meta",
    calcFloorBelow: "bajo tu margen meta",
    convToggleBtn: "Conversor ¥ RMB / cm·g → in·lb y Nivel FBA",
    convRmbLabel: "Costo Fábrica (¥ RMB)",
    convApplyCost: "Aplicar Costo",
    convDimLabel: "Paquete L × A × A (cm)",
    convWeightG: "Peso (g)",
    convMatchedTier: "Nivel FBA 2027:",
    convApplyTier: "Aplicar Nivel FBA",

    wishTitle: "Actualizaciones 2027 y Buzón de Plataformas",
    wishSub: "Las 26 calculadoras están verificadas a enero 2027. Vota o sugiere el próximo mercado.",
    wishPulseNote: "Última verificación: Ene 2027 Amazon FBA, Walmart WFS, GOAT, Stripe y PayPal.",
    wishVoteLabel: "Vota por la próxima plataforma:",
    wishCustomPlaceholder: "Sugiere una plataforma o reporta un cambio de tarifa...",
    wishSubmitBtn: "Copiar y Enviar Sugerencia",
    wishCopiedToast: "¡Copiado!",

    vaultCountLabel: "SKUs",
    vaultAvgMarginLabel: "Margen Prom.",
    vaultFilterAll: "Todos",
    wsLocalFooter: "Espacio 100% Local en tu Navegador",
  },

  de: {
    navAudit: "CSV-Abrechnung",
    navAuditDesc: "Bestell-CSV lokal prüfen und verlustbringende SKUs sowie Retourenkosten aufdecken",

    arenaBadge: "LIVE-SANDBOX · SOFORT INTERAKTIV",
    arenaTitle: "Live-Gewinn- & Retouren-Arena über 26 Kanäle",
    arenaSubtitle:
      "Bewege Preis oder Retourenquote — sieh sofort den echten 2027 Nettogewinn nach Gebühren, Retouren und Wechselkursen.",
    arenaPresetApparel: "Mode ($42)",
    arenaPresetSneakers: "Sneaker ($220)",
    arenaPresetPod: "Handmade / POD ($35)",
    arenaPresetElectronics: "Elektronik ($129)",
    arenaPresetCliff: "$15-Schwelle",
    arenaUsMarket: "US-Markt ($) · 10",
    arenaUkMarket: "UK-Markt (£) · 5",
    arenaSalePrice: "Verkaufspreis",
    arenaUnitCost: "Wareneinsatz",
    arenaShipCost: "Versandlabel",
    arenaReturnRate: "Retourenquote",
    arenaCrossBorderToggle: "Cross-Border-Modus (¥ CNY Einkauf + Fracht + USt./FX)",
    arenaCrossBorderHint:
      "Berechnet ¥ CNY Einkauf, Luftfracht (350g), 20% UK-USt.-Herausrechnung und 0,7% Auszahlungsgebühr.",
    arenaBestBadge: "#1 Höchster Gewinn",
    arenaSpreadPrefix: "Plattform-Differenz:",
    arenaSpreadMid: "schlägt den letzten Platz um",
    arenaSpreadMonthly: "pro Bestellung (bei 100/Monat:",
    arenaCliffPoshmark:
      "Poshmark $15-Schwelle aktiv: $14.99 ($2.95 pauschal) bringt MEHR Netto als $15.00 (20%)!",
    arenaCliffEbaySneaker:
      "eBay $150 Sneaker-Tarif aktiv: Ab $150 sinkt die Verkaufsprovision auf 8%!",
    arenaEffectiveFee: "eff. Gebühr",
    arenaReturnAdjustedNote: "inkl. Retouren",
    arenaOpenCalcHint: "Klicke auf einen Balken, um den Detailrechner mit diesen Werten zu öffnen →",

    stressBadge: "PRAXIS-STRESSTEST",
    stressTitle: "Retouren-Falle & Cross-Border-Kalkulator (¥ / USt. / Zoll / FX)",
    stressSubtitle:
      "Prüfe, was nach nicht erstatteten Plattformgebühren, Rückversand, Einfuhrzoll, 20% UK-USt. und Währungsabzug wirklich übrig bleibt.",
    stressTabReturns: "Retouren & Erstattungen",
    stressTabCrossBorder: "Cross-Border (¥ CNY · USt. · FX)",
    retRateLabel: "Erwartete Retourenquote (%)",
    retShipLabel: "Rückversandkosten (Verkäufer)",
    retWriteOffLabel: "Wertverlust retournierter Ware (%)",
    retPlatformRuleLabel: "2027 Retouren-Gebührenregel:",
    retLossPerReturn: "Nettoverlust je Retoure",
    retBlendedProfit: "Realer Durchschnittsgewinn / Bestellung",
    retProfitEroded: "Gewinnverlust durch Retouren",
    retMaxCeiling: "Maximale Break-Even-Retourenquote",
    retZeroNotice: "Erhöhe die Retourenquote über 0%, um versteckte Retourenverluste zu sehen.",

    cbSourcingCny: "Einkaufspreis ab Werk (¥ CNY)",
    cbWeightG: "Paketgewicht (g)",
    cbFreightPerKg: "Vorlauffracht (¥ / kg)",
    cbExchangeRate: "Wechselkurs (¥ je $/£)",
    cbTariffPct: "Einfuhrzoll (% auf Einkauf)",
    cbVatPct: "Im Preis enthaltene USt. (%)",
    cbFxSpreadPct: "FX-Auszahlungsgebühr (%)",
    cbNetRmb: "Realer Nettogewinn (¥ RMB)",
    cbNetLocal: "Nettogewinn in Shop-Währung",
    cbLandedCost: "Gesamte Einstandskosten (Landed Cost)",
    cbVatExtracted: "Herausgerechnete Umsatzsteuer (VAT)",
    cbFxFee: "Währungs-Auszahlungsabzug",
    cbLandedRoi: "Realer Landed ROI",

    auditBadge: "100% LOKALE CSV-PRÜFUNG IM BROWSER",
    auditTitle: "Marktplatz-Abrechnungs-CSV Gewinnprüfer",
    auditSubtitle:
      "Lade deine Bestell-CSV von Etsy, eBay, TikTok Shop, Amazon oder Shopify hoch, um Verlustbestellungen, Werbekosten und Retourenfresser sofort zu erkennen.",
    auditUploadBtn: "Bestell-CSV importieren",
    auditDemoBtn: "12-Bestellungen-Demo laden",
    auditExportBtn: "Prüfbericht als CSV",
    auditDefaultCogsLabel: "Standard-Wareneinsatz (% falls nicht in CSV)",
    auditDropHint: "CSV-Datei hier ablegen oder oben auf Demo klicken.",
    auditPrivacyNote: "100% lokal im Browser — keine Datenübertragung an Server.",
    auditKpiGross: "Bruttoumsatz",
    auditKpiBleed: "Gebühren + Ads + Retouren",
    auditKpiLosingOrders: "Verlustbestellungen",
    auditKpiTrueNet: "Echter Nettogewinn",
    auditOfOrders: "der Bestellungen machten Verlust",
    auditSkuSectionTitle: "SKU-Diagnose (Verlustbringer zuerst)",
    auditSkuSectionSub: "Zeigt sofort Produkte, die nach Werbung, Versand und Retouren Geld verbrennen.",
    auditOrderSectionTitle: "Einzelbestellungs-Analyse",
    auditColSku: "SKU / Artikel",
    auditColOrders: "Bestell.",
    auditColRefunds: "Retouren",
    auditColGross: "Brutto",
    auditColFeesAds: "Geb. + Ads",
    auditColShipRefund: "Vers. + Ret.",
    auditColCogs: "Einkauf",
    auditColNet: "Echt-Netto",
    auditColStatus: "Status",
    auditStatusBleeding: "Verlust",
    auditStatusThin: "Knapp (<15%)",
    auditStatusHealthy: "Gesund",
    auditColOrderId: "Bestell-ID",
    auditColPlatformFee: "Gebühr",
    auditColAdFee: "Ads / Creator",
    auditColShipping: "Versand",
    auditColRefund: "Erstattung",

    cmdPrompt1: "Suche \"$45 TikTok vs Etsy\"",
    cmdPrompt2: "Suche \"Amazon FBA 2027\"",
    cmdPrompt3: "Suche \"CSV-Verlustprüfung\"",
    cmdPrompt4: "Suche \"Poshmark $15\"",
    cmdAskAiPrefix: "Mit KI-Copilot berechnen:",
    cmdQuickToolsLabel: "Rechner & Studio-Werkzeuge",
    navStartBtn: "Live-Arena",

    heroTwoTone1: "Klüger kalkulieren.",
    heroTwoTone2: "Gebührenfallen erkennen.",
    heroTwoTone3Muted: "Echten Gewinn behalten.",
    heroFreeBold: "Kostenlos & 100% lokal im Browser.",
    heroFreeSub: "Ohne Login · US- & UK-Tarife 2027.",
    heroJoinBtn: "Studio starten",
    heroUsedAcross: "26 US- ($) & UK- (£) Marktplätze und Zahlungsanbieter",

    showcaseTabArena: "26-Kanal-Arena",
    showcaseTabAi: "KI-Gewinn-Copilot",
    showcaseTabAudit: "CSV-Abrechnung",
    showcaseTabStress: "Retouren & FX",
    showcaseTabHistory: "Gebühren 2018–2027",

    kpiMarketplacesLabel: "US- ($) & UK- (£) Marktplätze",
    kpiYearsValue: "9+",
    kpiYearsLabel: "Jahre Gebührenhistorie",
    kpiBulkLabel: "Bulk-SKUs lokal kalkulierbar",
    kpiPrivacyLabel: "100% Lokal · Kein Upload",

    canvasBadge: "Interaktives Gewinn-Studio",
    canvasTitle1: "Jeder versteckte Margenkiller.",
    canvasTitle2Muted: "Aufgedeckt vor dem Listing.",
    canvasDragMe: "Zieh mich",
    canvasResetPos: "Zentrieren",
    acc1Title: "2027 Gebührenschwellen auf der Leinwand erkunden",
    acc1Desc: "Verschiebe die Arbeitsfläche frei und entdecke Preisklippen bei Poshmark ($15), eBay ($150 Sneaker) und Amazon FBA 2027.",
    acc2Title: "Verlustbringende SKUs per CSV entlarven",
    acc2Desc: "Prüfe Bestell-CSVs lokal auf Produkte, die nach Werbung, Versand und Retouren heimlich Verlust machen.",
    acc3Title: "Rückwärtskalkulation für deine Zielmarge",
    acc3Desc: "Wähle deine Wunschmarge und sieh sofort den nötigen Verkaufspreis auf Etsy, TikTok Shop, eBay und Amazon.",
    acc4Title: "Gebührentrends 2018–2027 vergleichen",
    acc4Desc: "Erkenne auf einen Blick, welche Marktplätze Gebühren erhöht oder auf 0% gesenkt haben.",

    cardPoshTitle: "Poshmark $15-Schwelle",
    cardPoshBadge: "+$0.04 Vorteil",
    cardPoshList: "Preis",
    cardPoshNet: "Netto",
    cardAmzBadge: "Ab 15. Jan.",
    cardAmzSub: "$32 Small Std ($3.70 FBA)",
    cardEbayTitle: "eBay $150+ Sneaker",
    cardEbayDesc: "Ab $150 entfällt $0.40 Fixgebühr + Provision sinkt auf 8%.",
    cardZeroTitle: "0% Verkaufsgebühr",
    cardZeroDesc: "Depop US nur Zahlungsgebühr (3.3%+$0.45); Vinted UK £0.",

    wallBadge: "15 Marktplatz-Rechner",
    wallTitle1: "Alle 15 Plattformen.",
    wallTitle2Muted: "Auf den Cent genau berechnet.",
    wallAccUsTitle: "10 US-Marktplatz-Rechner ($)",
    wallAccUsDesc: "Inklusive US-Sales-Tax-Bemessung, Zahlungsgebühren, Amazon-FBA-Größenklassen und Retourenabzügen.",
    wallAccUkTitle: "5 UK-Marktplatz-Rechner (£)",
    wallAccUkDesc: "Mit 20% UK-USt.-Herausrechnung, Digitalgebühren sowie 0%-Modellen bei Vinted und Depop UK.",
    wallAccZeroTitle: "0%-Gebühr vs. Reichweiten-Plattformen",
    wallAccZeroDesc: "Vergleiche Depop und Vinted UK direkt mit TikTok Shop, Amazon FBA und Etsy.",

    snapTitle1: "Reale Verkaufsszenarien,",
    snapTitle2Muted: "in jeder Preisstufe getestet.",

    groupAll: "Alle 26 Kanäle",
    groupPinned: "Meine Favoriten",
    groupFlagship: "Haupt-Marktplätze (7)",
    groupResale: "Resale & Nische (9)",
    groupUk: "UK-Markt £ (6)",
    groupPayments: "Zahlung & Creator (4)",

    wsDefaultsBtn: "Mein Shop",
    wsVaultBtn: "SKU-Merkliste",
    wsPulseBtn: "2027-Update · Plattform wünschen",

    defaultsTitle: "Meine Shop-Standardwerte",
    defaultsSub: "100% lokal im Browser gespeichert — lege Hauptplattformen, Verpackung, Versand und Mindestmarge fest.",
    defaultsShopName: "Arbeitsbereich-Name",
    defaultsShopPlaceholder: "z. B. Mein Kalkulations-Desk",
    defaultsPinnedLabel: "Angeheftete Plattformen",
    defaultsPackCost: "Verpackungskosten ($)",
    defaultsShipCost: "Standard-Versand ($)",
    defaultsReturnPct: "Retourenquote (%)",
    defaultsMarginFloor: "Mindest-Nettomarge (%)",
    defaultsFxUsd: "Kurs USD → CNY (¥)",
    defaultsFxGbp: "Kurs GBP → CNY (¥)",
    defaultsAutoApply: "Standardkosten automatisch in Rechnern vorausfüllen",
    defaultsSaveBtn: "Standardwerte speichern",
    defaultsSavedToast: "Lokal gespeichert!",

    vaultTitle: "Meine SKU-Gewinnliste",
    vaultSub: "Speichere Produktkandidaten, markiere Entscheidungen und exportiere deine Liste jederzeit lokal.",
    vaultEmpty: "Noch keine SKUs gespeichert. Klicke im Rechner auf 'In SKU-Liste speichern'.",
    vaultSaveSkuBtn: "In SKU-Liste speichern",
    vaultSavedToast: "Gespeichert!",
    vaultSkuPlaceholder: "Produkt- / SKU-Name",
    vaultStatusReady: "Startklar",
    vaultStatusOpt: "Einkauf prüfen",
    vaultStatusPass: "Zu knapp",
    vaultExportCsv: "CSV Export",
    vaultCopyBackup: "Backup kopieren",
    vaultImportBackup: "Importieren",
    vaultOpenCalc: "Öffnen",

    calcApplyDefaults: "Shop-Standards anwenden",
    calcDefaultsActive: "Shop-Standards aktiv",
    calcPinPlatform: "Anheften",
    calcPinned: "Angeheftet",
    calcFloorAbove: "über deiner Mindestmarge",
    calcFloorBelow: "unter deiner Mindestmarge",
    convToggleBtn: "¥ RMB / cm·g → Zoll·lb & FBA-Umrechner",
    convRmbLabel: "Einkaufspreis (¥ RMB)",
    convApplyCost: "Kosten übernehmen",
    convDimLabel: "Maße L × B × H (cm)",
    convWeightG: "Gewicht (g)",
    convMatchedTier: "2027 FBA-Stufe:",
    convApplyTier: "FBA-Stufe setzen",

    wishTitle: "2027 Gebühren-Puls & Plattform-Wunschbox",
    wishSub: "Alle 26 Rechner sind auf Stand Januar 2027 geprüft. Stimme für den nächsten Marktplatz ab.",
    wishPulseNote: "Letztes Update: 15. Jan. 2027 Amazon FBA, Walmart WFS, GOAT, Stripe & PayPal.",
    wishVoteLabel: "Für nächste Plattform abstimmen:",
    wishCustomPlaceholder: "Plattform wünschen oder Gebührenänderung melden...",
    wishSubmitBtn: "Feedback kopieren & senden",
    wishCopiedToast: "Kopiert!",

    vaultCountLabel: "SKUs",
    vaultAvgMarginLabel: "Ø Marge",
    vaultFilterAll: "Alle",
    wsLocalFooter: "100% Lokaler Browser-Arbeitsbereich",
  },

  fr: {
    navAudit: "Audit CSV",
    navAuditDesc: "Analysez vos exports CSV de commandes pour repérer les SKUs déficitaires et frais cachés",

    arenaBadge: "ARÈNE INTERACTIVE · ZÉRO SAISIE REQUISE",
    arenaTitle: "Arène de Marge & Retours en Direct (26 Canaux)",
    arenaSubtitle:
      "Glissez le prix ou le taux de retour pour comparer instantanément le bénéfice net 2027 après commissions, retours et change.",
    arenaPresetApparel: "Mode ($42)",
    arenaPresetSneakers: "Sneakers ($220)",
    arenaPresetPod: "Création / POD ($35)",
    arenaPresetElectronics: "High-Tech ($129)",
    arenaPresetCliff: "Seuil $15",
    arenaUsMarket: "Marché US ($) · 10",
    arenaUkMarket: "Marché UK (£) · 5",
    arenaSalePrice: "Prix de Vente",
    arenaUnitCost: "Coût Produit",
    arenaShipCost: "Frais d'Envoi",
    arenaReturnRate: "Taux de Retour",
    arenaCrossBorderToggle: "Mode Transfrontalier (Achat ¥ CNY + Fret + TVA/FX)",
    arenaCrossBorderHint:
      "Modélise coût usine ¥ CNY, fret aérien (350g), extraction TVA UK 20% et frais de retrait devise 0,7%.",
    arenaBestBadge: "#1 Meilleur Net",
    arenaSpreadPrefix: "Écart :",
    arenaSpreadMid: "dépasse le dernier de",
    arenaSpreadMonthly: "par commande (sur 100/mois :",
    arenaCliffPoshmark:
      "Seuil Poshmark $15 actif : Vendre à $14.99 ($2.95 fixe) rapporte PLUS qu'à $15.00 (20%) !",
    arenaCliffEbaySneaker:
      "Palier Sneakers eBay $150+ actif : La commission tombe à 8% dès $150 !",
    arenaEffectiveFee: "frais eff.",
    arenaReturnAdjustedNote: "retours inclus",
    arenaOpenCalcHint: "Cliquez sur une barre pour ouvrir le calculateur complet avec ces valeurs →",

    stressBadge: "STRESS-TEST CONDITIONS RÉELLES",
    stressTitle: "Simulateur de Retours & E-Commerce Transfrontalier (¥ / TVA / Douane / FX)",
    stressSubtitle:
      "Mesurez votre vrai bénéfice après pénalités de remboursement, transport international, TVA 20% et frais de change.",
    stressTabReturns: "Impact des Retours",
    stressTabCrossBorder: "Transfrontalier (¥ CNY · TVA · FX)",
    retRateLabel: "Taux de Retour Estimé (%)",
    retShipLabel: "Retour Payé par le Vendeur",
    retWriteOffLabel: "Dépréciation Produit Retourné (%)",
    retPlatformRuleLabel: "Règle de Retour 2027 :",
    retLossPerReturn: "Perte Sèche par Commande Retournée",
    retBlendedProfit: "Bénéfice Net Moyen Réel / Commande",
    retProfitEroded: "Marge Érodée par les Retours",
    retMaxCeiling: "Taux de Retour Maximum (Seuil Zéro)",
    retZeroNotice: "Augmentez le taux de retour au-dessus de 0% pour révéler l'érosion cachée.",

    cbSourcingCny: "Coût Usine / Grossiste (¥ CNY)",
    cbWeightG: "Poids du Colis (g)",
    cbFreightPerKg: "Fret International (¥ / kg)",
    cbExchangeRate: "Taux de Change (¥ par $/£)",
    cbTariffPct: "Droits de Douane (%)",
    cbVatPct: "TVA Incluse dans le Prix (%)",
    cbFxSpreadPct: "Frais de Change au Retrait (%)",
    cbNetRmb: "Bénéfice Net Réel (¥ RMB)",
    cbNetLocal: "Bénéfice en Devise Boutique",
    cbLandedCost: "Coût Complet Rendu (Landed Cost)",
    cbVatExtracted: "TVA Extraite du Prix TTC",
    cbFxFee: "Frais de Retrait Devise",
    cbLandedRoi: "ROI Réel Complet",

    auditBadge: "AUDIT CSV 100% LOCAL DANS LE NAVIGATEUR",
    auditTitle: "Auditeur de Rentabilité sur Relevés CSV",
    auditSubtitle:
      "Glissez votre export CSV Etsy, eBay, TikTok Shop, Amazon ou Shopify pour identifier les commandes à perte, le poids des pubs et les remboursements.",
    auditUploadBtn: "Importer un CSV",
    auditDemoBtn: "Charger la Démo (12 Commandes)",
    auditExportBtn: "Exporter le CSV Audité",
    auditDefaultCogsLabel: "Coût Produit par Défaut (% si absent du CSV)",
    auditDropHint: "Glissez-déposez un fichier CSV de commandes ici ou chargez la démo.",
    auditPrivacyNote: "Calcul 100% local : vos données financières ne quittent jamais votre appareil.",
    auditKpiGross: "Ventes Brutes",
    auditKpiBleed: "Frais + Pubs + Retours",
    auditKpiLosingOrders: "Commandes à Perte",
    auditKpiTrueNet: "Bénéfice Net Réel",
    auditOfOrders: "des commandes sont déficitaires",
    auditSkuSectionTitle: "Diagnostic par SKU (Pertes en Tête)",
    auditSkuSectionSub: "Fait remonter automatiquement les produits qui perdent de l'argent après pubs, port et retours.",
    auditOrderSectionTitle: "Détail Forensique Commande par Commande",
    auditColSku: "SKU / Produit",
    auditColOrders: "Cmds",
    auditColRefunds: "Retours",
    auditColGross: "Brut",
    auditColFeesAds: "Frais + Pub",
    auditColShipRefund: "Port + Retour",
    auditColCogs: "Coût",
    auditColNet: "Net Réel",
    auditColStatus: "Santé",
    auditStatusBleeding: "À Perte",
    auditStatusThin: "Faible (<15%)",
    auditStatusHealthy: "Sain",
    auditColOrderId: "N° Commande",
    auditColPlatformFee: "Commission",
    auditColAdFee: "Pub / Affilié",
    auditColShipping: "Livraison",
    auditColRefund: "Remboursé",

    cmdPrompt1: "Essayez \"$45 TikTok vs Etsy\"",
    cmdPrompt2: "Essayez \"Amazon FBA 2027\"",
    cmdPrompt3: "Essayez \"Audit CSV pertes\"",
    cmdPrompt4: "Essayez \"Seuil Poshmark $15\"",
    cmdAskAiPrefix: "Calculer via Copilote IA :",
    cmdQuickToolsLabel: "Calculateurs & Outils Studio",
    navStartBtn: "Ouvrir l'Arène",

    heroTwoTone1: "Tarifez plus juste.",
    heroTwoTone2: "Repérez les frais cachés.",
    heroTwoTone3Muted: "Gardez votre vrai profit.",
    heroFreeBold: "Gratuit & 100% local dans le navigateur.",
    heroFreeSub: "Sans compte · Barèmes US & UK 2027.",
    heroJoinBtn: "Essayer le Studio",
    heroUsedAcross: "26 marketplaces et passerelles US ($) & UK (£)",

    showcaseTabArena: "Arène 26 Canaux",
    showcaseTabAi: "Copilote IA",
    showcaseTabAudit: "Audit CSV",
    showcaseTabStress: "Retours & Devises",
    showcaseTabHistory: "Courbes 2018–2027",

    kpiMarketplacesLabel: "Marketplaces US ($) & UK (£)",
    kpiYearsValue: "9+",
    kpiYearsLabel: "Années d'Historique des Frais",
    kpiBulkLabel: "SKUs Calculés en Lot Localement",
    kpiPrivacyLabel: "100% Local · Zéro Envoi",

    canvasBadge: "Studio Interactif de Marge",
    canvasTitle1: "Chaque piège à marge caché.",
    canvasTitle2Muted: "Dévoilé avant la mise en vente.",
    canvasDragMe: "Glissez-moi",
    canvasResetPos: "Recentrer",
    acc1Title: "Explorez les seuils 2027 sur un canevas interactif",
    acc1Desc: "Déplacez le canevas pour visualiser le seuil Poshmark $15, le palier sneakers eBay $150 et les barèmes Amazon FBA 2027.",
    acc2Title: "Détectez les SKUs déficitaires via vos CSV",
    acc2Desc: "Importez vos relevés de commandes en local pour isoler les produits qui perdent de l'argent après pubs et retours.",
    acc3Title: "Calculez le prix inverse selon votre marge cible",
    acc3Desc: "Glissez votre marge souhaitée et obtenez instantanément le prix de vente requis sur Etsy, TikTok Shop, eBay et Amazon.",
    acc4Title: "Suivez les hausses et baisses 2018–2027",
    acc4Desc: "Comparez l'évolution pluriannuelle des commissions sur les 15 plateformes.",

    cardPoshTitle: "Seuil Poshmark $15",
    cardPoshBadge: "Astuce +$0.04",
    cardPoshList: "Prix",
    cardPoshNet: "Net",
    cardAmzBadge: "15 Janv.",
    cardAmzSub: "$32 Standard ($3.70 FBA)",
    cardEbayTitle: "eBay Sneakers $150+",
    cardEbayDesc: "Frais fixe $0.40 offert et commission réduite à 8% dès $150.",
    cardZeroTitle: "0% Commission",
    cardZeroDesc: "Depop US facture uniquement le paiement (3.3%+$0.45) ; Vinted UK £0.",

    wallBadge: "15 Calculateurs de Frais",
    wallTitle1: "Les 15 plateformes.",
    wallTitle2Muted: "Décodées au centime près.",
    wallAccUsTitle: "10 Calculateurs Marché US ($)",
    wallAccUsDesc: "Inclut base taxe US, frais de paiement, paliers Amazon FBA et pénalités de remboursement.",
    wallAccUkTitle: "5 Calculateurs Marché UK (£)",
    wallAccUkDesc: "Inclut extraction TVA UK 20%, frais réglementaires et modèles 0% Vinted / Depop UK.",
    wallAccZeroTitle: "0% Commission vs Plateformes à Fort Trafic",
    wallAccZeroDesc: "Comparez Depop et Vinted UK face à TikTok Shop, Amazon FBA et Etsy.",

    snapTitle1: "Scénarios vendeurs réels,",
    snapTitle2Muted: "testés sur chaque tranche de prix.",

    groupAll: "26 Canaux",
    groupPinned: "Mes Favoris",
    groupFlagship: "E-Commerce Majeur (7)",
    groupResale: "Seconde Main & Niche (9)",
    groupUk: "Marché UK £ (6)",
    groupPayments: "Paiements & Créateurs (4)",

    wsDefaultsBtn: "Ma Boutique",
    wsVaultBtn: "Carnet SKU",
    wsPulseBtn: "Veille 2027 · Suggérer un Canal",

    defaultsTitle: "Mes Paramètres Boutique",
    defaultsSub: "100% enregistré localement dans votre navigateur — fixez vos plateformes favorites, coûts d'emballage et marge cible.",
    defaultsShopName: "Nom de l'Espace",
    defaultsShopPlaceholder: "ex. Mon Atelier Pricing",
    defaultsPinnedLabel: "Plateformes Épinglées",
    defaultsPackCost: "Coût Emballage ($)",
    defaultsShipCost: "Frais d'Envoi ($)",
    defaultsReturnPct: "Taux de Retour (%)",
    defaultsMarginFloor: "Marge Nette Minimale (%)",
    defaultsFxUsd: "Taux USD → CNY (¥)",
    defaultsFxGbp: "Taux GBP → CNY (¥)",
    defaultsAutoApply: "Pré-remplir automatiquement mes coûts dans les calculateurs",
    defaultsSaveBtn: "Enregistrer Mes Paramètres",
    defaultsSavedToast: "Enregistré en local !",

    vaultTitle: "Mon Carnet de Rentabilité SKU",
    vaultSub: "Épinglez vos produits candidats, annotez vos choix et exportez vos calculs localement.",
    vaultEmpty: "Aucun SKU enregistré. Cliquez sur 'Ajouter au Carnet SKU' dans un calculateur.",
    vaultSaveSkuBtn: "Ajouter au Carnet SKU",
    vaultSavedToast: "Ajouté au Carnet !",
    vaultSkuPlaceholder: "Nom du produit / SKU",
    vaultStatusReady: "Prêt à lancer",
    vaultStatusOpt: "À négocier",
    vaultStatusPass: "Trop faible",
    vaultExportCsv: "Exporter CSV",
    vaultCopyBackup: "Copier Sauvegarde",
    vaultImportBackup: "Importer",
    vaultOpenCalc: "Ouvrir",

    calcApplyDefaults: "Appliquer Mes Paramètres",
    calcDefaultsActive: "Paramètres Actifs",
    calcPinPlatform: "Épingler",
    calcPinned: "Épinglé",
    calcFloorAbove: "au-dessus de votre seuil",
    calcFloorBelow: "sous votre seuil minimal",
    convToggleBtn: "Convertisseur ¥ RMB / cm·g → in·lb & Palier FBA",
    convRmbLabel: "Prix Usine (¥ RMB)",
    convApplyCost: "Remplir Coût",
    convDimLabel: "Colis L × l × H (cm)",
    convWeightG: "Poids (g)",
    convMatchedTier: "Palier FBA 2027 :",
    convApplyTier: "Appliquer Palier",

    wishTitle: "Veille Tarifaire 2027 & Boîte à Idées",
    wishSub: "Les 26 calculateurs sont vérifiés pour janvier 2027. Votez pour la prochaine plateforme à ajouter.",
    wishPulseNote: "Dernière mise à jour : 15 janv. 2027 Amazon FBA, Walmart WFS, GOAT, Stripe & PayPal.",
    wishVoteLabel: "Votez pour la prochaine plateforme :",
    wishCustomPlaceholder: "Suggérez une marketplace ou signalez un changement de tarif...",
    wishSubmitBtn: "Copier & Envoyer",
    wishCopiedToast: "Copié !",

    vaultCountLabel: "SKUs",
    vaultAvgMarginLabel: "Marge Moy.",
    vaultFilterAll: "Tous",
    wsLocalFooter: "Espace 100% Local dans le Navigateur",
  },
};
