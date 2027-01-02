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
}

export const STUDIO_TRANSLATIONS: Record<Locale, StudioTranslationDict> = {
  en: {
    navAudit: "Statement Audit",
    navAuditDesc: "Drop exported order CSVs to spot money-losing SKUs & hidden fee bleed",

    arenaBadge: "INTERACTIVE SANDBOX · ZERO TYPING REQUIRED",
    arenaTitle: "Live 15-Platform Profit & Return Stress Arena",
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
  },

  zh: {
    navAudit: "账单照妖镜",
    navAuditDesc: "拖入平台导出的真实订单 CSV，一秒揪出偷偷亏钱的 SKU 与退货广告黑洞",

    arenaBadge: "首屏零打字实时沙盘 · 拖动滑块即刻重排",
    arenaTitle: "15 大平台实时净利 & 退货/跨境压力测试擂台",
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
  },

  es: {
    navAudit: "Auditor CSV",
    navAuditDesc: "Analiza archivos CSV de pedidos para detectar SKUs con pérdidas y fugas por devoluciones",

    arenaBadge: "ARENA INTERACTIVA · SIN ESCRIBIR",
    arenaTitle: "Arena en Vivo de Ganancia Real en 15 Plataformas",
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
  },

  de: {
    navAudit: "CSV-Abrechnung",
    navAuditDesc: "Bestell-CSV lokal prüfen und verlustbringende SKUs sowie Retourenkosten aufdecken",

    arenaBadge: "LIVE-SANDBOX · SOFORT INTERAKTIV",
    arenaTitle: "Live-Gewinn- & Retouren-Arena über 15 Marktplätze",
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
  },

  fr: {
    navAudit: "Audit CSV",
    navAuditDesc: "Analysez vos exports CSV de commandes pour repérer les SKUs déficitaires et frais cachés",

    arenaBadge: "ARÈNE INTERACTIVE · ZÉRO SAISIE REQUISE",
    arenaTitle: "Arène de Marge & Retours en Direct (15 Plateformes)",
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
  },
};
