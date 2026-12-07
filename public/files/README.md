# 本地资料与真题目录

如需在页面内置 PDF 阅览器中一键打开本地讲义或试卷，只需：

1. 将你的 PDF 放入 `public/files/tutor/` 或 `public/files/exams/`（建议使用英文文件名）；
2. 在 `public/index.html` 的 `RESOURCES` 数组中增加对应条目，填写 `file`（原卷）与可选的 `ansFile`（参考答案，支持弹窗内一键切换原卷/答案）。

> 本仓库默认不打包校内非公开辅导资料；真题条目已直接链接至开源项目 [JNSEC-OpenSource-Community/JNU-EXAM](https://github.com/JNSEC-OpenSource-Community/JNU-EXAM)。
