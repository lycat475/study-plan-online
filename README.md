# Study Plan Online (v2.0)

一个零框架依赖、纯静态、开箱即用的互动学习计划、刷题与速通讲义模板，采用 **Neo-Brutalist Sticker Planner** 风格设计，本地双击 HTML 即可使用，也支持一键免费部署到 Cloudflare Pages / GitHub Pages。

> 本仓库为**完全脱敏的通用开源模板**：仅内置原创教材级示例日程、示例题库与示例讲义，不含任何个人隐私、院校信息或非公开试卷。

## v2.0 核心特性

1. **宽屏大字号贴纸手账看板（`public/index.html`）**
   - 桌面端放宽至 `1360px`（`14px / 16px / 18px / 28px` 四档字号），移动端自动适配；
   - 顶部关键节点倒计时 + 今日聚焦任务卡 + 自动保存随手记 + 防漂移番茄钟（`15 / 25 / 45` 分钟预设、斜纹进度条、完成音效与标签页标题倒计时）；
   - 任务卡直挂黄色「今日知识点讲义」、薄荷绿「互动刷题」、公开 CTF 练习入口及在线弹窗预览。
2. **全题型互动刷题台（`public/files/quiz/index.html`）**
   - 原生支持 **5 种题型**：单选（`choice`）、判断（`judge`）、自动归一化判分填空（`fill`）、公式/矩阵自判填空（`self`）、**大题自判（`essay`：独立作答 → 核对完整分步解答 → 自判对错）**；
   - 支持卷内「全部 / 仅看选填 / 仅看大题」筛选、答题卡跳转、本地持久化错题本、随机速测、KaTeX 数学公式渲染、C 语言语法高亮与英语阅读原文折叠卡；
   - 内置 4 套完全原创示例卷（高数 / 线代 / C 语言 / 大学英语，共 20 题，均经 SymPy 与 GCC 验证）。
3. **零基础速通讲义库（`public/files/guides/index.html`）**
   - 按「直觉理解 → 公式速查卡 → 标准步骤 → 折叠例题 → 避坑提醒」组织，支持学科筛选、已读标记与外链/题库联动；
   - 内置 4 篇通用示例讲义（高数 / 线代 / C 语言 / Web 安全与 CTF 防御入门）。
4. **防剧透折叠参考解答页（`public/files/tutor/demo_solution.html`）**
   - 默认折叠答案、支持「先看思路提示 → 再展开完整解析」与全部展开/收起，可直接嵌入主看板弹窗预览。
5. **安全与工程保障**
   - 严格 JSON Schema 白名单校验导入备份 + 原型污染防护（禁止 `__proto__` / `constructor` / `prototype`）；
   - 统一 HTML 实体转义防 DOM XSS、CDN SRI 完整性校验、外链强制 `noopener noreferrer` 与 `https://` 校验；
   - `public/_headers` 提供严格 CSP / `X-Frame-Options` / `Referrer-Policy` 及 `/files/quiz/*`、`/files/guides/*` 的 `Cache-Control: no-cache`；
   - 附带 `public/_worker.example.js`（默认 Fail-Closed 拒绝未配置写入），可选零成本接入 Cloudflare KV 多端云同步与 AES-256-GCM 鉴权；
   - 自带零依赖自动化校验套件 `tests/verify.mjs`（语法、题库/讲义结构、KaTeX/HTML 安全、隐私红线与本地静态路由全检）。

## 目录结构

```text
study-plan-online/
├── public/
│   ├── index.html                    # 主学习计划看板（v2.0 脱敏示例）
│   ├── 404.html                      # 独立 404 页面
│   ├── favicon.svg / apple-touch-icon.png
│   ├── _headers                      # Cloudflare Pages 安全响应头与防缓存策略
│   ├── _worker.example.js            # 可选：Cloudflare KV 云同步 + AES-GCM 鉴权 Worker 模板
│   └── files/
│       ├── README.md                 # 资料与题库扩展说明
│       ├── quiz/
│       │   ├── index.html            # 互动刷题台引擎
│       │   └── data/demo_quiz.js     # 4 套原创示例卷（20 题）
│       ├── guides/
│       │   ├── index.html            # 速通讲义库引擎
│       │   └── data/demo_guides.js   # 4 篇原创示例讲义
│       └── tutor/
│           └── demo_solution.html    # 防剧透折叠答案页示例
├── tests/
│   └── verify.mjs                    # 零依赖全量自动化测试与安全/隐私门禁
├── DESIGN.md                         # Neo-Brutalist 设计规范
└── LICENSE                           # MIT
```

## 快速开始

### 1. 本地直接使用
直接双击打开 `public/index.html`（或任意静态服务器托管 `public/` 目录）即可体验全部功能，所有进度与错题本自动保存在浏览器 `localStorage`，支持右上角一键导出 / 导入 JSON 备份。

### 2. 运行全套自动化测试与安全检查
```bash
node tests/verify.mjs
```

### 3. 一键部署到 Cloudflare Pages
1. Fork 本仓库，在 Cloudflare Dashboard 创建 Pages 项目并关联仓库；
2. 构建配置：
   - **Build command**：留空
   - **Build output directory**：`public`
3. 点击部署即可上线；如需开启多端云同步，参考 `public/_worker.example.js` 顶部注释配置 `STUDY_KV` 与 AES-256-GCM 密文（`.gitignore` 已默认忽略 `public/_worker.js` 与 `*.pdf`，防止私密资料误提交）。

## License

[MIT](./LICENSE)
