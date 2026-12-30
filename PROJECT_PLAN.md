# 出海电商卖家费率与利润计算器矩阵站 — 项目规划（方案 A）

> **项目定位**：面向欧美中小电商、二手转卖（Reseller）、直播带货与按需印刷（POD）卖家的**纯前端、零服务器成本**实用计算工具站。  
> **核心目标**：前期由 AI 搭建高质量交互工具与程序化 SEO（pSEO）数据引擎，后期以极低人工投入（每周 1–2 小时看数据定方向）实现长期自然搜索流量积累与合规变现。

---

## 一、人机分工边界

| 环节 | 负责方 | 内容 |
| :--- | :--- | :--- |
| 品牌/域名建议、最新费率核对、架构设计 | AI Agent | 调研公开官方费率、设计中性品牌名与 SEO 站点架构 |
| 全栈前端开发、技术 SEO、自动化扩页脚本 | AI Agent | 编写交互计算器、数据引擎、Sitemap、Schema、多语言与扩页脚本 |
| 买域名、GitHub & Cloudflare Pages 绑定 | 项目主理人（本人） | 实名购买独立 `.com` 域名（约 \$10/年），绑定免费托管部署 |
| Google Search Console、AdSense 与收款报税 | 项目主理人（本人） | 实名注册站长平台、申请 AdSense、填写 W-8BEN、合规收汇与报税 |

---

## 二、安全与合规红线（必须严格执行）

1. **商标零侵权**：
   - 域名必须为**完全独立的中性品牌词**（例如 `marginshelf.com`、`sellermath.io` 等），**绝对不能**包含任何第三方平台注册商标（禁止 `etsy...`、`tiktok...`、`amazon...` 等域名）。
   - 站内仅以客观纯文字进行“描述性合理使用（Nominative Fair Use）”提及平台名称，**绝不盗用各平台官方 Logo**，绝不冒充官方。
2. **明确第三方免责声明（Disclaimer）**：
   - 全站页脚与计算结果下方显著注明：“本站为独立第三方估算工具，与所涉电商平台无任何官方关联。计算结果基于公开费率整理，仅供参考，不构成财务或税务建议，请以各平台官方最新账单为准。”
3. **隐私与欧美合规（GDPR / CCPA / FTC）**：
   - 所有计算 **100% 在用户浏览器本地运行**，不收集、不上传、不存储任何用户输入数据。
   - 建站首日必须配齐完整合规页面：`Privacy Policy`、`Terms of Service`、`Disclaimer`、`About`、`Contact`。
   - 接入 AdSense 时开启 Google 官方 GDPR/CCPA Cookie 同意弹窗（CMP）。
   - 后期接入联盟链接（Affiliate）时，页面显著位置标明符合美国 FTC 要求的联盟披露声明。
4. **平台与资金合规**：
   - 严禁刷量、严禁自点广告、严禁诱导点击广告位。
   - 个人收款按规定提交 W-8BEN 表格、凭 Google 后台账单合规结汇并依法申报个人境外所得。

---

## 三、核心产品规划（差异化竞争力）

相比传统单一平台的简陋费率计算器，本站主打三大核心卖点：

1. **单平台精细化计算**：
   - 覆盖首批高需求欧美平台：**TikTok Shop (US/UK)、Etsy (US/UK)、Whatnot、Depop (US/UK)、eBay、Poshmark、Mercari、Shopify、Printful/Printify**。
   - 涵盖隐藏成本开关：运费承担方（买家付/卖家包邮）、支付通道费、可选广告/推流费（如 Etsy Offsite Ads、Depop Boosted Listing、TikTok 达人联盟佣金）。
2. **反推定价（Reverse Pricing）**：
   - 卖家输入商品成本、运费及**目标净利润（或目标利润率）**，自动反推出在各平台需要标价多少才能稳赚该利润。
3. **跨平台同屏利润对比（Multi-Platform Comparison）**：
   - 输入一次进货价、售价和运费，同屏横排对比多个平台的扣除手续费与最终净利润，直观回答“这件货放哪个平台卖最赚钱”。
4. **高实用度内容护城河（防 Google 薄内容降权 & 助过 AdSense）**：
   - 每个工具落地页均包含：实时交互计算器 + 该平台官方最新费率明细表 + 计算公式逐步拆解 + 真实售价示例 + 高频 FAQ。

---

## 四、技术栈与自动化扩页架构（0 服务器成本）

- **前端框架**：Next.js（Static Export 静态导出）或 Astro + Tailwind CSS + TypeScript
- **托管部署**：Cloudflare Pages 或 Vercel（免费额度，全球 CDN，零后端成本）
- **数据驱动 pSEO 引擎**：
  - 所有平台费率、国家货币、品类/附加费规则统一维护在结构化数据文件（如 `data/platforms.ts` / JSON）中。
  - 通过静态路由批量生成高质量落地页：
    - 单平台工具页：`/calculators/[platform]-fee-calculator`
    - 细分场景页：`/calculators/[platform]-[scenario]-calculator`（如 `etsy-printful-profit-calculator`、`tiktok-shop-affiliate-calculator`）
    - 平台两两对比页：`/compare/[platform-a]-vs-[platform-b]-fees`
- **技术 SEO 标配**：
  - 动态 `title` / `description` / `canonical` / OpenGraph
  - 自动生成 `sitemap.xml` 与 `robots.txt`
  - 结构化数据（`WebApplication` + `FAQPage` Schema）
  - 严格控制索引质量（薄页面或低价值组合绝不盲目铺量，按批次上线验证收录）

---

## 五、变现路径

1. **主变现（中期）**：Google AdSense（欧美电商/B2B 商业流量，参考 RPM \$15–\$35）。
2. **高客单增收（进阶）**：高相关度合规联盟营销（Affiliate），如 Shopify、Printful、Printify、跨境选品/多平台刊登工具等。

---

## 六、分阶段执行清单（下一步直接从 Phase 1 开始）

### Phase 1：MVP 开发与本地验证（已完成）
- [x] 提供 5–8 个**无商标侵权风险、好记且适合出海**的中性品牌名与 `.com` 域名候选
- [x] 联网核对首批 6–8 个电商平台 2026 年最新公开官方费率，整理成结构化费率配置表
- [x] 初始化静态站点工程（含响应式现代 UI、首页、单平台计算器、反推定价、多平台对比页、完整合规页面）
- [x] 本地编译运行并验证核心计算逻辑、单元测试、SEO 元数据与移动端适配

### Phase 2：上线与冷启动（核心部署与收录提交已完成）
- [x] 购买域名（`tallypayout.com`）并推送代码至 GitHub（`Range-tr/tallypayout`），绑定 Cloudflare Pages 免费上线（SSL 已激活）
- [x] 绑定 Google Search Console（`sc-domain:tallypayout.com`）并成功提交 `sitemap.xml`（已发现 42 个页面）
- [ ] 在独立开发者/工具目录渠道做基础曝光（获取初始外链与爬虫抓取）

### Phase 3：AI 自动化扩页与变现迭代
- [ ] 根据 Google Search Console 真实展示词，批量扩展高意图长尾组合页与多语言版本
- [ ] 编写费率变更核对/页面生成自动化脚本，持续保持数据最新
- [ ] 站点自然流量稳定后申请 Google AdSense 并接入合规联盟链接

---

## 七、给新项目对话的接续提示

> 当你在 `F:\AI_Agent_Projects\Part time job` 项目中开启新对话时，可以直接对 AI 说：  
> **“请阅读 `PROJECT_PLAN.md`，按 Phase 1 开始执行：先给出中性品牌名与域名候选，同时核对最新官方费率并帮我搭好 MVP 网站架构。”**
