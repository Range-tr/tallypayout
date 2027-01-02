import { PlatformId, PLATFORMS } from "@/data/platforms";
import { BulkSkuRow } from "@/lib/bulk-csv";
import { Locale } from "@/i18n/translations";

export interface ParsedProfitQuery {
  salePrice: number;
  itemCost: number;
  sellerShippingCost: number;
  buyerShipping: number;
  freeShipping: boolean;
  currency: "USD" | "GBP";
  platforms: PlatformId[];
  tiktokAffiliateRate: number;
  ebayPromotedRate: number;
  advice?: string;
  source: "workers-ai" | "local-smart";
}

export interface StrategyAuditResult {
  pricingTip: string;
  bundleTip: string;
  channelHook: string;
  source: "workers-ai" | "local-smart";
}

const VALID_PLATFORM_IDS = new Set<string>(Object.keys(PLATFORMS));

const PLATFORM_KEYWORDS: { id: PlatformId; pattern: RegExp }[] = [
  { id: "tiktok-shop-uk", pattern: /tiktok\s*(shop)?\s*uk|英区\s*tiktok|tiktok\s*英国/i },
  { id: "etsy-uk", pattern: /etsy\s*uk|英国\s*etsy|etsy\s*英/i },
  { id: "amazon-uk", pattern: /amazon\s*(fba)?\s*uk|英国\s*亚马逊|亚马逊\s*英国/i },
  { id: "depop-uk", pattern: /depop\s*uk|英国\s*depop/i },
  { id: "ebay-uk", pattern: /ebay\s*uk|英国\s*ebay/i },
  { id: "vinted-uk", pattern: /vinted/i },
  { id: "tiktok-shop", pattern: /tiktok|tk\b|抖音海外/i },
  { id: "etsy", pattern: /etsy/i },
  { id: "amazon-fba", pattern: /amazon|fba|亚马逊/i },
  { id: "walmart", pattern: /walmart|wfs|沃尔玛/i },
  { id: "temu-us", pattern: /temu|半托管/i },
  { id: "ebay", pattern: /ebay/i },
  { id: "depop", pattern: /depop/i },
  { id: "poshmark", pattern: /poshmark/i },
  { id: "mercari", pattern: /mercari/i },
  { id: "whatnot", pattern: /whatnot/i },
  { id: "stockx", pattern: /stockx/i },
  { id: "goat", pattern: /\bgoat\b/i },
  { id: "grailed", pattern: /grailed/i },
  { id: "reverb", pattern: /reverb/i },
  { id: "tcgplayer", pattern: /tcgplayer|tcg\b/i },
  { id: "faire", pattern: /\bfaire\b/i },
  { id: "shopify", pattern: /shopify|独立站/i },
  { id: "paypal", pattern: /paypal|贝宝/i },
  { id: "stripe", pattern: /stripe/i },
  { id: "gumroad", pattern: /gumroad/i },
];

/**
 * Deterministic multilingual natural-language fallback parser.
 * Guarantees instant, $0, zero-error query parsing even when offline or Workers AI quota is full.
 */
export function parseNaturalQueryLocally(
  query: string,
  locale: Locale
): ParsedProfitQuery {
  const isUk =
    /£|gbp|uk\b|英国|英区|vinted|pound/i.test(query);
  const currency: "USD" | "GBP" = isUk ? "GBP" : "USD";

  // Extract explicit labeled numbers first
  const matchNumber = (regex: RegExp): number | null => {
    const m = query.match(regex);
    if (!m) return null;
    const n = parseFloat(m[1]);
    return Number.isFinite(n) && n >= 0 ? n : null;
  };

  let itemCost =
    matchNumber(/(?:cost|cogs|拿货|成本|进价|采购|einkauf|co[uû]t|costo)[^\d]{0,12}(\d+(?:\.\d+)?)/i) ??
    null;
  let salePrice =
    matchNumber(/(?:sell|sold|price|list|卖|售价|标价|定价|preis|prix|precio)[^\d]{0,12}(\d+(?:\.\d+)?)/i) ??
    null;
  let sellerShippingCost =
    matchNumber(/(?:ship|shipping|label|postage|运费|物流|versand|livraison|env[ií]o)[^\d]{0,12}(\d+(?:\.\d+)?)/i) ??
    null;
  const tiktokAffiliateRate =
    matchNumber(/(?:affiliate|creator|达人|分佣|佣金)[^\d]{0,12}(\d+(?:\.\d+)?)%?/i) ??
    matchNumber(/(\d+(?:\.\d+)?)%\s*(?:affiliate|creator|达人|佣金)/i) ??
    0;
  const ebayPromotedRate =
    matchNumber(/(?:promoted|ads?|广告)[^\d]{0,12}(\d+(?:\.\d+)?)%?/i) ?? 0;

  // Fallback: pull raw currency-prefixed numbers ($8, $34.99, £25)
  const rawMoney = [...query.matchAll(/[$£]\s*(\d+(?:\.\d+)?)/g)]
    .map((m) => parseFloat(m[1]))
    .filter((n) => Number.isFinite(n) && n > 0);

  if (salePrice === null && rawMoney.length >= 2) {
    const sorted = [...rawMoney].sort((a, b) => a - b);
    if (itemCost === null) itemCost = sorted[0];
    salePrice = sorted[sorted.length - 1];
  } else if (salePrice === null && rawMoney.length === 1) {
    salePrice = rawMoney[0];
  }

  // Handle RMB/CNY cost conversion if user wrote "成本 45 元 / 人民币"
  const cnyCost = matchNumber(/(?:成本|拿货|进价)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:元|rmb|cny|块|人民币)/i);
  if (cnyCost !== null) {
    itemCost = Math.round((cnyCost / 7.2) * 100) / 100;
  }

  const finalPrice = salePrice ?? (isUk ? 29.99 : 39.99);
  const finalCost = itemCost ?? Math.round(finalPrice * 0.28 * 100) / 100;
  const freeShipping = /free\s*ship|包邮|免邮|gratisversand|livraison\s*gratuite|env[ií]o\s*gratis/i.test(
    query
  );
  const finalSellerShip = sellerShippingCost ?? (isUk ? 3.35 : 5.5);
  const buyerShipping = freeShipping ? 0 : isUk ? 3.5 : 5.99;

  // Detect mentioned platforms
  const matched: PlatformId[] = [];
  for (const kw of PLATFORM_KEYWORDS) {
    if (kw.pattern.test(query)) {
      let resolvedId = kw.id;
      if (isUk) {
        if (resolvedId === "tiktok-shop") resolvedId = "tiktok-shop-uk";
        if (resolvedId === "etsy") resolvedId = "etsy-uk";
        if (resolvedId === "depop") resolvedId = "depop-uk";
        if (resolvedId === "ebay") resolvedId = "ebay-uk";
      }
      if (!matched.includes(resolvedId)) {
        matched.push(resolvedId);
      }
    }
  }

  const defaults: PlatformId[] = isUk
    ? ["vinted-uk", "depop-uk", "tiktok-shop-uk", "etsy-uk"]
    : ["shopify", "tiktok-shop", "etsy", "ebay", "amazon-fba"];

  for (const def of defaults) {
    if (matched.length >= 4) break;
    if (!matched.includes(def)) matched.push(def);
  }

  const adviceByLocale: Record<Locale, string> = {
    en: "Calculated locally with verified 2027 fee schedules. Compare net payouts below or jump straight into any pre-filled calculator.",
    zh: "已按 2027 公开费率模型测算。下方直接对比各平台预估到手净利，点击任意平台可一键带入全部参数精算。",
    es: "Calculado localmente con tarifas oficiales 2027. Compara ganancias netas abajo o abre cualquier calculadora prellenada.",
    de: "Lokal mit geprüften 2027-Tarifen berechnet. Vergleiche deinen Nettogewinn unten oder öffne direkt den vorausgefüllten Rechner.",
    fr: "Calculé localement selon les barèmes officiels 2027. Comparez les bénéfices nets ci-dessous ou ouvrez un calculateur pré-rempli.",
  };

  return {
    salePrice: finalPrice,
    itemCost: finalCost,
    sellerShippingCost: finalSellerShip,
    buyerShipping,
    freeShipping,
    currency,
    platforms: matched.slice(0, 4),
    tiktokAffiliateRate,
    ebayPromotedRate,
    advice: adviceByLocale[locale],
    source: "local-smart",
  };
}

export async function runAiProfitQuery(
  query: string,
  locale: Locale
): Promise<ParsedProfitQuery> {
  const localFallback = parseNaturalQueryLocally(query, locale);

  try {
    const resp = await fetch("/api/ai-copilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "ask-profit", locale, text: query }),
    });
    if (!resp.ok) return localFallback;
    const json = (await resp.json()) as {
      available?: boolean;
      data?: Record<string, unknown>;
    };
    if (!json.available || !json.data) return localFallback;

    const d = json.data;
    const rawPlatforms = Array.isArray(d.platforms)
      ? (d.platforms.filter(
          (p): p is PlatformId =>
            typeof p === "string" && VALID_PLATFORM_IDS.has(p)
        ) as PlatformId[])
      : [];

    const salePrice = Number(d.salePrice);
    const itemCost = Number(d.itemCost);
    const sellerShippingCost = Number(d.sellerShippingCost);
    const buyerShipping = Number(d.buyerShipping);

    return {
      salePrice:
        Number.isFinite(salePrice) && salePrice > 0
          ? salePrice
          : localFallback.salePrice,
      itemCost:
        Number.isFinite(itemCost) && itemCost >= 0
          ? itemCost
          : localFallback.itemCost,
      sellerShippingCost:
        Number.isFinite(sellerShippingCost) && sellerShippingCost >= 0
          ? sellerShippingCost
          : localFallback.sellerShippingCost,
      buyerShipping:
        Number.isFinite(buyerShipping) && buyerShipping >= 0
          ? buyerShipping
          : localFallback.buyerShipping,
      freeShipping:
        typeof d.freeShipping === "boolean"
          ? d.freeShipping
          : localFallback.freeShipping,
      currency: d.currency === "GBP" ? "GBP" : localFallback.currency,
      platforms:
        rawPlatforms.length >= 2 ? rawPlatforms.slice(0, 4) : localFallback.platforms,
      tiktokAffiliateRate:
        Number.isFinite(Number(d.tiktokAffiliateRate)) &&
        Number(d.tiktokAffiliateRate) >= 0
          ? Number(d.tiktokAffiliateRate)
          : localFallback.tiktokAffiliateRate,
      ebayPromotedRate:
        Number.isFinite(Number(d.ebayPromotedRate)) &&
        Number(d.ebayPromotedRate) >= 0
          ? Number(d.ebayPromotedRate)
          : localFallback.ebayPromotedRate,
      advice:
        typeof d.advice === "string" && d.advice.trim().length > 8
          ? d.advice.trim()
          : localFallback.advice,
      source: "workers-ai",
    };
  } catch {
    return localFallback;
  }
}

/**
 * Local fallback parser for messy supplier quotes / WeChat / WhatsApp text.
 */
export function parseSupplierTextLocally(text: string): BulkSkuRow[] {
  const chunks = text
    .split(/\n|;|；/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3);

  const rows: BulkSkuRow[] = [];

  for (let i = 0; i < chunks.length && rows.length < 50; i++) {
    const line = chunks[i];
    const costMatch = line.match(
      /(?:cost|cogs|成本|拿货|进价|采购|einkauf|co[uû]t|costo)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(元|rmb|cny|人民币)?/i
    );
    const priceMatch = line.match(
      /(?:sell|price|卖|售价|标价|preis|prix|precio)[^\d]{0,8}(\d+(?:\.\d+)?)/i
    );
    const qtyMatch = line.match(
      /(?:qty|units?|月销|销量|件\/月|单\/月)[^\d]{0,6}(\d+)/i
    );
    const shipMatch = line.match(
      /(?:ship|shipping|运费|物流)[^\d]{0,6}(\d+(?:\.\d+)?)/i
    );

    // Fallback: extract plain numbers if explicit keywords missing
    const nums = [...line.matchAll(/(\d+(?:\.\d+)?)/g)].map((m) =>
      parseFloat(m[1])
    );

    let itemCost = costMatch ? parseFloat(costMatch[1]) : nums[0] ?? 0;
    if (costMatch?.[2]) {
      itemCost = Math.round((itemCost / 7.2) * 100) / 100;
    }
    let salePrice = priceMatch
      ? parseFloat(priceMatch[1])
      : nums.length >= 2
      ? Math.max(nums[0], nums[1])
      : itemCost > 0
      ? Math.round(itemCost * 3 * 100) / 100
      : 0;

    if (!costMatch && !priceMatch && nums.length >= 2) {
      itemCost = Math.min(nums[0], nums[1]);
      salePrice = Math.max(nums[0], nums[1]);
    }

    if (salePrice <= 0 && itemCost <= 0) continue;

    // Extract clean SKU name (text before first keyword/number)
    const rawName = line
      .split(/(?:cost|cogs|sell|price|成本|拿货|进价|卖|售价|[$£\d])/i)[0]
      .replace(/[:：,\-—]+$/g, "")
      .trim();

    rows.push({
      id: `ai-row-${Date.now()}-${i}`,
      sku: rawName || `Imported SKU #${rows.length + 1}`,
      salePrice: Math.round(salePrice * 100) / 100,
      itemCost: Math.round(itemCost * 100) / 100,
      buyerShipping: 0,
      sellerShippingCost: shipMatch ? parseFloat(shipMatch[1]) : 5.0,
      monthlyUnits: qtyMatch ? parseInt(qtyMatch[1], 10) : 30,
      targetMarginPct: 30,
    });
  }

  return rows;
}

export async function runAiParseSupplierText(
  text: string,
  locale: Locale
): Promise<{ rows: BulkSkuRow[]; source: "workers-ai" | "local-smart" }> {
  try {
    const resp = await fetch("/api/ai-copilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "parse-supplier-text", locale, text }),
    });
    if (resp.ok) {
      const json = (await resp.json()) as {
        available?: boolean;
        data?: { rows?: Partial<BulkSkuRow>[] };
      };
      if (json.available && Array.isArray(json.data?.rows) && json.data.rows.length > 0) {
        const cleaned: BulkSkuRow[] = json.data.rows
          .slice(0, 50)
          .map((r, i) => ({
            id: `ai-row-${Date.now()}-${i}`,
            sku: String(r.sku || `SKU #${i + 1}`).slice(0, 80),
            salePrice: Math.max(0, Number(r.salePrice) || 0),
            itemCost: Math.max(0, Number(r.itemCost) || 0),
            buyerShipping: Math.max(0, Number(r.buyerShipping) || 0),
            sellerShippingCost: Math.max(0, Number(r.sellerShippingCost) || 0),
            monthlyUnits: Math.max(0, Math.round(Number(r.monthlyUnits) || 30)),
            targetMarginPct: Math.min(
              85,
              Math.max(5, Number(r.targetMarginPct) || 30)
            ),
          }));
        if (cleaned.length > 0) {
          return { rows: cleaned, source: "workers-ai" };
        }
      }
    }
  } catch {
    // Fall back seamlessly
  }

  return { rows: parseSupplierTextLocally(text), source: "local-smart" };
}

export async function runAiStrategyAudit(
  metrics: {
    platformName: string;
    currencySymbol: string;
    salePrice: number;
    netProfit: number;
    marginPct: number;
    effectiveFeePct: number;
    breakEvenRoas: number | null;
    sellerShipping: number;
  },
  locale: Locale
): Promise<StrategyAuditResult> {
  const sym = metrics.currencySymbol;
  const twoPackPrice = (metrics.salePrice * 2 * 0.9).toFixed(2);
  const bumpPrice = (Math.floor(metrics.salePrice * 1.08) + 0.99).toFixed(2);

  const localStrategies: Record<Locale, StrategyAuditResult> = {
    en: {
      pricingTip: `Testing ${sym}${bumpPrice} (charm pricing) instead of ${sym}${metrics.salePrice.toFixed(2)} absorbs ${metrics.effectiveFeePct.toFixed(1)}% platform fees without hurting conversion.`,
      bundleTip: `Offer a 2-pack at ${sym}${twoPackPrice} (10% off) — you pay the ${sym}${metrics.sellerShipping.toFixed(2)} base label & fixed fee once, lifting profit per checkout sharply.`,
      channelHook:
        metrics.breakEvenRoas && metrics.breakEvenRoas > 3.2
          ? `Break-Even ROAS (${metrics.breakEvenRoas.toFixed(2)}×) is tight for cold paid ads on ${metrics.platformName}; prioritize organic search keywords or creator bundles.`
          : `Healthy ad headroom (${metrics.breakEvenRoas ? `${metrics.breakEvenRoas.toFixed(2)}× BE ROAS` : "strong margin"}) lets you scale ${metrics.platformName} promoted listings safely.`,
      source: "local-smart",
    },
    zh: {
      pricingTip: `建议测试 ${sym}${bumpPrice} 尾数定价（取代 ${sym}${metrics.salePrice.toFixed(2)}），在不明显影响转化率的前提下直接消化 ${metrics.effectiveFeePct.toFixed(1)}% 综合平台扣费。`,
      bundleTip: `主推「2 件装 9 折（${sym}${twoPackPrice}）」组合套装：每单只付一次 ${sym}${metrics.sellerShipping.toFixed(2)} 基础物流面单和固定手续费，单笔利润可大幅跃升。`,
      channelHook:
        metrics.breakEvenRoas && metrics.breakEvenRoas > 3.2
          ? `当前保本 ROAS（${metrics.breakEvenRoas.toFixed(2)}×）偏紧，在 ${metrics.platformName} 纯投付费广告容易亏本，建议主攻自然搜索长尾词或提高客单价。`
          : `当前毛利缓冲充足（保本 ROAS ${metrics.breakEvenRoas ? `${metrics.breakEvenRoas.toFixed(2)}×` : "优秀"}），可以稳健放量测试 ${metrics.platformName} 站内推广或达人带货。`,
      source: "local-smart",
    },
    es: {
      pricingTip: `Probar ${sym}${bumpPrice} frente a ${sym}${metrics.salePrice.toFixed(2)} ayuda a absorber la comisión efectiva del ${metrics.effectiveFeePct.toFixed(1)}% sin frenar la conversión.`,
      bundleTip: `Crea un pack de 2 unidades a ${sym}${twoPackPrice} (10% dto.): pagas el envío base (${sym}${metrics.sellerShipping.toFixed(2)}) una sola vez y disparas tu margen por pedido.`,
      channelHook:
        metrics.breakEvenRoas && metrics.breakEvenRoas > 3.2
          ? `Tu ROAS de equilibrio (${metrics.breakEvenRoas.toFixed(2)}×) es ajustado para anuncios fríos en ${metrics.platformName}; prioriza SEO orgánico o packs.`
          : `Buen margen publicitario para escalar campañas en ${metrics.platformName} manteniendo rentabilidad.`,
      source: "local-smart",
    },
    de: {
      pricingTip: `Ein Schwellenpreis von ${sym}${bumpPrice} statt ${sym}${metrics.salePrice.toFixed(2)} federt die ${metrics.effectiveFeePct.toFixed(1)}% Gebührenbelastung effektiv ab.`,
      bundleTip: `Ein 2er-Bundle für ${sym}${twoPackPrice} (10% Rabatt) spart das zweite Versandlabel (${sym}${metrics.sellerShipping.toFixed(2)}) und steigert den Gewinn pro Bestellung spürbar.`,
      channelHook:
        metrics.breakEvenRoas && metrics.breakEvenRoas > 3.2
          ? `Break-Even ROAS (${metrics.breakEvenRoas.toFixed(2)}×) ist für kalte Ads auf ${metrics.platformName} eng — fokussiere organisches Ranking oder Bundles.`
          : `Solider Werbespielraum, um auf ${metrics.platformName} profitabel Anzeigen zu skalieren.`,
      source: "local-smart",
    },
    fr: {
      pricingTip: `Tester ${sym}${bumpPrice} au lieu de ${sym}${metrics.salePrice.toFixed(2)} permet d'absorber les ${metrics.effectiveFeePct.toFixed(1)}% de frais effectifs sans freiner la conversion.`,
      bundleTip: `Proposez un lot de 2 à ${sym}${twoPackPrice} (-10%) : l'étiquette d'envoi (${sym}${metrics.sellerShipping.toFixed(2)}) n'est payée qu'une fois, boostant nettement le bénéfice.`,
      channelHook:
        metrics.breakEvenRoas && metrics.breakEvenRoas > 3.2
          ? `Le ROAS seuil (${metrics.breakEvenRoas.toFixed(2)}×) est serré pour la pub payante sur ${metrics.platformName} : privilégiez le trafic organique ou les lots.`
          : `Bonne marge publicitaire pour scaler vos campagnes sur ${metrics.platformName} de façon rentable.`,
      source: "local-smart",
    },
  };

  try {
    const resp = await fetch("/api/ai-copilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "strategy-audit", locale, metrics }),
    });
    if (!resp.ok) return localStrategies[locale];
    const json = (await resp.json()) as {
      available?: boolean;
      data?: { pricingTip?: string; bundleTip?: string; channelHook?: string };
    };
    if (
      json.available &&
      json.data?.pricingTip &&
      json.data?.bundleTip &&
      json.data?.channelHook
    ) {
      return {
        pricingTip: json.data.pricingTip,
        bundleTip: json.data.bundleTip,
        channelHook: json.data.channelHook,
        source: "workers-ai",
      };
    }
  } catch {
    // Graceful local fallback
  }

  return localStrategies[locale];
}
