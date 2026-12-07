// Study Plan Online v2.0 — 零基础速通讲义库示例数据（通用公开知识，无任何校内私密链接）
window.STUDY_GUIDES = window.STUDY_GUIDES || [];

window.STUDY_GUIDES.push(
  {
    id: 'g_demo_math',
    subject: 'math',
    subjectLabel: '高等数学',
    days: ['Day 1', 'Day 2', 'Day 5'],
    title: '高等数学核心速查：等价无穷小 · 洛必达法则 · 分部积分',
    subtitle: '通用高数复习讲义示例——按「直觉理解 → 公式速查卡 → 标准步骤 → 折叠例题 → 避坑」五段式组织',
    intuition: '求极限时，先直接代入：算出有限数就结束了；若出现 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$、$1^\\infty$ 等<strong>未定式</strong>，按「乘除换等价无穷小 → $1^\\infty$ 套第二重要极限 → 简单分式用洛必达 → 高阶相减用泰勒」的顺序逐层化简即可。',
    cheatsheet: [
      {
        label: '必背等价无穷小（当 $x \\to 0$ 时）',
        content: '1. $\\sin x \\sim x$，&nbsp;$\\tan x \\sim x$，&nbsp;$\\arcsin x \\sim x$，&nbsp;$\\arctan x \\sim x$<br>'
          + '2. $1 - \\cos x \\sim \\frac{1}{2}x^2$<br>'
          + '3. $\\mathrm{e}^x - 1 \\sim x$，&nbsp;$\\ln(1 + x) \\sim x$<br>'
          + '4. $(1 + x)^\\alpha - 1 \\sim \\alpha x$（特例：$\\sqrt{1+x}-1 \\sim \\frac{1}{2}x$）<br>'
          + '<strong>铁律</strong>：只能在<strong>乘除因子</strong>中替换，加减号两边严禁随意替换！'
      },
      {
        label: '两个重要极限 & $1^\\infty$ 秒杀模板',
        content: '1. $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$<br>'
          + '2. $\\displaystyle\\lim_{x \\to 0} (1 + x)^{\\frac{1}{x}} = \\mathrm{e}$，&nbsp;$\\displaystyle\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = \\mathrm{e}$<br>'
          + '<strong>$1^\\infty$ 模板</strong>：$$\\lim (1 + \\alpha)^\\beta = \\mathrm{e}^{\\lim \\alpha \\cdot \\beta}$$'
          + '其中 $\\alpha = \\text{底数} - 1 \\to 0$，$\\beta \\to \\infty$。'
      }
    ],
    workflow: [
      '<strong>第 1 步 · 先代入定型</strong>：确认属于哪类未定式，切忌未定型就直接套洛必达。',
      '<strong>第 2 步 · 提非零因子 + 乘除等价替换</strong>：能先算出的非零极限因子直接提出，大幅减小求导工作量。',
      '<strong>第 3 步 · 积分先看对称性</strong>：对称区间 $[-a, a]$ 上的定积分先拆奇偶函数，「奇零偶倍」。'
    ],
    examples: [
      {
        q: '计算 $\\displaystyle \\lim_{x \\to 0} \\dfrac{\\mathrm{e}^x - 1 - x}{x \\sin x}$',
        steps: [
          '代入 $x = 0$ 为 $\\frac{0}{0}$ 型未定式。',
          '分母是乘积因子，先等价替换：$\\sin x \\sim x \\implies x\\sin x \\sim x^2$（分子是减法不能替换）。',
          '用一次洛必达法则：$\\lim_{x \\to 0} \\frac{\\mathrm{e}^x - 1}{2x} = \\lim_{x \\to 0} \\frac{x}{2x} = \\frac{1}{2}$。'
        ],
        ans: '$\\dfrac{1}{2}$'
      }
    ],
    pitfalls: [
      '<strong>加减法误用等价无穷小</strong>：例如 $\\frac{\\tan x - \\sin x}{x^3}$ 直接换 $x - x = 0$ 会彻底算错，应先提取 $\\tan x(1 - \\cos x)$。',
      '<strong>不定积分漏写常数 $+ C$</strong>：每道不定积分收尾务必检查 $+ C$。'
    ],
    links: [
      { label: '高数示例互动刷题卷', url: '../quiz/index.html?paper=demo_math', kind: 'pdf' },
      { label: '折叠参考解答示例页', url: '../tutor/demo_solution.html', kind: 'pdf' }
    ]
  },

  {
    id: 'g_demo_lin',
    subject: 'lin',
    subjectLabel: '线性代数',
    days: ['Day 3', 'Day 6'],
    title: '线性代数核心速查：初等行变换 · 方程组通解 · 实对称矩阵正交对角化',
    subtitle: '通用线代复习讲义示例——一招行最简形打通求逆、求秩、方程组与极大无关组',
    intuition: '线性代数的大部分计算本质上都是<strong>初等行变换</strong>：给增广矩阵 $(A \\mid E)$ 做行变换变成 $(E \\mid A^{-1})$ 就能求逆；把增广矩阵 $(A \\mid b)$ 化成行最简形就能直接读出特解与基础解系。',
    cheatsheet: [
      {
        label: '线性方程组解的判定（克罗内克-卡佩利定理）',
        content: '设 $A$ 为 $m \\times n$ 矩阵，增广矩阵为 $\\bar{A} = (A \\mid b)$：<br>'
          + '• <strong>无解</strong> $\\iff r(A) < r(\\bar{A})$<br>'
          + '• <strong>唯一解</strong> $\\iff r(A) = r(\\bar{A}) = n$<br>'
          + '• <strong>无穷多解</strong> $\\iff r(A) = r(\\bar{A}) < n$（基础解系含 $n - r(A)$ 个向量）'
      },
      {
        label: '特征值两大必查验算公式',
        content: '算完矩阵 $A$ 的全部特征值 $\\lambda_1, \\dots, \\lambda_n$ 后，5 秒内必查：<br>'
          + '$$\\sum_{i=1}^{n} \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^{n} \\lambda_i = |A|$$'
      }
    ],
    workflow: [
      '<strong>解方程组 3 步</strong>：① 只做初等行变换化行最简形 → ② 标出主元列与自由变量 → ③ 自由变量全取 0 得特解，右侧清零后轮流取 1 得基础解系。',
      '<strong>实对称矩阵正交对角化</strong>：① 求特征值并验算迹 → ② 解 $(\\lambda_i E - A)x = 0$ → ③ 重根施密特正交化 + 全部单位化 → ④ 按与 $\\Lambda$ 一致的列序拼出 $Q$。'
    ],
    examples: [
      {
        q: '用矩阵初等行变换求 $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 7 \\end{pmatrix}$ 的逆矩阵。',
        steps: [
          '构造增广矩阵 $(A \\mid E) = \\left(\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 3 & 7 & 0 & 1 \\end{array}\\right)$。',
          '作 $r_2 - 3r_1$ 得 $\\left(\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 1 & -3 & 1 \\end{array}\\right)$。',
          '作 $r_1 - 2r_2$ 得 $\\left(\\begin{array}{cc|cc} 1 & 0 & 7 & -2 \\\\ 0 & 1 & -3 & 1 \\end{array}\\right)$，右侧即为 $A^{-1}$。'
        ],
        ans: '$A^{-1} = \\begin{pmatrix} 7 & -2 \\\\ -3 & 1 \\end{pmatrix}$'
      }
    ],
    pitfalls: [
      '<strong>混淆 $|kA|$ 与 $k|A|$</strong>：对 $n$ 阶方阵，$|kA| = k^n |A|$，每一行都要提出一个 $k$！',
      '<strong>求极大无关组时偷偷做了列变换</strong>：按列排矩阵后<strong>只能做初等行变换</strong>，绝不能交换列。'
    ],
    links: [
      { label: '线代示例互动刷题卷', url: '../quiz/index.html?paper=demo_lin', kind: 'pdf' }
    ]
  },

  {
    id: 'g_demo_c',
    subject: 'c',
    subjectLabel: 'C语言',
    days: ['Day 4', 'Day 7'],
    title: 'C 语言核心速查：sizeof / strlen · 短路求值 · 指针优先级 · 文件读写',
    subtitle: '通用 C 语言期末复习讲义示例——所有示例代码均经 GCC -std=c11 实测验证',
    intuition: 'C 语言笔试高频失分点大多集中在<strong>内存边界与求值规则</strong>：字符串隐藏的结尾 <code>\\0</code>、<code>&amp;&amp;</code>/<code>||</code> 短路导致副作用未执行、指针与 <code>++</code> 优先级、以及 <code>fopen</code> 模式对原文件的清空规则。',
    cheatsheet: [
      {
        label: 'sizeof vs strlen 与常用指针优先级',
        content: '• <code>sizeof</code> 是编译期运算符（算总字节数，含 <code>\\0</code>）；<code>strlen</code> 是库函数（运行期数到首个 <code>\\0</code> 为止，不含 <code>\\0</code>）。<br>'
          + '• <code>*p++</code> $\\equiv$ <code>*(p++)</code>：先取值，再移动指针；<br>'
          + '• <code>(*p)++</code>：先取值，再把指向内容加 1；<br>'
          + '• <code>++*p</code> $\\equiv$ <code>++(*p)</code>：先把指向内容加 1，再返回新值；<br>'
          + '• <code>*++p</code> $\\equiv$ <code>*(++p)</code>：先移动指针，再取新位置的值。'
      },
      {
        label: 'fopen 常见打开模式',
        content: '• <code>"r"</code>：只读，不存在返回 <code>NULL</code>；<br>'
          + '• <code>"w"</code>：只写，不存在新建，<strong>已存在会清空</strong>；<br>'
          + '• <code>"a"</code>：追加写，保留原内容从末尾接着写；<br>'
          + '• 循环读文件优先用 <code>while (fscanf(...) == N)</code> 或 <code>while (fgets(...) != NULL)</code>，避免 <code>!feof(fp)</code> 重复处理末行。'
      }
    ],
    workflow: [
      '<strong>读程序题</strong>：在草稿纸画「轮次 / 变量值 / 输出」追踪表，切忌纯靠脑算循环。',
      '<strong>程序填空题</strong>：先看上下文变量名与边界条件，填完用极小样例（如 <code>n = 2</code>）人肉走一遍。'
    ],
    examples: [
      {
        q: '写出下面程序的输出结果（短路求值 + <code>static</code> 局部变量）：<pre><code class="lang-c">#include &lt;stdio.h&gt;\nint f(int x) {\n    static int k = 1;\n    k += x;\n    return k;\n}\nint main(void) {\n    int a = 0, b = 1;\n    if (a &amp;&amp; ++b) b += 10;\n    int r1 = f(2);\n    int r2 = f(3);\n    printf("%d %d %d\\n", b, r1, r2);\n    return 0;\n}</code></pre>',
        steps: [
          '<code>a</code> 为 0 触发 <code>&amp;&amp;</code> 短路，<code>++b</code> 不执行，故 <code>b == 1</code>。',
          '<code>static int k = 1</code> 仅首次调用初始化：<code>f(2)</code> 得 <code>3</code>，<code>f(3)</code> 延续上次值加 3 得 <code>6</code>。',
          '分开赋值 <code>r1</code>、<code>r2</code> 确保求值顺序确定（避免同一 <code>printf</code> 实参求值顺序未指定问题）。'
        ],
        ans: '输出：<code>1 3 6</code>'
      }
    ],
    pitfalls: [
      '<strong>字符常量字面量类型</strong>：在 C 语言中 <code>\'A\'</code> 存入 <code>char</code> 变量占 1 字节，但字面量本身类型为 <code>int</code>（<code>sizeof(\'A\') == sizeof(int)</code>），不同于 C++。',
      '<strong>十六进制转义无位数上限</strong>：ISO C 中八进制转义最多 3 位，但十六进制转义 <code>\\x...</code> 会贪婪吞并后续所有连续合法十六进制字符。'
    ],
    links: [
      { label: 'C语言示例互动刷题卷', url: '../quiz/index.html?paper=demo_c', kind: 'pdf' }
    ]
  },

  {
    id: 'g_demo_sec',
    subject: 'sec',
    subjectLabel: '信安/CTF',
    days: ['Day 8', 'Day 10'],
    title: 'Web 安全与 CTF 入门速查：HTTP 协议 · 编码识别 · 安全开发防御基线',
    subtitle: '通用信息安全与 CTF 练习入门示例——配套公开靶场平台导航与防御思维清单',
    intuition: '学习 Web 安全与 CTF 的核心是理解<strong>「数据如何从用户输入流经解析器到达执行层」</strong>：看懂 HTTP 报文、掌握常见编解码特征，并始终从<strong>参数化查询、白名单校验、最小权限隔离</strong>等防御视角复盘每一个漏洞原理。',
    cheatsheet: [
      {
        label: '常见编码外观指纹（搭配 CyberChef）',
        content: '• <strong>Base64</strong>：大小写字母 + 数字 + <code>+/</code>，末尾常有 <code>=</code>，长度为 4 的倍数；<br>'
          + '• <strong>Base32</strong>：仅含大写 <code>A–Z</code> 与数字 <code>2–7</code>；<br>'
          + '• <strong>Hex (Base16)</strong>：仅含 <code>0–9</code> 与 <code>a–f</code>，长度为偶数；<br>'
          + '• <strong>ROT13</strong>：英文字母循环位移 13 位（如 <code>synt{uryyb}</code> $\\leftrightarrow$ <code>flag{hello}</code>）。'
      },
      {
        label: 'Web 安全防御四大铁律',
        content: '1. <strong>防 SQL 注入</strong>：始终使用预编译参数化查询（PDO / Prepared Statements），禁止字符串拼接 SQL。<br>'
          + '2. <strong>防命令注入</strong>：尽量用语言原生库替代系统命令；必须调用外部进程时传参数数组（<code>shell=False</code>）并做严格白名单。<br>'
          + '3. <strong>防 XSS</strong>：按输出上下文做 HTML 实体转义并配合严格 CSP 响应头。<br>'
          + '4. <strong>本地实验安全</strong>：Docker 靶场端口绑定 <code>127.0.0.1</code>，练完立刻 <code>docker compose down</code>。'
      }
    ],
    workflow: [
      '<strong>第 1 步 · 抓包观察</strong>：使用浏览器 F12 Network 面板查看请求头、响应头、Cookie 与 JSON 载荷。',
      '<strong>第 2 步 · 合法靶场练习</strong>：仅在公开授权的 CTF 题库（BUUCTF / NSSCTF / CTFHub）或本地隔离 Docker 容器（Vulhub）中实验。',
      '<strong>第 3 步 · 复盘修补方案</strong>：每做完一道题，顺手写下“如果我是开发者该如何从根源修复”。'
    ],
    examples: [
      {
        q: '将三层套娃密文 <code>NzM3OTZlNzQ3Yjc1NzI3OTc5NjI3ZA==</code> 逐步还原为明文。',
        steps: [
          '第 1 层（Base64）：长度 32 且以 <code>==</code> 结尾，做 Base64 解码得 <code>73796e747b75727979627d</code>。',
          '第 2 层（Hex）：全为 <code>0-9a-f</code> 偶数长度，做 Hex 解码得 <code>synt{uryyb}</code>。',
          '第 3 层（ROT13）：大括号结构吻合 <code>flag{...}</code>，做 ROT13 解码得 <code>flag{hello}</code>。'
        ],
        ans: '<code>flag{hello}</code>'
      }
    ],
    pitfalls: [
      '<strong>把本地脆弱容器暴露到 <code>0.0.0.0</code></strong>：启动测试靶场务必写成 <code>127.0.0.1:8080:80</code> 仅限本机访问。',
      '<strong>只靠黑名单删关键字做防御</strong>：安全防护应始终基于白名单格式校验与结构化接口（参数化/无 Shell 进程调用）。'
    ],
    links: [
      { label: 'CyberChef 在线编解码', url: 'https://gchq.github.io/CyberChef/', kind: 'ctf' },
      { label: 'BUUCTF 公开题库', url: 'https://buuoj.cn/challenges', kind: 'ctf' },
      { label: 'NSSCTF 公开题库', url: 'https://www.nssctf.cn/problem', kind: 'ctf' },
      { label: 'Vulhub 开源靶场库', url: 'https://github.com/vulhub/vulhub', kind: 'ctf' }
    ]
  }
);
