# TallyPayout (`tallypayout.com`) — E-Commerce Seller Fee & Profit Calculator Matrix

A 100% static, zero-server-cost Next.js (Static Export) calculator suite for US e-commerce sellers, resellers, livestreamers, and print-on-demand brands.

## Features Built in Phase 1 (MVP)
- **8 Single-Platform Calculators (2026 Verified US Fee Schedules)**:
  - TikTok Shop (`/calculators/tiktok-shop-fee-calculator/`)
  - Etsy (`/calculators/etsy-fee-calculator/`)
  - Whatnot (`/calculators/whatnot-fee-calculator/`)
  - Depop (`/calculators/depop-fee-calculator/`)
  - eBay (`/calculators/ebay-fee-calculator/`)
  - Poshmark (`/calculators/poshmark-fee-calculator/`)
  - Mercari (`/calculators/mercari-fee-calculator/`)
  - Shopify (`/calculators/shopify-fee-calculator/`)
- **2 Pre-Configured Scenario pSEO Pages**:
  - Etsy + Printful Print-on-Demand (`/calculators/etsy-printful-profit-calculator/`)
  - TikTok Shop Creator Affiliate (`/calculators/tiktok-shop-affiliate-calculator/`)
- **Reverse Pricing Solver**: Solve exact listing prices for a target dollar profit (`$`) or profit margin (`%`), accurately handling piecewise fee cliffs (Poshmark `$15`, eBay `$10` / `$7,500`, Whatnot `$1,500` cap, Etsy `$100` Offsite Ads cap).
- **Multi-Platform Profit Comparison**: Full 8-platform profit matrix (`/compare/`) + 6 static head-to-head comparison pages (`/compare/[pair]/`).
- **Day-1 Compliance & Technical SEO**:
  - `/about/`, `/privacy-policy/`, `/terms-of-service/`, `/disclaimer/`, `/contact/`, plus custom 404 page
  - Automatic static `sitemap.xml` & `robots.txt` pointing to `https://tallypayout.com`
  - JSON-LD `WebApplication`, `FAQPage`, and `BreadcrumbList` schemas
  - Zero third-party logos (neutral color monograms + nominative fair use only)

## Local Development & Verification
```bash
npm install
npm test          # Run Vitest unit test suite for all 8 platforms + reverse pricing
npm run typecheck # Verify strict TypeScript
npm run build     # Build static HTML/CSS/JS output into ./out/
npm run dev       # Local dev preview on http://localhost:3000
```

## Deploying to Cloudflare Pages (Free Tier)
See [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) for the complete step-by-step guide covering GitHub push, Cloudflare Pages deployment, Alibaba Cloud DNS handoff to Cloudflare, free `hello@tallypayout.com` email routing, and Google Search Console sitemap submission.
