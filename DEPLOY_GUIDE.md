# TallyPayout (`tallypayout.com`) — 免费上线部署指南（Phase 2）

> 适用场景：**阿里云购买域名 (`tallypayout.com`) + GitHub 托管代码 + Cloudflare Pages 全球免费静态部署（无需服务器、无需 ICP 备案）**。

---

## 第一步：把代码推送到 GitHub（约 3 分钟）
1. 登录 GitHub，新建一个仓库（公开或私有均可），例如命名为 `tallypayout`。
2. 在本项目根目录打开终端执行：
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial TallyPayout MVP (8 platforms + reverse pricing + compare)"
   git remote add origin https://github.com/<你的GitHub用户名>/tallypayout.git
   git push -u origin main
   ```

---

## 第二步：在 Cloudflare Pages 部署网站（约 3 分钟）
1. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)（免费账号即可）。
2. 左侧菜单进入 **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**。
3. 授权并选择刚才的 `tallypayout` 仓库，按下面参数填写构建设置：
   - **Framework preset**：`Next.js (Static HTML Export)`（或选 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`out`
   - **Environment variables**：`NODE_VERSION` = `20`（或 `22`）
4. 点击 **Save and Deploy**。等待约 1–2 分钟，你会获得一个免费临时预览域名（例如 `tallypayout.pages.dev`），点开即可验证线上效果！

---

## 第三步：把阿里云的 `tallypayout.com` 托管到 Cloudflare（免备案核心步骤，约 5 分钟）
> 等阿里云域名**实名审核通过**后再做这一步。

1. 在 Cloudflare 控制台首页点击 **Add a domain（添加站点）**，输入 `tallypayout.com`，选择 **Free（免费版）** 套餐。
2. Cloudflare 会分配给你两条专属 DNS 服务器（NS），格式类似：
   - `xxx.ns.cloudflare.com`
   - `yyy.ns.cloudflare.com`
3. 打开 **阿里云域名控制台** → 找到 `tallypayout.com` → 点击 **管理** → 左侧选择 **DNS 修改** → **修改 DNS 服务器**，把原来的阿里云 DNS 替换成上面 Cloudflare 给的两条 NS，保存。
4. 等待 5–30 分钟生效（Cloudflare 会发邮件通知“域名已激活”）。
5. 回到 Cloudflare Pages 的 `tallypayout` 项目 → **Custom domains（自定义域）** → **Set up a custom domain**：
   - 添加 `tallypayout.com`（Cloudflare 会自动配好 DNS CNAME 与免费 HTTPS 证书）
   - 可选：同时添加 `www.tallypayout.com`，并在 Cloudflare Rules 里设置 301 重定向到 `https://tallypayout.com`（防止 SEO 权重分散）。

---

## 第四步：开启免费域名邮箱转发（推荐，用于网站联系邮箱，约 2 分钟）
网站页脚与联系页展示的是 `hello@tallypayout.com`，你可以用 Cloudflare 免费转发到你自己的常用邮箱（零月费）：
1. 在 Cloudflare 的 `tallypayout.com` 面板左侧进入 **Email → Email Routing**。
2. 一键开启并添加自定义地址：`hello@tallypayout.com` → 转发到你的个人常用邮箱（例如 Gmail / QQ / Outlook）。

---

## 第五步：绑定 Google Search Console 提交 Sitemap（约 5 分钟）
1. 打开 [Google Search Console](https://search.google.com/search-console) → **添加资源** → 选择 **网域（Domain）**，输入 `tallypayout.com`。
2. 因为你的 DNS 已在 Cloudflare，点击 **通过 Cloudflare 一键自动验证**（或添加一条 TXT 记录），几秒即可验证通过。
3. 左侧菜单进入 **站点地图（Sitemaps）**，填入：
   ```text
   sitemap.xml
   ```
   点击提交。Google 会自动抓取全部 42 个核心计算器、5 语种入口、历史费率与对比页面。

---

## 第六步：上线后 1–2 周再做的事
- 检查 Google Search Console 的 **网页（Pages）** 与 **效果（Performance）** 报表，确认所有页面已收录、无 404/Canonical 异常。
- 把 GSC 里出现展示次数的新长尾搜索词发给 AI，启动 **Phase 3 自动化扩页**。
- 当自然流量稳定起量后，再提交 **Google AdSense** 审核（首日合规页 `About` / `Privacy Policy` / `Terms` / `Disclaimer` / `Contact` 已全部配齐）。
