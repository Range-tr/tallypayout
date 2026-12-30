# TallyPayout — 2026 US & UK E-Commerce Seller Fee & Profit Calculator Matrix

**Live Site:** [https://tallypayout.com/](https://tallypayout.com/)  
**Languages:** [English](https://tallypayout.com/) · [简体中文](https://tallypayout.com/zh/) · [Español](https://tallypayout.com/es/) · [Deutsch](https://tallypayout.com/de/) · [Français](https://tallypayout.com/fr/)  
**Open Data & AI Index:** [`/llms.txt`](https://tallypayout.com/llms.txt) · [`/llms-full.txt`](https://tallypayout.com/llms-full.txt) · [`/data/2026-marketplace-fees.json`](https://tallypayout.com/data/2026-marketplace-fees.json)

A **100% browser-local, zero-sign-up, free** financial calculator suite for US (`$`) and UK (`£`) e-commerce sellers, resellers, livestreamers, and print-on-demand brands.

---

## Key Features
- **12 Audited 2026 Marketplace Calculators (8 US + 4 UK)**: Accurate modeling of platform commissions, payment processing, sales tax impact, shipping fee bases, and optional ad deductions (Etsy Offsite Ads, TikTok Affiliate, eBay Promoted Listings, Depop 12% Boost).
- **Piecewise Reverse Pricing Solver**: Enter your product cost and desired net profit (`$`/`£`) or margin (`%`) to solve the exact retail listing price across real fee cliffs and caps (Poshmark `$15`, eBay `$10` / `$7,500`, Whatnot `$1,500` cap, Etsy `$100` Offsite Ads cap).
- **[Bulk SKU CSV Profit & Pricing Workbench](https://tallypayout.com/bulk-calculator/)**: Drag-and-drop up to **500 SKUs** locally in your browser to batch-calculate 2026 fees, target-margin retail prices, Break-Even ROAS, and monthly portfolio profit, then export to Excel/CSV.
- **[2018–2026 Historical Fee Change Tracker](https://tallypayout.com/fee-history/)**: Stock-style interactive fee curves & verified milestone archive tracking fee hikes, 0% fee experiments, and policy reversals.
- **[12-Platform Side-by-Side Comparison Matrix](https://tallypayout.com/compare/)**: Enter product economics once to rank US (`$`) or UK (`£`) take-home profit side-by-side, plus 12 head-to-head comparison guides.
- **Paid Ads Max CPA, Break-Even ROAS, Shareable URLs & Local Presets**: Share pre-filled calculations via URL parameters and save recurring SKU presets locally in `localStorage`.
- **Free Embeddable Blog Widgets**: Responsive, ad-free iframe calculators available at `/embed/[slug]/` for WordPress, Substack, Ghost, and Notion guides.
- **5 Languages + Light/Dark Mode**: Seamless switching across English, Chinese, Spanish, German, and French with zero server-side tracking.

---

## 2026 Verified Marketplace Fee Reference

### United States (`USD $`)
| Platform | 2026 Organic Fee Schedule | Fee on Sales Tax? | Calculator |
| --- | --- | --- | --- |
| **TikTok Shop (US)** | 6% referral fee (`$0` payment fee) | No | [Open Calculator](https://tallypayout.com/calculators/tiktok-shop-fee-calculator/) |
| **Etsy (US)** | `$0.20` + 6.5% + 3% + `$0.25` | Yes (processing) | [Open Calculator](https://tallypayout.com/calculators/etsy-fee-calculator/) |
| **eBay (US)** | 13.6% FVF + `$0.30` (`≤$10`) / `$0.40` (`>$10`) | Yes | [Open Calculator](https://tallypayout.com/calculators/ebay-fee-calculator/) |
| **Whatnot (US)** | 8% (`$1,500` cap) + 2.9% + `$0.30` | Yes (processing) | [Open Calculator](https://tallypayout.com/calculators/whatnot-fee-calculator/) |
| **Depop (US)** | 0% selling + 3.3% + `$0.45` | Yes | [Open Calculator](https://tallypayout.com/calculators/depop-fee-calculator/) |
| **Poshmark (US)** | `$2.95` (`<$15`) / 20% (`$15+`) | No | [Open Calculator](https://tallypayout.com/calculators/poshmark-fee-calculator/) |
| **Mercari (US)** | 10% flat seller fee | No | [Open Calculator](https://tallypayout.com/calculators/mercari-fee-calculator/) |
| **Shopify (US)** | 2.9% + `$0.30` (Basic) / 2.7% / 2.5% | Yes | [Open Calculator](https://tallypayout.com/calculators/shopify-fee-calculator/) |

### United Kingdom (`GBP £`)
| Platform | 2026 Organic Fee Schedule | Key UK Detail | Calculator |
| --- | --- | --- | --- |
| **TikTok Shop (UK)** | 9% standard / 5% electronics | Raised 5% → 9% (Sep 2024) | [Open Calculator](https://tallypayout.com/calculators/tiktok-shop-uk-fee-calculator/) |
| **Etsy (UK)** | `£0.16` + 6.5% + 4% + `£0.20` + **0.48% Reg. Fee** | UK Reg. Fee raised 50% (Jun 2026) | [Open Calculator](https://tallypayout.com/calculators/etsy-uk-fee-calculator/) |
| **Depop (UK)** | 0% selling + 2.9% + `£0.30` | Optional Boosted Listing 12% | [Open Calculator](https://tallypayout.com/calculators/depop-uk-fee-calculator/) |
| **eBay (UK)** | **0% Private Seller** / 12.9% + `£0.30` Business | Private 0% FVF active | [Open Calculator](https://tallypayout.com/calculators/ebay-uk-fee-calculator/) |

---

## Local Development & Verification
```bash
npm install
npm test          # Vitest unit tests (12 platforms, reverse pricing & bulk CSV)
npm run typecheck # Strict TypeScript check
npm run build     # Static export (62 routes) into ./out/
npm run dev       # Local dev preview on http://localhost:3000
```

## Independent Disclaimer
TallyPayout is an independent third-party financial estimation tool and is not affiliated with, endorsed by, or sponsored by any marketplace referenced on the site. All calculations run 100% locally in the user's browser.
