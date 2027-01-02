import { PlatformId } from "@/data/platforms";

export interface FeeDataPoint {
  date: string; // YYYY-MM-DD
  label: string; // e.g. "Apr 2024"
  rate: number; // Combined baseline seller percentage fee (commission + processing %)
  note: string;
}

export interface PlatformFeeSeries {
  platformId: PlatformId;
  metricLabel: string; // Clarifies what % is plotted (e.g. "Standard Commission + Processing %")
  colorLight: string;
  colorDark: string;
  points: FeeDataPoint[];
}

/**
 * Verified historical baseline seller fee percentages (2018 – Jan 2027)
 * Plots standard seller percentage take-rate (commission + payment processing %)
 * excluding optional paid ads and small fixed per-order cents.
 */
export const PLATFORM_FEE_SERIES: Record<PlatformId, PlatformFeeSeries> = {
  "tiktok-shop": {
    platformId: "tiktok-shop",
    metricLabel: "Standard US Referral Fee (%)",
    colorLight: "#111827",
    colorDark: "#f4f4f5",
    points: [
      { date: "2023-09-12", label: "Sep 2023", rate: 2.0, note: "US Launch 2% promotional referral rate" },
      { date: "2024-03-31", label: "Mar 2024", rate: 2.0, note: "Final day of 2% introductory tier" },
      { date: "2024-04-01", label: "Apr 2024", rate: 6.0, note: "Standard US referral fee raised to 6%" },
      { date: "2025-06-01", label: "Jun 2025", rate: 6.0, note: "Stabilized at 6% (8% hike shelved)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 6.0, note: "Current 2027 US baseline (6%)" },
    ],
  },
  etsy: {
    platformId: "etsy",
    metricLabel: "Transaction + Etsy Payments (%)",
    colorLight: "#ea580c",
    colorDark: "#fb923c",
    points: [
      { date: "2018-01-01", label: "Early 2018", rate: 6.5, note: "3.5% transaction + 3.0% US Etsy Payments" },
      { date: "2018-07-16", label: "Jul 2018", rate: 8.0, note: "Transaction fee hiked 3.5% → 5.0% (+3.0% payments)" },
      { date: "2022-04-11", label: "Apr 2022", rate: 9.5, note: "Transaction fee hiked 5.0% → 6.5% (+3.0% payments)" },
      { date: "2024-06-01", label: "Mid 2024", rate: 9.5, note: "Held steady at 6.5% + 3.0% (+$0.45 fixed)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 9.5, note: "Current 2027 US organic rate (9.5% + $0.45)" },
    ],
  },
  whatnot: {
    platformId: "whatnot",
    metricLabel: "Commission + Processing (%)",
    colorLight: "#d97706",
    colorDark: "#fbbf24",
    points: [
      { date: "2022-01-01", label: "2022", rate: 10.9, note: "8.0% commission + 2.9% processing (+$0.30)" },
      { date: "2024-06-01", label: "Jun 2024", rate: 10.9, note: "$1,500 cap added (0% commission above $1,500)" },
      { date: "2026-10-01", label: "Oct 2026", rate: 10.9, note: "Rolling 4-week volume tiers added (as low as 3% + 2.9%)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 10.9, note: "Current 2027 standard baseline (8% + 2.9%)" },
    ],
  },
  depop: {
    platformId: "depop",
    metricLabel: "Selling Commission + Processing (%)",
    colorLight: "#dc2626",
    colorDark: "#f87171",
    points: [
      { date: "2022-01-01", label: "2022", rate: 13.3, note: "10.0% selling fee + 3.3% processing (+$0.45)" },
      { date: "2024-07-14", label: "Jul 14, 2024", rate: 13.3, note: "Last day of 10% US selling fee" },
      { date: "2024-07-15", label: "Jul 15, 2024", rate: 3.3, note: "10% US selling fee permanently removed (0% + 3.3%)" },
      { date: "2026-03-23", label: "Mar 2026", rate: 3.3, note: "Organic remains 3.3% (+$0.45); optional Boost raised to 12%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 3.3, note: "Current 2027 US organic rate (0% + 3.3%)" },
    ],
  },
  ebay: {
    platformId: "ebay",
    metricLabel: "Most Categories Final Value Fee (%)",
    colorLight: "#2563eb",
    colorDark: "#60a5fa",
    points: [
      { date: "2021-06-01", label: "2021", rate: 12.55, note: "Early Managed Payments standard FVF (12.55%)" },
      { date: "2022-03-01", label: "Mar 2022", rate: 12.9, note: "Spring Seller Update raised FVF to 12.9%" },
      { date: "2023-02-15", label: "Feb 2023", rate: 13.25, note: "Winter Update bumped FVF +0.35% to 13.25%" },
      { date: "2024-03-15", label: "Mar 2024", rate: 13.25, note: "Per-order fixed fee raised $0.30 → $0.40 (>$10)" },
      { date: "2025-02-14", label: "Feb 2025", rate: 13.6, note: "2025 Update raised FVF +0.35% to 13.6%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 13.6, note: "Current 2027 US standard FVF (13.6% + $0.40)" },
    ],
  },
  poshmark: {
    platformId: "poshmark",
    metricLabel: "Standard Seller Fee ($15+ Orders, %)",
    colorLight: "#be123c",
    colorDark: "#fb7185",
    points: [
      { date: "2022-01-01", label: "2022", rate: 20.0, note: "Classic flat 20% commission ($15+)" },
      { date: "2024-10-02", label: "Oct 2, 2024", rate: 20.0, note: "Prior to Oct 2024 fee experiment" },
      { date: "2024-10-03", label: "Oct 3, 2024", rate: 9.99, note: "3-week split fee experiment (~5.99% + $2 on $50 order)" },
      { date: "2024-10-24", label: "Oct 24, 2024", rate: 20.0, note: "Full reversal back to classic 20% after backlash" },
      { date: "2027-01-01", label: "Jan 2027", rate: 20.0, note: "Current 2027 US rate (20% ≥$15 / $2.95 <$15)" },
    ],
  },
  mercari: {
    platformId: "mercari",
    metricLabel: "Seller Commission + Processing (%)",
    colorLight: "#4f46e5",
    colorDark: "#818cf8",
    points: [
      { date: "2022-01-01", label: "2022", rate: 12.9, note: "Legacy 10% selling + 2.9% processing (+$0.50)" },
      { date: "2024-03-26", label: "Mar 26, 2024", rate: 12.9, note: "Final day of legacy 10% + 2.9% model" },
      { date: "2024-03-27", label: "Mar 27, 2024", rate: 0.0, note: "0% seller fee experiment (fees shifted to buyers)" },
      { date: "2025-01-06", label: "Jan 6, 2025", rate: 10.0, note: "Reversed to simplified flat 10% ($0 processing)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 10.0, note: "Current 2027 US flat 10% seller fee" },
    ],
  },
  shopify: {
    platformId: "shopify",
    metricLabel: "Basic Plan Online Card Rate (%)",
    colorLight: "#059669",
    colorDark: "#34d399",
    points: [
      { date: "2021-01-01", label: "2021", rate: 2.9, note: "Basic 2.9% + $0.30 (Shopify 2.6% / Adv 2.4%)" },
      { date: "2024-04-01", label: "Apr 2024", rate: 2.9, note: "Rebranded 'Grow' (2.7%) & split +0.6% Premium/Amex tier" },
      { date: "2027-01-01", label: "Jan 2027", rate: 2.9, note: "Current 2027 Basic standard card (2.9% + $0.30)" },
    ],
  },
  "tiktok-shop-uk": {
    platformId: "tiktok-shop-uk",
    metricLabel: "Standard UK Commission (VAT-incl. %)",
    colorLight: "#334155",
    colorDark: "#e2e8f0",
    points: [
      { date: "2021-10-01", label: "Oct 2021", rate: 5.0, note: "UK launch baseline commission (5%)" },
      { date: "2024-09-01", label: "Sep 1, 2024", rate: 5.0, note: "Final day of 5% UK baseline" },
      { date: "2024-09-02", label: "Sep 2, 2024", rate: 9.0, note: "Standard UK commission jumped 5% → 9%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 9.0, note: "Current 2027 UK baseline (9% VAT-incl.)" },
    ],
  },
  "etsy-uk": {
    platformId: "etsy-uk",
    metricLabel: "Tx + UK Payments + Regulatory Fee (%)",
    colorLight: "#c2410c",
    colorDark: "#fdba74",
    points: [
      { date: "2021-07-01", label: "Jul 2021", rate: 9.25, note: "5.0% tx + 4.0% UK payments + 0.25% regulatory" },
      { date: "2022-04-11", label: "Apr 2022", rate: 10.75, note: "Transaction fee hiked 5.0% → 6.5%" },
      { date: "2023-06-01", label: "Jun 2023", rate: 10.82, note: "UK Regulatory Operating Fee raised 0.25% → 0.32%" },
      { date: "2026-06-22", label: "Jun 2026", rate: 10.98, note: "UK Regulatory Operating Fee hiked 0.32% → 0.48%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 10.98, note: "Current 2027 Etsy UK organic % (10.98% + £0.36)" },
    ],
  },
  "depop-uk": {
    platformId: "depop-uk",
    metricLabel: "UK Selling + Processing (%)",
    colorLight: "#b91c1c",
    colorDark: "#fca5a5",
    points: [
      { date: "2022-01-01", label: "2022", rate: 12.9, note: "10.0% selling fee + 2.9% UK processing (+£0.30)" },
      { date: "2024-03-19", label: "Mar 19, 2024", rate: 12.9, note: "Final day of 10% UK selling commission" },
      { date: "2024-03-20", label: "Mar 20, 2024", rate: 2.9, note: "10% UK selling fee abolished (0% + 2.9%)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 2.9, note: "Current 2027 UK organic rate (0% + 2.9% + £0.30)" },
    ],
  },
  "ebay-uk": {
    platformId: "ebay-uk",
    metricLabel: "UK Private Seller FVF (%)",
    colorLight: "#1d4ed8",
    colorDark: "#93c5fd",
    points: [
      { date: "2022-01-01", label: "2022", rate: 12.8, note: "Standard UK private seller FVF (12.8% + £0.30)" },
      { date: "2024-04-07", label: "Apr 2024", rate: 12.8, note: "Prior to free selling launch" },
      { date: "2024-04-08", label: "Apr 2024", rate: 0.0, note: "Free selling (0% FVF) rolled out for UK private sellers" },
      { date: "2026-02-12", label: "Feb 2026", rate: 0.0, note: "Private stays 0% (Business per-order raised to £0.40)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 0.0, note: "Current 2027 UK private rate (0%; Business ~12.9%)" },
    ],
  },
  "amazon-fba": {
    platformId: "amazon-fba",
    metricLabel: "Standard US Referral Fee (%)",
    colorLight: "#d97706",
    colorDark: "#fbbf24",
    points: [
      { date: "2020-01-01", label: "2020", rate: 15.0, note: "15% standard referral + ~$3.48 FBA small/std" },
      { date: "2022-04-28", label: "Apr 2022", rate: 15.0, note: "5% fuel & inflation surcharge added to FBA fulfillment" },
      { date: "2024-03-01", label: "Mar 2024", rate: 15.0, note: "Inbound placement service fee & low-inventory fee added" },
      { date: "2026-01-15", label: "Jan 2026", rate: 15.0, note: "2026 price-tiered FBA fulfillment update + 3.5% logistics surcharge" },
      { date: "2027-01-15", label: "Jan 2027", rate: 15.0, note: "2027 FBA fulfillment update (+$0.19/unit avg; $3.70–$6.87 std)" },
    ],
  },
  stockx: {
    platformId: "stockx",
    metricLabel: "Level 1 Seller Fee + Processing (%)",
    colorLight: "#047857",
    colorDark: "#34d399",
    points: [
      { date: "2021-01-01", label: "2021", rate: 13.0, note: "10% Level 1 transaction + 3% processing" },
      { date: "2023-06-01", label: "Jun 2023", rate: 12.0, note: "Level 1 base lowered to 9% + 3% processing" },
      { date: "2025-01-01", label: "2025", rate: 12.0, note: "$5.00 US minimum seller fee enforced across low-price sales" },
      { date: "2027-01-01", label: "Jan 2027", rate: 12.0, note: "Current 2027 Level 1 rate (9% + 3% proc, $5 min; Live 2% less)" },
    ],
  },
  "vinted-uk": {
    platformId: "vinted-uk",
    metricLabel: "UK Seller Commission (%)",
    colorLight: "#0d9488",
    colorDark: "#2dd4bf",
    points: [
      { date: "2021-01-01", label: "2021", rate: 0.0, note: "£0 seller fee model (buyer pays Buyer Protection)" },
      { date: "2024-06-01", label: "2024", rate: 0.0, note: "£0 seller fee retained; dynamic Bump pricing expanded" },
      { date: "2027-01-01", label: "Jan 2027", rate: 0.0, note: "Current 2027 UK baseline (£0 commission to sellers)" },
    ],
  },
  walmart: {
    platformId: "walmart",
    metricLabel: "Standard US Referral Fee (%)",
    colorLight: "#0284c7",
    colorDark: "#38bdf8",
    points: [
      { date: "2020-01-01", label: "2020", rate: 15.0, note: "15% standard referral ($0 monthly fee)" },
      { date: "2024-05-01", label: "May 2024", rate: 15.0, note: "Reduced 5% low-price apparel tier (≤$15) expanded" },
      { date: "2027-01-01", label: "Jan 2027", rate: 15.0, note: "Current 2027 US baseline (6%–15% + optional WFS)" },
    ],
  },
  "temu-us": {
    platformId: "temu-us",
    metricLabel: "US Local Seller Service Rate (%)",
    colorLight: "#ea580c",
    colorDark: "#fb923c",
    points: [
      { date: "2024-03-15", label: "Mar 2024", rate: 0.0, note: "US Local-to-Local marketplace onboarding (0% promo)" },
      { date: "2025-09-01", label: "Sep 2025", rate: 2.9, note: "Standardized local settlement processing (~2.9%)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 2.9, note: "Current 2027 US local baseline (0% promo / 2.9%–5%)" },
    ],
  },
  "amazon-uk": {
    platformId: "amazon-uk",
    metricLabel: "UK Referral Fee incl. 2% DST (%)",
    colorLight: "#b45309",
    colorDark: "#fbbf24",
    points: [
      { date: "2020-08-31", label: "Aug 2020", rate: 15.0, note: "15.0% base UK referral prior to DST pass-through" },
      { date: "2020-09-01", label: "Sep 2020", rate: 15.3, note: "+2% UK Digital Services Tax uplift applied (15.3%)" },
      { date: "2024-05-15", label: "May 2024", rate: 15.3, note: "Low-price clothing ≤£15 lowered to 8.16% (incl. DST)" },
      { date: "2027-01-15", label: "Jan 2027", rate: 15.3, note: "Current 2027 UK baseline (15.3% + £2.48+ UK FBA)" },
    ],
  },
  goat: {
    platformId: "goat",
    metricLabel: "90+ Commission + 2.9% Cash-Out (%)",
    colorLight: "#171717",
    colorDark: "#d4d4d8",
    points: [
      { date: "2021-01-01", label: "2021", rate: 12.1, note: "9.5% commission + 2.9% cash-out (+$5 US flat fee)" },
      { date: "2024-01-01", label: "2024", rate: 12.1, note: "$5 flat US seller fee standardized alongside 9.5%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 12.1, note: "Current 2027 effective % (9.5% + $5 + 2.9% cash-out)" },
    ],
  },
  grailed: {
    platformId: "grailed",
    metricLabel: "Commission + US Processing (%)",
    colorLight: "#3f3f46",
    colorDark: "#a1a1aa",
    points: [
      { date: "2020-01-01", label: "2020", rate: 11.9, note: "9% Grailed + 2.9% legacy PayPal processing" },
      { date: "2022-09-01", label: "Sep 2022", rate: 12.49, note: "9% Grailed + 3.49% + $0.49 Grailed/PayPal US rate" },
      { date: "2027-01-01", label: "Jan 2027", rate: 12.49, note: "Current 2027 US rate (9% + 3.49% + $0.49)" },
    ],
  },
  reverb: {
    platformId: "reverb",
    metricLabel: "Selling Fee + Reverb Payments (%)",
    colorLight: "#b45309",
    colorDark: "#f59e0b",
    points: [
      { date: "2020-07-31", label: "Jul 2020", rate: 6.2, note: "Legacy 3.5% selling fee + 2.7% processing" },
      { date: "2020-08-04", label: "Aug 2020", rate: 7.7, note: "Selling fee raised 3.5% → 5.0% (+2.7% payments)" },
      { date: "2022-10-27", label: "Oct 2022", rate: 8.19, note: "Reverb Payments raised to 3.19% + $0.49 (5% selling)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 8.19, note: "Current 2027 standard rate (5% [$500 cap] + 3.19%)" },
    ],
  },
  tcgplayer: {
    platformId: "tcgplayer",
    metricLabel: "Marketplace Commission + Processing (%)",
    colorLight: "#4338ca",
    colorDark: "#818cf8",
    points: [
      { date: "2021-01-01", label: "2021", rate: 12.75, note: "10.25% Marketplace + 2.5% + $0.30 processing" },
      { date: "2024-01-01", label: "2024", rate: 12.75, note: "$50 single-item commission cap maintained" },
      { date: "2027-01-01", label: "Jan 2027", rate: 12.75, note: "Current 2027 Marketplace rate (10.25% + 2.5% + $0.30)" },
    ],
  },
  faire: {
    platformId: "faire",
    metricLabel: "Opening Marketplace Commission (%)",
    colorLight: "#57534e",
    colorDark: "#d6d3d1",
    points: [
      { date: "2021-01-01", label: "2021", rate: 25.0, note: "Legacy 25% opening order / 15% reorder (0% Direct)" },
      { date: "2023-05-01", label: "May 2023", rate: 15.0, note: "Opening order lowered to 15% + $10 flat new-customer fee" },
      { date: "2027-01-01", label: "Jan 2027", rate: 15.0, note: "Current 2027 wholesale rate (15% + $10 open / 0% Direct)" },
    ],
  },
  paypal: {
    platformId: "paypal",
    metricLabel: "US PayPal Checkout Rate (%)",
    colorLight: "#1d4ed8",
    colorDark: "#60a5fa",
    points: [
      { date: "2021-07-31", label: "Jul 2021", rate: 2.9, note: "Classic 2.9% + $0.30 commercial rate" },
      { date: "2021-08-02", label: "Aug 2021", rate: 3.49, note: "PayPal Checkout / Invoicing raised to 3.49% + $0.49" },
      { date: "2027-01-01", label: "Jan 2027", rate: 3.49, note: "Current 2027 Checkout rate (3.49% + $0.49; G&S 2.99%)" },
    ],
  },
  stripe: {
    platformId: "stripe",
    metricLabel: "US Online Card Processing (%)",
    colorLight: "#6d28d9",
    colorDark: "#a78bfa",
    points: [
      { date: "2019-01-01", label: "2019", rate: 2.9, note: "2.9% + $0.30 US online cards (+1% international)" },
      { date: "2023-04-01", label: "Apr 2023", rate: 2.9, note: "International card add-on raised +1.0% → +1.5%" },
      { date: "2027-01-01", label: "Jan 2027", rate: 2.9, note: "Current 2027 US domestic rate (2.9% + $0.30)" },
    ],
  },
  gumroad: {
    platformId: "gumroad",
    metricLabel: "Direct Link + Card Processing (%)",
    colorLight: "#db2777",
    colorDark: "#f472b6",
    points: [
      { date: "2022-12-01", label: "2022", rate: 9.0, note: "Tiered creator fees (2.9%–9% based on lifetime volume)" },
      { date: "2023-01-01", label: "Jan 2023", rate: 10.0, note: "Flat 10% across all creators (tiers removed)" },
      { date: "2025-01-17", label: "Jan 2025", rate: 12.9, note: "10% + $0.50 unbundled from 2.9% + $0.30 processing (30% Discover)" },
      { date: "2027-01-01", label: "Jan 2027", rate: 12.9, note: "Current 2027 direct rate (10%+$0.50 + 2.9%+$0.30)" },
    ],
  },
};

export function getFeeSeries(platformId: PlatformId): PlatformFeeSeries {
  return PLATFORM_FEE_SERIES[platformId];
}
