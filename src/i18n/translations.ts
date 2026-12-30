export type Locale = "en" | "zh" | "es" | "de" | "fr";

export const LOCALES: { code: Locale; label: string; nativeName: string; hreflang: string }[] = [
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
  navHistory: string;
  navAbout: string;
  navCta: string;

  // Hero & Homepage
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroBtnPrimary: string;
  heroBtnSecondary: string;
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
  historyBannerTitle: string;
  historyBannerDesc: string;
  historyBannerCta: string;

  // Calculator UI
  tabForward: string;
  tabReverse: string;
  copySummary: string;
  copied: string;
  reset: string;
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
  monthlyPlannerTitle: string;
  salesUnit: string;
  localPrivacyBadge: string;
  shortDisclaimer: string;

  // Multi-Platform Compare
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

  // Fee History Timeline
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
    navHistory: "Fee History",
    navAbout: "About",
    navCta: "Compare Profit",

    heroBadge: "12 US & UK Marketplaces Audited for 2026 • 100% Free & Browser-Local",
    heroTitleStart: "Know your exact seller profit",
    heroTitleHighlight: "before you list.",
    heroSubtitle:
      "Accurate 2026 US ($) & UK (£) marketplace fee calculators, reverse-pricing target solvers, historical fee timelines, and cross-platform profit comparisons.",
    heroBtnPrimary: "Pick a Platform Calculator",
    heroBtnSecondary: "Compare All Platforms",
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
      "8 major US platforms with granular ad toggles, reverse pricing, historical fee changes, and 2026 rate tables.",
    ukSectionTitle: "UK Marketplace Fee Calculators (£)",
    ukSectionDesc:
      "Dedicated UK schedules including TikTok Shop UK 9%, Etsy UK 0.48% Regulatory Fee, Depop UK 2.9%+£0.30, and eBay UK 0% Private Seller.",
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
    historyBannerTitle: "2022–2026 Marketplace Fee Change Tracker",
    historyBannerDesc:
      "See how TikTok Shop, Etsy, eBay, Depop, Mercari, and Poshmark changed their seller fees over time — from 0% fee experiments to 2026 hikes.",
    historyBannerCta: "Explore Full Fee History",

    tabForward: "Fee & Profit Calculator",
    tabReverse: "Reverse Pricing",
    copySummary: "Copy Summary",
    copied: "Copied!",
    reset: "Reset",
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
    monthlyPlannerTitle: "Monthly Net Profit Volume Planner",
    salesUnit: "sales",
    localPrivacyBadge: "Calculated locally in your browser — zero data uploaded.",
    shortDisclaimer:
      "Independent third-party estimator not affiliated with any marketplace. Results are for reference only and do not constitute financial or tax advice.",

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

    hubSeoTitle: "TallyPayout — 2026 US & UK E-Commerce Seller Fee & Profit Calculators",
    hubSeoDescription:
      "Calculate exact 2026 US & UK marketplace fees, reverse-pricing targets, historical fee changes, and cross-platform profit for TikTok Shop, Etsy, Whatnot, Depop, eBay, Poshmark, Mercari, and Shopify.",
  },

  zh: {
    brandSubtitle: "2026 跨境电商费率矩阵",
    navUsCalc: "美国站计算器",
    navUkCalc: "英国站 (£)",
    navCompare: "多平台对比",
    navBulk: "批量选品表",
    navHistory: "历史费率",
    navAbout: "关于本站",
    navCta: "跨平台比价",

    heroBadge: "覆盖 12 个美/英主流平台 2026 最新费率 • 纯前端本地免费计算",
    heroTitleStart: "上架之前，先算清",
    heroTitleHighlight: "每一单真实净利润。",
    heroSubtitle:
      "专为跨境电商卖家、二手转卖（Reseller）、直播带货与 POD 按需印刷卖家打造：覆盖美区（$）与英区（£）2026 官方费率、目标利润反推定价、平台历史费率演变与跨平台同屏利润对比。",
    heroBtnPrimary: "选择平台计算器",
    heroBtnSecondary: "对比全部平台利润",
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
      "覆盖 8 大美国热门平台，支持广告/达人佣金开关、反推定价、月利润单量规划与 2026 最新费率表。",
    ukSectionTitle: "英国站平台费率计算器（GBP £）",
    ukSectionDesc:
      "专为英国卖家定制：含 TikTok Shop 英区 9%、Etsy 英区 0.48% 监管费、Depop 英区 2.9%+£0.30 与 eBay 英区个人 0% 免费卖货。",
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
    historyBannerTitle: "2022–2026 欧美电商平台历史费率变更档案",
    historyBannerDesc:
      "完整记录 TikTok Shop 从 2% 涨到 6%/9%、Etsy 英国监管费涨至 0.48%、Depop 取消 10% 佣金、Mercari 与 Poshmark 费率反转等关键历史节点。",
    historyBannerCta: "查看完整历史费率变更",

    tabForward: "费率与利润计算",
    tabReverse: "反推定价（目标利润）",
    copySummary: "复制核算明细",
    copied: "已复制！",
    reset: "重置默认",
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
    monthlyPlannerTitle: "月度净利润单量测算",
    salesUnit: "单/月",
    localPrivacyBadge: "所有数据 100% 在本地浏览器计算，绝不上传服务器。",
    shortDisclaimer:
      "本站为独立第三方估算工具，与所涉平台无官方关联。结果基于公开费率估算，仅供参考，不构成财务或税务建议。",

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
    navHistory: "Historial",
    navAbout: "Acerca de",
    navCta: "Comparar Ganancia",

    heroBadge: "12 plataformas de EE. UU. y Reino Unido auditadas 2026 • 100% Gratis y Local",
    heroTitleStart: "Conoce tu ganancia real",
    heroTitleHighlight: "antes de publicar.",
    heroSubtitle:
      "Calculadoras precisas de comisiones 2026 (USD $ y GBP £), precio inverso para ganancia objetivo, historial oficial de cambios de tarifas y comparador multiplataforma.",
    heroBtnPrimary: "Elegir Calculadora",
    heroBtnSecondary: "Comparar Todas las Plataformas",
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
    historyBannerTitle: "Historial de Cambios de Tarifas (2022–2026)",
    historyBannerDesc:
      "Consulta cómo TikTok Shop, Etsy, eBay, Depop, Mercari y Poshmark han subido, bajado o revertido sus comisiones.",
    historyBannerCta: "Ver Historial Completo",

    tabForward: "Comisiones y Ganancia",
    tabReverse: "Precio Inverso",
    copySummary: "Copiar Resumen",
    copied: "¡Copiado!",
    reset: "Restablecer",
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
    monthlyPlannerTitle: "Planificador de Ventas Mensuales",
    salesUnit: "ventas",
    localPrivacyBadge: "Calculado localmente en tu navegador — cero datos enviados.",
    shortDisclaimer:
      "Herramienta independiente de terceros sin afiliación oficial. Resultados solo de referencia; no constituyen asesoría financiera ni fiscal.",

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

    hubSeoTitle: "TallyPayout — Calculadoras de Comisiones y Ganancias 2026 (Español)",
    hubSeoDescription:
      "Calcula comisiones exactas de 2026 para TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari y Shopify. Precio inverso, historial de tarifas y comparador de ganancias.",
  },

  de: {
    brandSubtitle: "Verkäufer-Gebührenmatrix 2026",
    navUsCalc: "US-Rechner ($)",
    navUkCalc: "UK (£)",
    navCompare: "Vergleich",
    navBulk: "CSV-Batch",
    navHistory: "Historie",
    navAbout: "Über uns",
    navCta: "Gewinn vergleichen",

    heroBadge: "12 US- & UK-Marktplätze für 2026 geprüft • 100% Kostenlos & Lokal",
    heroTitleStart: "Kenne deinen echten Gewinn",
    heroTitleHighlight: "vor dem Einstellen.",
    heroSubtitle:
      "Präzise 2026 Gebührenrechner (USD $ & GBP £), Rückwärts-Preiskalkulation für Zielgewinne, historische Gebührenänderungen und Plattform-Gewinnvergleich.",
    heroBtnPrimary: "Plattform-Rechner wählen",
    heroBtnSecondary: "Alle Plattformen vergleichen",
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
    historyBannerTitle: "Marktplatz-Gebührenhistorie (2022–2026)",
    historyBannerDesc:
      "Verfolge nach, wie TikTok Shop, Etsy, eBay, Depop, Mercari und Poshmark ihre Verkäufergebühren angepasst haben.",
    historyBannerCta: "Komplette Gebühren-Historie ansehen",

    tabForward: "Gebühren & Gewinn",
    tabReverse: "Zielpreis-Rechner",
    copySummary: "Übersicht kopieren",
    copied: "Kopiert!",
    reset: "Zurücksetzen",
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
    monthlyPlannerTitle: "Monatsziel-Volumenplaner",
    salesUnit: "Verkäufe",
    localPrivacyBadge: "100% lokal im Browser berechnet — keine Datenübertragung.",
    shortDisclaimer:
      "Unabhängiger Drittanbieter-Rechner ohne offizielle Verbindung zu den Marktplätzen. Alle Angaben ohne Gewähr; keine Steuer- oder Finanzberatung.",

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

    hubSeoTitle: "TallyPayout — 2026 E-Commerce Gebühren- & Gewinnrechner (Deutsch)",
    hubSeoDescription:
      "Berechne 2026 Verkäufergebühren, Zielpreise, historische Gebührenänderungen und Nettogewinne für TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari und Shopify.",
  },

  fr: {
    brandSubtitle: "Matrice de Frais Vendeur 2026",
    navUsCalc: "US ($)",
    navUkCalc: "Royaume-Uni (£)",
    navCompare: "Comparer",
    navBulk: "Lot CSV",
    navHistory: "Historique",
    navAbout: "À propos",
    navCta: "Comparer Profits",

    heroBadge: "12 plateformes US & UK vérifiées pour 2026 • 100% Gratuit & Local",
    heroTitleStart: "Connaissez votre bénéfice réel",
    heroTitleHighlight: "avant de publier.",
    heroSubtitle:
      "Calculateurs précis de frais vendeur 2026 (USD $ & GBP £), calcul de prix inversé, historique officiel des tarifs et comparateur de marge multi-plateformes.",
    heroBtnPrimary: "Choisir un Calculateur",
    heroBtnSecondary: "Comparer les Plateformes",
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
    historyBannerTitle: "Historique des Changements de Tarifs (2022–2026)",
    historyBannerDesc:
      "Découvrez comment TikTok Shop, Etsy, eBay, Depop, Mercari et Poshmark ont modifié leurs commissions vendeurs.",
    historyBannerCta: "Voir l'Historique Complet",

    tabForward: "Frais & Bénéfice",
    tabReverse: "Prix Inversé",
    copySummary: "Copier le Résumé",
    copied: "Copié !",
    reset: "Réinitialiser",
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
    monthlyPlannerTitle: "Planificateur d'Objectif Mensuel",
    salesUnit: "ventes",
    localPrivacyBadge: "Calculé localement dans votre navigateur — zéro donnée transmise.",
    shortDisclaimer:
      "Outil indépendant non affilié aux plateformes citées. Résultats indicatifs uniquement ; ne constitue pas un conseil financier ou fiscal.",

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

    hubSeoTitle: "TallyPayout — Calculateurs de Frais & Bénéfices E-Commerce 2026 (Français)",
    hubSeoDescription:
      "Calculez vos frais vendeur 2026 exacts, prix inversés, historique des tarifs et marges nettes sur TikTok Shop, Etsy, eBay, Whatnot, Depop, Poshmark, Mercari et Shopify.",
  },
};

export function isValidLocale(val: string): val is Locale {
  return val === "en" || val === "zh" || val === "es" || val === "de" || val === "fr";
}
