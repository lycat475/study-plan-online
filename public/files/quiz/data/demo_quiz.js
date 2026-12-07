// Study Plan Online v2.0 — 开源互动刷题台示例题库（完全原创教材级基础例题，不含任何校内真题）
// 演示全部 5 种题型：choice（单选）、judge（判断）、fill（自动判分填空）、self（公式/矩阵自判）、essay（大题自判）
window.QUIZ_PAPERS = window.QUIZ_PAPERS || [];
window.QUIZ_BIG_APPEND = window.QUIZ_BIG_APPEND || {};

window.QUIZ_PAPERS.push({
  id: 'demo_math',
  subject: 'math',
  subjectLabel: '高等数学',
  kind: 'tutor',
  title: '高等数学 · 极限、导数与积分示例卷',
  short: '高数基础示例',
  questions: [
    {
      id: 'dm_1',
      num: '1',
      type: 'choice',
      section: '一、选填题（自动判分）',
      stem: '当 $x \\to 0$ 时，下列函数中与 $x$ 为等价无穷小的是（ ）。',
      options: [
        { key: 'A', text: '$1 - \\cos x$' },
        { key: 'B', text: '$\\ln(1 + x)$' },
        { key: 'C', text: '$\\mathrm{e}^{2x} - 1$' },
        { key: 'D', text: '$\\sqrt{1 + x} - 1$' }
      ],
      answer: 'B',
      accept: [],
      explain: '当 $x \\to 0$ 时：$1 - \\cos x \\sim \\frac{1}{2}x^2$；$\\ln(1 + x) \\sim x$；$\\mathrm{e}^{2x} - 1 \\sim 2x$；$\\sqrt{1 + x} - 1 \\sim \\frac{1}{2}x$。故选 B。'
    },
    {
      id: 'dm_2',
      num: '2',
      type: 'choice',
      section: '一、选填题（自动判分）',
      stem: '定积分 $\\displaystyle \\int_{-1}^{1} \\left(x^3 \\cos x + 3x^2\\right)\\mathrm{d}x$ 的值等于（ ）。',
      options: [
        { key: 'A', text: '$0$' },
        { key: 'B', text: '$1$' },
        { key: 'C', text: '$2$' },
        { key: 'D', text: '$3$' }
      ],
      answer: 'C',
      accept: [],
      explain: '区间 $[-1, 1]$ 关于原点对称：$x^3 \\cos x$ 为奇函数，积分为 $0$；$3x^2$ 为偶函数，原式 $= 2\\int_0^1 3x^2\\,\\mathrm{d}x = 2\\big[x^3\\big]_0^1 = 2$。故选 C。'
    },
    {
      id: 'dm_3',
      num: '3',
      type: 'fill',
      section: '一、选填题（自动判分）',
      stem: '极限 $\\displaystyle \\lim_{x \\to 0} \\dfrac{\\mathrm{e}^x - 1 - x}{x^2} = \\underline{\\qquad}$。',
      options: [],
      answer: '$\\dfrac{1}{2}$',
      accept: ['1/2', '0.5'],
      explain: '属 $\\frac{0}{0}$ 型，使用洛必达法则得 $\\lim_{x \\to 0} \\frac{\\mathrm{e}^x - 1}{2x} = \\lim_{x \\to 0} \\frac{x}{2x} = \\frac{1}{2}$。'
    },
    {
      id: 'dm_4',
      num: '4',
      type: 'self',
      section: '一、选填题（自动判分）',
      stem: '求不定积分 $\\displaystyle \\int x \\mathrm{e}^x\\,\\mathrm{d}x = \\underline{\\qquad}$。',
      options: [],
      answer: '$(x - 1)\\mathrm{e}^x + C$',
      accept: [],
      explain: '分部积分：$\\int x\\,\\mathrm{d}(\\mathrm{e}^x) = x\\mathrm{e}^x - \\int \\mathrm{e}^x\\,\\mathrm{d}x = (x - 1)\\mathrm{e}^x + C$。'
    }
  ]
});

window.QUIZ_BIG_APPEND.demo_math = [
  {
    id: 'big_dm_1',
    num: '大题 1',
    type: 'essay',
    section: '二、计算与证明大题（自判）',
    stem: '计算极限 $\\displaystyle \\lim_{x \\to 0} \\dfrac{\\tan x - \\sin x}{x^3}$。',
    answer: '$\\dfrac{1}{2}$',
    explain: '<ol><li>提取公因子化减法为乘积：$\\tan x - \\sin x = \\tan x(1 - \\cos x)$。</li><li>当 $x \\to 0$ 时，乘积因子满足 $\\tan x \\sim x$，$1 - \\cos x \\sim \\frac{1}{2}x^2$。</li><li>故原式 $= \\lim_{x \\to 0} \\dfrac{x \\cdot \\frac{1}{2}x^2}{x^3} = \\dfrac{1}{2}$。</li></ol>'
  },
  {
    id: 'big_dm_2',
    num: '大题 2',
    type: 'essay',
    section: '二、计算与证明大题（自判）',
    stem: '求幂级数 $\\displaystyle \\sum_{n=1}^{\\infty} \\dfrac{x^n}{n}$ 的收敛域与和函数 $S(x)$。',
    answer: '收敛域为 $[-1, 1)$；和函数 $S(x) = -\\ln(1 - x)\\ (x \\in [-1, 1))$',
    explain: '<ol><li>收敛半径：$\\rho = \\lim_{n \\to \\infty} \\frac{1/(n+1)}{1/n} = 1 \\implies R = 1$，收敛区间 $(-1, 1)$。</li><li>检验端点：$x = 1$ 为调和级数 $\\sum \\frac{1}{n}$ 发散；$x = -1$ 为交错调和级数 $\\sum \\frac{(-1)^n}{n}$，由莱布尼茨判别法收敛。故收敛域为 $[-1, 1)$。</li><li>在 $(-1, 1)$ 内逐项求导得 $S\'(x) = \\sum_{n=1}^{\\infty} x^{n-1} = \\frac{1}{1 - x}$。</li><li>结合 $S(0) = 0$，积分得 $S(x) = \\int_0^x \\frac{1}{1 - t}\\,\\mathrm{d}t = -\\ln(1 - x)$；由连续性在端点 $x = -1$ 处亦成立。</li></ol>'
  }
];

window.QUIZ_PAPERS.push({
  id: 'demo_lin',
  subject: 'lin',
  subjectLabel: '线性代数',
  kind: 'tutor',
  title: '线性代数 · 矩阵、方程组与特征值示例卷',
  short: '线代基础示例',
  questions: [
    {
      id: 'dl_1',
      num: '1',
      type: 'choice',
      section: '一、选填题（自动判分）',
      stem: '设 $A$ 为 $3$ 阶方阵且 $|A| = 2$，则 $|2A|$ 的值为（ ）。',
      options: [
        { key: 'A', text: '$4$' },
        { key: 'B', text: '$8$' },
        { key: 'C', text: '$16$' },
        { key: 'D', text: '$32$' }
      ],
      answer: 'C',
      accept: [],
      explain: '对 $n$ 阶方阵有 $|kA| = k^n |A|$，本题 $n = 3$，故 $|2A| = 2^3 |A| = 8 \\times 2 = 16$。故选 C。'
    },
    {
      id: 'dl_2',
      num: '2',
      type: 'fill',
      section: '一、选填题（自动判分）',
      stem: '矩阵 $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & a \\end{pmatrix}$ 不可逆，则常数 $a = \\underline{\\qquad}$。',
      options: [],
      answer: '$6$',
      accept: ['6'],
      explain: '方阵不可逆当且仅当行列式为 $0$：$|A| = a - 6 = 0 \\implies a = 6$。'
    },
    {
      id: 'dl_3',
      num: '3',
      type: 'self',
      section: '一、选填题（自动判分）',
      stem: '求二阶矩阵 $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$ 的逆矩阵 $A^{-1} = \\underline{\\qquad}$。',
      options: [],
      answer: '$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$',
      accept: [],
      explain: '$|A| = 2 \\times 3 - 1 \\times 5 = 1$，由二阶伴随口诀「主对角线互换，副对角线变号」得 $A^{-1} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$。'
    }
  ]
});

window.QUIZ_BIG_APPEND.demo_lin = [
  {
    id: 'big_dl_1',
    num: '大题 1',
    type: 'essay',
    section: '二、解答大题（自判）',
    stem: '求齐次线性方程组 $\\begin{cases} x_1 + 2x_2 - x_3 = 0 \\\\ 2x_1 + 4x_2 + x_3 = 0 \\end{cases}$ 的基础解系与通解。',
    answer: '基础解系 $\\xi = (-2, 1, 0)^T$；通解 $x = k(-2, 1, 0)^T\\ (k \\in \\mathbb{R})$',
    explain: '<ol><li>对系数矩阵作初等行变换化为行最简形：$$\\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 4 & 1 \\end{pmatrix} \\xrightarrow{r_2 - 2r_1} \\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 0 & 3 \\end{pmatrix} \\xrightarrow{\\substack{r_2 / 3 \\\\ r_1 + r_2}} \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}.$$</li><li>矩阵秩 $r(A) = 2$，未知量个数 $n = 3$，基础解系含 $3 - 2 = 1$ 个向量。</li><li>同解方程组为 $x_1 = -2x_2,\\ x_3 = 0$，令自由变量 $x_2 = 1$ 得基础解系 $\\xi = (-2, 1, 0)^T$，通解为 $x = k(-2, 1, 0)^T\\ (k \\in \\mathbb{R})$。</li></ol>'
  },
  {
    id: 'big_dl_2',
    num: '大题 2',
    type: 'essay',
    section: '二、解答大题（自判）',
    stem: '求实对称矩阵 $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ 的特征值，并求正交矩阵 $Q$ 使得 $Q^T A Q$ 为对角矩阵。',
    answer: '特征值 $\\lambda_1 = 3,\\ \\lambda_2 = 1$；$Q = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} \\\\[4pt] \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\end{pmatrix}$，$Q^T A Q = \\operatorname{diag}(3, 1)$',
    explain: '<ol><li>求特征值：$|\\lambda E - A| = (\\lambda - 2)^2 - 1 = (\\lambda - 3)(\\lambda - 1) = 0$，得 $\\lambda_1 = 3,\\ \\lambda_2 = 1$（迹验算 $3 + 1 = 2 + 2 = 4$）。</li><li>对 $\\lambda_1 = 3$：解 $(3E - A)x = 0$ 得 $\\xi_1 = (1, 1)^T$，单位化得 $q_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$。</li><li>对 $\\lambda_2 = 1$：解 $(E - A)x = 0$ 得 $\\xi_2 = (-1, 1)^T$，单位化得 $q_2 = \\frac{1}{\\sqrt{2}}(-1, 1)^T$。</li><li>令 $Q = (q_1, q_2)$，验证 $Q^T Q = E$ 且 $Q^T A Q = \\operatorname{diag}(3, 1)$。</li></ol>'
  }
];

window.QUIZ_PAPERS.push({
  id: 'demo_c',
  subject: 'c',
  subjectLabel: 'C语言',
  kind: 'tutor',
  title: 'C语言 · 语法细节、指针与编程示例卷',
  short: 'C语言基础示例',
  questions: [
    {
      id: 'dc_1',
      num: '1',
      type: 'choice',
      section: '一、选择与判断',
      stem: '执行下列代码后，输出结果是（ ）。<pre><code class="lang-c">#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void) {\n    char s[] = "ab\\0cd";\n    printf("%zu %zu\\n", sizeof(s), strlen(s));\n    return 0;\n}</code></pre>',
      options: [
        { key: 'A', text: '<code>5 2</code>' },
        { key: 'B', text: '<code>6 2</code>' },
        { key: 'C', text: '<code>6 5</code>' },
        { key: 'D', text: '<code>5 4</code>' }
      ],
      answer: 'B',
      accept: [],
      explain: '数组 <code>s</code> 包含 <code>\'a\',\'b\',\'\\0\',\'c\',\'d\',\'\\0\'</code> 共 6 字节，故 <code>sizeof(s) == 6</code>；<code>strlen(s)</code> 遇到第一个 <code>\'\\0\'</code> 即停，返回 <code>2</code>。故选 B。'
    },
    {
      id: 'dc_2',
      num: '2',
      type: 'choice',
      section: '一、选择与判断',
      stem: '若已有声明 <code>int a = 0, b = 1;</code>，执行 <code>if (a &amp;&amp; ++b) b += 5;</code> 后，<code>b</code> 的值为（ ）。',
      options: [
        { key: 'A', text: '<code>1</code>' },
        { key: 'B', text: '<code>2</code>' },
        { key: 'C', text: '<code>6</code>' },
        { key: 'D', text: '<code>7</code>' }
      ],
      answer: 'A',
      accept: [],
      explain: '逻辑与 <code>&amp;&amp;</code> 具有短路求值特性：左操作数 <code>a</code> 为 0（假）时，右操作数 <code>++b</code> 不会执行，因此 <code>b</code> 仍为 <code>1</code>。故选 A。'
    },
    {
      id: 'dc_3',
      num: '3',
      type: 'judge',
      section: '一、选择与判断',
      stem: '在 C 语言中，使用 <code>fopen("note.txt", "w")</code> 打开一个已存在的文件时，原有文件内容会被清空。',
      options: [],
      answer: 'T',
      accept: [],
      explain: '<code>"w"</code> 模式以只写方式打开文件：若文件不存在则创建，若已存在则将长度截断为 0（清空原内容）；追加写入需使用 <code>"a"</code>。'
    },
    {
      id: 'dc_4',
      num: '4',
      type: 'fill',
      section: '二、程序填空',
      stem: '补全下方函数空缺处，使函数返回数组 <code>a</code>（长度 <code>n &gt; 0</code>）中的最大值：<pre><code class="lang-c">int max_of(const int a[], int n) {\n    int mx = a[0];\n    for (int i = 1; i &lt; n; i++) {\n        if ( /* 空缺处 */ ) mx = a[i];\n    }\n    return mx;\n}</code></pre>',
      options: [],
      answer: '<code>a[i] &gt; mx</code>',
      accept: ['a[i]>mx', 'mx<a[i]', 'a[i]>=mx', 'mx<=a[i]'],
      explain: '当当前元素 <code>a[i]</code> 大于已记录的最大值 <code>mx</code> 时更新 <code>mx</code>。'
    }
  ]
});

window.QUIZ_BIG_APPEND.demo_c = [
  {
    id: 'big_dc_1',
    num: '编程大题 1',
    type: 'essay',
    section: '三、编程大题（自判）',
    stem: '编写一个 C 程序：从标准输入读取一个正整数 $n$（$1 \\le n \\le 100$）及随后 $n$ 个整数，将其逆序输出（相邻数字用单个空格分隔，行末换行）。',
    answer: '读入数组后从下标 <code>n - 1</code> 递减至 <code>0</code> 输出，控制分隔空格即可',
    explain: '<p>参考实现（GCC <code>-std=c11 -Wall -Wextra</code> 零警告通过）：</p><pre><code class="lang-c">#include &lt;stdio.h&gt;\n\nint main(void) {\n    int n, a[100];\n    if (scanf("%d", &amp;n) != 1 || n &lt; 1 || n &gt; 100) return 1;\n    for (int i = 0; i &lt; n; i++) {\n        scanf("%d", &amp;a[i]);\n    }\n    for (int i = n - 1; i &gt;= 0; i--) {\n        if (i &lt; n - 1) putchar(\' \');\n        printf("%d", a[i]);\n    }\n    putchar(\'\\n\');\n    return 0;\n}</code></pre><p>要点：先检查输入范围防数组越界，再通过 <code>i &lt; n - 1</code> 避免行尾多出多余空格。</p>'
  }
];

window.QUIZ_PAPERS.push({
  id: 'demo_eng',
  subject: 'eng',
  subjectLabel: '大学英语',
  kind: 'tutor',
  title: '大学英语 · 词汇与短篇阅读示例卷',
  short: '英语阅读示例',
  passages: {
    p1: {
      title: 'Reading Passage · Active Recall in Exam Preparation',
      body: '<p>Many university students spend hours re-reading textbooks and highlighting key lines before final exams. While this feels productive, cognitive science studies consistently show that passive review creates an illusion of mastery rather than durable memory.</p><p>By contrast, <strong>active recall</strong>—testing yourself on concepts before checking the answer—forces the brain to reconstruct knowledge paths. Even when a student initially fails to solve a problem, attempting it first and then reviewing the worked solution leads to significantly better retention than reading the answer directly.</p>'
    }
  },
  questions: [
    {
      id: 'de_1',
      num: '1',
      type: 'choice',
      section: '一、短篇阅读理解',
      passageId: 'p1',
      stem: 'According to the passage, what is the main drawback of passive re-reading?',
      options: [
        { key: 'A', text: 'It takes less time than taking practice tests.' },
        { key: 'B', text: 'It creates a false sense of mastery without building lasting memory.' },
        { key: 'C', text: 'It requires specialized textbooks and software.' },
        { key: 'D', text: 'It is only useful for mathematics courses.' }
      ],
      answer: 'B',
      accept: [],
      explain: '第一段指出 passive review creates an illusion of mastery rather than durable memory，与 B 项同义改写完全吻合。故选 B。'
    },
    {
      id: 'de_2',
      num: '2',
      type: 'choice',
      section: '一、短篇阅读理解',
      passageId: 'p1',
      stem: 'Why does attempting a problem before checking the solution help learning?',
      options: [
        { key: 'A', text: 'It eliminates the need to review mistakes afterward.' },
        { key: 'B', text: 'It guarantees a perfect score on the first try.' },
        { key: 'C', text: 'It actively engages the brain to reconstruct knowledge and improves retention.' },
        { key: 'D', text: 'It replaces the need for textbooks entirely.' }
      ],
      answer: 'C',
      accept: [],
      explain: '第二段说明 active recall forces the brain to reconstruct knowledge paths 并显著提升记忆保持（significantly better retention）。故选 C。'
    },
    {
      id: 'de_3',
      num: '3',
      type: 'choice',
      section: '二、词汇与语法',
      stem: 'The updated study schedule is expected to ______ improve students\' preparation efficiency.',
      options: [
        { key: 'A', text: 'dramatic' },
        { key: 'B', text: 'dramatically' },
        { key: 'C', text: 'drama' },
        { key: 'D', text: 'dramatize' }
      ],
      answer: 'B',
      accept: [],
      explain: '空处修饰动词原形 <code>improve</code>，需要副词 <code>dramatically</code>。故选 B。'
    },
    {
      id: 'de_4',
      num: '4',
      type: 'choice',
      section: '二、词汇与语法',
      stem: 'Only by practicing consistently every day ______ build solid problem-solving skills.',
      options: [
        { key: 'A', text: 'we can' },
        { key: 'B', text: 'can we' },
        { key: 'C', text: 'we could' },
        { key: 'D', text: 'did we' }
      ],
      answer: 'B',
      accept: [],
      explain: '<code>Only + 状语（by practicing...）</code> 位于句首时，主句需部分倒装，将情态动词 <code>can</code> 提前至主语 <code>we</code> 之前。故选 B。'
    }
  ]
});
