# Study Plan Online · 新粗野手账风学习计划面板

一个单文件、零框架依赖、开箱即用的互动学习计划与期末复习打卡面板，采用 **Neo-Brutalist Sticker Planner（新粗野 / 贴纸手账风）** 设计，支持一键部署到 Cloudflare Pages。

## 核心特性

- **弹性 38 天日程规划**：按阶段（四级 / 竞赛 / 期末 / 考期）与每日弹性任务量（1–3 项）排布，动态统计每日预计耗时。
- **今日聚焦 + 随手记 + 双向联动**：支持前后切日、节点倒计时点击跳转、每日随手记自动保存、博客打卡双向同步。
- **防漂移番茄钟**：基于绝对目标时间戳计算剩余时间（切后台/息屏不漂移），支持 15 / 25 / 45 分钟预设、斜纹动态进度条、最后 10 秒提示、完成音效与标签页标题同步。
- **资料与真题面板 + 内置 PDF 阅览器**：支持按科目与类型筛选、关键词搜索，放置本地 PDF 后支持在页面内直接阅读并一键切换「原卷 ↔ 参考答案」。
- **安全与健壮性**：
  - 严格 JSON Schema 白名单校验导入备份（防原型污染与畸形数据变砖）；
  - 统一 HTML 实体转义（防 DOM XSS）、CDN SRI 完整性校验；
  - 附带 Cloudflare Pages `_headers` 安全响应头（CSP / `X-Frame-Options` / `Referrer-Policy`）与独立 `404.html`；
  - 附带可选的 `public/_worker.example.js`，可零成本接入 Cloudflare KV 云端多端同步与服务端口令鉴权写入。

## 快速开始

### 1. 本地直接使用
直接用浏览器打开 `public/index.html` 即可使用，进度自动保存在浏览器 `localStorage`，支持右上角一键导出 / 导入 JSON 备份。

### 2. 免费部署到 Cloudflare Pages
1. Fork 本仓库，登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → 关联本仓库；
2. 构建配置保持静态即可：
   - **Build command**：留空
   - **Build output directory**：`public`
3. 点击部署即可获得免费 HTTPS 站点，并可绑定自定义域名。

### 3. 自定义你自己的计划与资料
- 修改日程：编辑 `public/index.html` 中的 `MILESTONES`、`DAYS`、`BLOGS`、`CLUB_MODULES` 数组即可。
- 挂载本地 PDF：将 PDF 放入 `public/files/`（参见 `public/files/README.md`），在 `RESOURCES` 中配置 `file` 与 `ansFile`。
- 可选云端同步：参考 `public/_worker.example.js`，在 Cloudflare Pages 绑定名为 `STUDY_KV` 的 KV 命名空间并填入你的 AES-256-GCM 密文即可开启“访客只读 + 口令鉴权写入”。

## 致谢

- 历年真题直链来源于开源项目 [JNSEC-OpenSource-Community/JNU-EXAM](https://github.com/JNSEC-OpenSource-Community/JNU-EXAM)。
- 图标库使用 [Tabler Icons](https://tabler.io/icons)。
- 设计规范详见 [DESIGN.md](./DESIGN.md)。

## License

[MIT](./LICENSE)
