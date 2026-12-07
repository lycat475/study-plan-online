# 本地学习资料、互动题库与速通讲义目录

本目录存放所有可内嵌到主计划面板的模块化资源：

- `quiz/` — **互动刷题台**（支持单选、判断、自动判分填空、公式自判填空、大题自判、错题本与随机速测）
  - 默认内置 `quiz/data/demo_quiz.js`（4 套原创示例卷共 20 题，覆盖高数 / 线代 / C 语言 / 大学英语）。
  - 扩展自己的题库：在 `quiz/data/` 下新建 `.js` 文件向 `window.QUIZ_PAPERS` 追加试卷对象，并在 `quiz/index.html` 中引入即可。
- `guides/` — **零基础速通讲义库**（卡片式公式速查 + 解题流水线 + 折叠例题 + 避坑清单）
  - 默认内置 `guides/data/demo_guides.js`（4 篇通用示例讲义）。
  - 扩展自己的讲义：编辑 `guides/data/demo_guides.js` 或新建数据文件向 `window.STUDY_GUIDES` 追加条目。
- `tutor/` — **防剧透 HTML 答案页与自定义 PDF 资料**
  - 默认内置 `tutor/demo_solution.html`（折叠式逐题解答示例页）。
  - 如需挂载个人 PDF 讲义或历年真题，将 `.pdf` 文件放入 `tutor/` 或 `exams/` 后，在 `public/index.html` 的 `RESOURCES` 数组中配置 `file` 与 `ansFile` 即可（`.gitignore` 默认忽略 `*.pdf`，防止误传私人或有版权的资料到公开仓库）。
