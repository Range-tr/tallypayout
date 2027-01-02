/* TallyPayout MV3 Extension — Exact 2027 Fee Engine (15 US & UK Platforms) */

const PLATFORMS = [
  { id: "tiktok-shop", name: "TikTok Shop (US) — 6%", slug: "tiktok-shop-fee-calculator", sym: "$", tax: 7, extraLabel: { en: "Affiliate (%)", zh: "达人佣金 (%)" } },
  { id: "etsy", name: "Etsy (US) — $0.20 + 6.5% + 3%+$0.25", slug: "etsy-fee-calculator", sym: "$", tax: 7, extraLabel: { en: "Offsite Ads (%)", zh: "站外广告 (%)" } },
  { id: "amazon-fba", name: "Amazon FBA (US) — 15% + $4.77 FBA", slug: "amazon-fba-fee-calculator", sym: "$", tax: 7, extraLabel: { en: "Amazon PPC (%)", zh: "PPC 广告 (%)" } },
  { id: "ebay", name: "eBay (US) — 13.6% + $0.40", slug: "ebay-fee-calculator", sym: "$", tax: 7, extraLabel: { en: "Promoted (%)", zh: "推广广告 (%)" } },
  { id: "whatnot", name: "Whatnot (US) — 8% + 2.9%+$0.30", slug: "whatnot-fee-calculator", sym: "$", tax: 7 },
  { id: "depop", name: "Depop (US) — 0% + 3.3%+$0.45", slug: "depop-fee-calculator", sym: "$", tax: 7, extraLabel: { en: "Boosted (%)", zh: "推广位 (%)" } },
  { id: "poshmark", name: "Poshmark (US) — $2.95 / 20%", slug: "poshmark-fee-calculator", sym: "$", tax: 7 },
  { id: "mercari", name: "Mercari (US) — 10% flat", slug: "mercari-fee-calculator", sym: "$", tax: 7 },
  { id: "stockx", name: "StockX (US) — 9% + 3% ($5 min + $5 ship)", slug: "stockx-fee-calculator", sym: "$", tax: 7 },
  { id: "shopify", name: "Shopify (US) — 2.9% + $0.30", slug: "shopify-fee-calculator", sym: "$", tax: 7 },
  { id: "tiktok-shop-uk", name: "TikTok Shop (UK) — 9% (£)", slug: "tiktok-shop-uk-fee-calculator", sym: "£", tax: 0, extraLabel: { en: "Affiliate (%)", zh: "达人佣金 (%)" } },
  { id: "etsy-uk", name: "Etsy (UK) — £0.16 + 10.98%+£0.20", slug: "etsy-uk-fee-calculator", sym: "£", tax: 0, extraLabel: { en: "Offsite Ads (%)", zh: "站外广告 (%)" } },
  { id: "depop-uk", name: "Depop (UK) — 0% + 2.9%+£0.30", slug: "depop-uk-fee-calculator", sym: "£", tax: 0, extraLabel: { en: "Boosted (%)", zh: "推广位 (%)" } },
  { id: "ebay-uk", name: "eBay (UK) — 0% Private Seller (£)", slug: "ebay-uk-fee-calculator", sym: "£", tax: 0, extraLabel: { en: "Promoted (%)", zh: "推广广告 (%)" } },
  { id: "vinted-uk", name: "Vinted (UK) — £0 Seller Fee", slug: "vinted-uk-fee-calculator", sym: "£", tax: 0 },
];

const I18N = {
  en: {
    subtitle: "2027 · 15 US & UK Platforms",
    platform: "Marketplace",
    modeProfit: "Profit Check",
    modeReverse: "Target Margin %",
    salePrice: "Sale Price",
    targetMargin: "Target Margin (%)",
    itemCost: "Item Cost",
    buyerShip: "Buyer Ship",
    sellerShip: "Seller Ship",
    tax: "Tax (%)",
    freeShip: "Free Shipping (Seller Pays)",
    fees: "Platform Fees",
    margin: "Net Margin",
    breakEven: "Break-Even",
    beRoas: "BE ROAS",
    heroProfit: "ESTIMATED NET PROFIT",
    heroReverse: "RECOMMENDED LISTING PRICE",
    openFull: "Open Full Studio (Sankey · Bulk CSV · AI) →",
    linkBulk: "500-SKU CSV",
    linkLab: "Profit Lab",
    linkCompare: "15-Platform Matrix",
    langBtn: "中文",
  },
  zh: {
    subtitle: "2027 · 覆盖 15 个美/英平台",
    platform: "目标销售平台",
    modeProfit: "算净利润",
    modeReverse: "反推目标售价",
    salePrice: "商品售价",
    targetMargin: "目标净利率 (%)",
    itemCost: "采购成本",
    buyerShip: "买家运费",
    sellerShip: "卖家运费",
    tax: "消费税 (%)",
    freeShip: "卖家包邮",
    fees: "平台总扣费",
    margin: "净利率",
    breakEven: "保本售价",
    beRoas: "保本 ROAS",
    heroProfit: "预估单件净利润",
    heroReverse: "建议商品标价",
    openFull: "打开完整网页版（桑基图 · 批量CSV · AI）→",
    linkBulk: "500 SKU 批量表",
    linkLab: "折扣与套装沙盘",
    linkCompare: "15 平台对比矩阵",
    langBtn: "EN",
  },
};

function calculate(platformId, inp) {
  const sale = Math.max(0, inp.salePrice || 0);
  const bShip = inp.freeShip ? 0 : Math.max(0, inp.buyerShip || 0);
  const sShip = Math.max(0, inp.sellerShip || 0);
  const cost = Math.max(0, inp.itemCost || 0);
  const taxRate = Math.max(0, inp.salesTax || 0);
  const extraRate = Math.max(0, inp.extraRate || 0);

  const subtotal = sale + bShip;
  const tax = subtotal * (taxRate / 100);
  const taxedTotal = subtotal + tax;
  const items = [];

  if (subtotal > 0) {
    switch (platformId) {
      case "tiktok-shop":
        items.push(["Referral Fee (6%)", subtotal * 0.06]);
        if (extraRate > 0) items.push([`Affiliate (${extraRate}%)`, sale * (extraRate / 100)]);
        break;
      case "tiktok-shop-uk":
        items.push(["UK Commission (9%)", subtotal * 0.09]);
        if (extraRate > 0) items.push([`Affiliate (${extraRate}%)`, sale * (extraRate / 100)]);
        break;
      case "etsy":
        items.push(["Listing Fee", 0.2]);
        items.push(["Transaction Fee (6.5%)", subtotal * 0.065]);
        items.push(["Etsy Payments (3%+$0.25)", taxedTotal * 0.03 + 0.25]);
        if (extraRate > 0) items.push([`Offsite Ads (${extraRate}%)`, Math.min(100, subtotal * (extraRate / 100))]);
        break;
      case "etsy-uk":
        items.push(["Listing Fee", 0.16]);
        items.push(["Transaction Fee (6.5%)", subtotal * 0.065]);
        items.push(["Etsy Payments UK (4%+£0.20)", taxedTotal * 0.04 + 0.2]);
        items.push(["UK Regulatory Fee (0.48%)", subtotal * 0.0048]);
        if (extraRate > 0) items.push([`Offsite Ads (${extraRate}%)`, Math.min(100, subtotal * (extraRate / 100))]);
        break;
      case "amazon-fba":
        items.push(["Referral Fee (15%)", Math.max(0.3, subtotal * 0.15)]);
        items.push(["FBA Standard ≤1 lb (2027)", 4.77]);
        if (extraRate > 0) items.push([`Amazon PPC (${extraRate}%)`, sale * (extraRate / 100)]);
        break;
      case "ebay": {
        const fvf = taxedTotal <= 7500 ? taxedTotal * 0.136 : 7500 * 0.136 + (taxedTotal - 7500) * 0.0235;
        items.push(["Final Value Fee (13.6%)", fvf]);
        items.push(["Per-Order Fee", subtotal <= 10 ? 0.3 : 0.4]);
        if (extraRate > 0) items.push([`Promoted Ads (${extraRate}%)`, taxedTotal * (extraRate / 100)]);
        break;
      }
      case "ebay-uk":
        items.push(["UK Private FVF (0%)", 0]);
        if (extraRate > 0) items.push([`Promoted Ads (${extraRate}%)`, subtotal * (extraRate / 100)]);
        break;
      case "whatnot":
        items.push(["Commission (8%, $1.5k cap)", Math.min(sale, 1500) * 0.08]);
        items.push(["Processing (2.9%+$0.30)", taxedTotal * 0.029 + 0.3]);
        break;
      case "depop":
        items.push(["Selling Fee (0%)", 0]);
        items.push(["Processing (3.3%+$0.45)", taxedTotal * 0.033 + 0.45]);
        if (extraRate > 0) items.push([`Boosted (${extraRate}%)`, subtotal * (extraRate / 100)]);
        break;
      case "depop-uk":
        items.push(["Selling Fee (0%)", 0]);
        items.push(["Processing (2.9%+£0.30)", taxedTotal * 0.029 + 0.3]);
        if (extraRate > 0) items.push([`Boosted (${extraRate}%)`, subtotal * (extraRate / 100)]);
        break;
      case "poshmark":
        items.push([sale < 15 ? "Flat Fee (<$15)" : "Commission (20%)", sale < 15 ? 2.95 : sale * 0.2]);
        break;
      case "mercari":
        items.push(["Seller Fee (10%)", subtotal * 0.1]);
        break;
      case "stockx":
        items.push(["Transaction Fee (9%, $5 min)", Math.max(5.0, sale * 0.09)]);
        items.push(["Payment Processing (3%)", sale * 0.03]);
        items.push(["Inbound Shipping", 5.0]);
        break;
      case "shopify":
        items.push(["Shopify Payments (2.9%+$0.30)", taxedTotal * 0.029 + 0.3]);
        break;
      case "vinted-uk":
        items.push(["Vinted Seller Commission (£0)", 0]);
        break;
    }
  }

  const totalFees = items.reduce((s, x) => s + x[1], 0);
  const netProfit = subtotal - totalFees - cost - sShip;
  const marginPct = subtotal > 0 ? (netProfit / subtotal) * 100 : 0;
  const effFeePct = subtotal > 0 ? (totalFees / subtotal) * 100 : 0;
  const roas = netProfit > 0.01 && subtotal > 0 ? subtotal / netProfit : null;
  const roi = cost + sShip > 0 ? (netProfit / (cost + sShip)) * 100 : 0;

  let score = 0;
  if (netProfit > 0) {
    const mScore = Math.max(0, Math.min(45, (marginPct / 42) * 45));
    const rScore = Math.max(0, Math.min(25, (roi / 150) * 25));
    const fScore = Math.max(0, Math.min(15, ((26 - effFeePct) / 18) * 15));
    const aScore = roas ? Math.max(0, Math.min(15, ((5.2 - roas) / 3) * 15)) : 0;
    score = Math.round(Math.max(12, Math.min(100, mScore + rScore + fScore + aScore)));
  }
  const grade = score >= 86 ? "S" : score >= 72 ? "A" : score >= 56 ? "B" : score >= 38 ? "C" : "D";

  return { subtotal, totalFees, netProfit, marginPct, roas, score, grade, items, sale };
}

function solveTarget(platformId, inp, mode, target) {
  let lo = 0.01;
  let hi = 50000;
  const ok = (p) => {
    const r = calculate(platformId, { ...inp, salePrice: p });
    return mode === "profit" ? r.netProfit >= target - 1e-5 : r.marginPct >= target - 1e-5;
  };
  if (!ok(hi)) return null;
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid;
  }
  const price = Math.ceil(hi * 100) / 100;
  return { price, calc: calculate(platformId, { ...inp, salePrice: price }) };
}

function fmt(val, sym) {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

if (typeof document !== "undefined") {
  let lang = navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
  let mode = "forward";

  const els = {
    platform: document.getElementById("platform"),
    salePrice: document.getElementById("sale-price"),
    targetMargin: document.getElementById("target-margin"),
    salePriceWrap: document.getElementById("sale-price-wrap"),
    targetMarginWrap: document.getElementById("target-margin-wrap"),
    itemCost: document.getElementById("item-cost"),
    buyerShip: document.getElementById("buyer-ship"),
    sellerShip: document.getElementById("seller-ship"),
    salesTax: document.getElementById("sales-tax"),
    freeShip: document.getElementById("free-ship"),
    extraRateWrap: document.getElementById("extra-rate-wrap"),
    extraRateLabel: document.getElementById("extra-rate-label"),
    extraRate: document.getElementById("extra-rate"),
    modeForward: document.getElementById("mode-forward"),
    modeReverse: document.getElementById("mode-reverse"),
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    heroLabel: document.getElementById("hero-label"),
    heroValue: document.getElementById("hero-value"),
    gradePill: document.getElementById("grade-pill"),
    gradeLetter: document.getElementById("grade-letter"),
    gradeScore: document.getElementById("grade-score"),
    mFees: document.getElementById("m-fees"),
    mMargin: document.getElementById("m-margin"),
    mBreakEven: document.getElementById("m-breakeven"),
    mRoas: document.getElementById("m-roas"),
    breakdown: document.getElementById("fee-breakdown"),
    openFullLink: document.getElementById("open-full-link"),
  };

  for (const p of PLATFORMS) {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    els.platform.appendChild(opt);
  }
  els.platform.value = "etsy";

  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  function applyLang() {
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    els.langToggle.textContent = dict.langBtn;
    render();
  }

  function getPlatform() {
    return PLATFORMS.find((p) => p.id === els.platform.value) || PLATFORMS[0];
  }

  function render() {
    const plat = getPlatform();
    const sym = plat.sym;
    document.querySelectorAll(".sym").forEach((s) => (s.textContent = sym));

    if (plat.extraLabel) {
      els.extraRateWrap.classList.remove("hidden");
      els.extraRateLabel.textContent = plat.extraLabel[lang];
    } else {
      els.extraRateWrap.classList.add("hidden");
      els.extraRate.value = "0";
    }

    els.buyerShip.disabled = els.freeShip.checked;

    const inp = {
      salePrice: parseFloat(els.salePrice.value) || 0,
      itemCost: parseFloat(els.itemCost.value) || 0,
      buyerShip: parseFloat(els.buyerShip.value) || 0,
      sellerShip: parseFloat(els.sellerShip.value) || 0,
      salesTax: parseFloat(els.salesTax.value) || 0,
      freeShip: els.freeShip.checked,
      extraRate: parseFloat(els.extraRate.value) || 0,
    };

    const be = solveTarget(plat.id, inp, "profit", 0);
    let active;
    if (mode === "reverse") {
      const target = Math.max(1, Math.min(85, parseFloat(els.targetMargin.value) || 30));
      const rev = solveTarget(plat.id, inp, "margin", target);
      active = rev ? rev.calc : calculate(plat.id, inp);
      els.heroLabel.textContent = I18N[lang].heroReverse;
      els.heroValue.textContent = rev ? fmt(rev.price, sym) : "N/A";
      els.heroValue.classList.remove("neg");
    } else {
      active = calculate(plat.id, inp);
      els.heroLabel.textContent = I18N[lang].heroProfit;
      els.heroValue.textContent = fmt(active.netProfit, sym);
      els.heroValue.classList.toggle("neg", active.netProfit < 0);
    }

    els.gradeLetter.textContent = active.grade;
    els.gradeScore.textContent = `${active.score}/100`;
    els.gradePill.classList.toggle("warn", active.grade === "C" || active.grade === "D");

    els.mFees.textContent = `-${fmt(active.totalFees, sym)}`;
    els.mMargin.textContent = `${active.marginPct.toFixed(1)}%`;
    els.mBreakEven.textContent = be ? fmt(be.price, sym) : "—";
    els.mRoas.textContent = active.roas ? `${active.roas.toFixed(2)}×` : "—";

    const denom = Math.max(active.subtotal, 0.01);
    const cPct = Math.min(100, (inp.itemCost / denom) * 100);
    const sPct = Math.min(100 - cPct, (inp.sellerShip / denom) * 100);
    const fPct = Math.min(100 - cPct - sPct, (active.totalFees / denom) * 100);
    const nPct = Math.max(0, 100 - cPct - sPct - fPct);
    document.getElementById("bar-cogs").style.width = `${cPct}%`;
    document.getElementById("bar-ship").style.width = `${sPct}%`;
    document.getElementById("bar-fees").style.width = `${fPct}%`;
    document.getElementById("bar-net").style.width = `${nPct}%`;

    const rows = active.items.map(([lbl, amt]) => {
      const row = document.createElement("div");
      row.className = "breakdown-row";
      const spEl = document.createElement("span");
      spEl.textContent = lbl;
      const stEl = document.createElement("strong");
      stEl.textContent = `-${fmt(amt, sym)}`;
      row.appendChild(spEl);
      row.appendChild(stEl);
      return row;
    });
    els.breakdown.replaceChildren(...rows);

    const sp = new URLSearchParams({
      p: String(active.sale.toFixed(2)),
      c: String(inp.itemCost),
      bs: String(inp.freeShip ? 0 : inp.buyerShip),
      ss: String(inp.sellerShip),
      tx: String(inp.salesTax),
      sm: inp.freeShip ? "free_shipping" : "buyer_pays",
    });
    els.openFullLink.href = `https://tallypayout.com/calculators/${plat.slug}/?${sp.toString()}`;
  }

  els.platform.addEventListener("change", () => {
    const plat = getPlatform();
    els.salesTax.value = String(plat.tax);
    els.extraRate.value = "0";
    render();
  });

  [els.salePrice, els.targetMargin, els.itemCost, els.buyerShip, els.sellerShip, els.salesTax, els.extraRate].forEach(
    (el) => el.addEventListener("input", render)
  );
  els.freeShip.addEventListener("change", render);

  els.modeForward.addEventListener("click", () => {
    mode = "forward";
    els.modeForward.classList.add("active");
    els.modeReverse.classList.remove("active");
    els.salePriceWrap.classList.remove("hidden");
    els.targetMarginWrap.classList.add("hidden");
    render();
  });

  els.modeReverse.addEventListener("click", () => {
    mode = "reverse";
    els.modeReverse.classList.add("active");
    els.modeForward.classList.remove("active");
    els.salePriceWrap.classList.add("hidden");
    els.targetMarginWrap.classList.remove("hidden");
    render();
  });

  els.langToggle.addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    applyLang();
  });

  els.themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
  });

  applyLang();
}

if (typeof module !== "undefined") {
  module.exports = { PLATFORMS, calculate, solveTarget };
}
