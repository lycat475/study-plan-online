// Study Plan Online v2.0 — 零依赖全量自动化测试与安全/脱敏门禁
// 运行方式：node tests/verify.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

let passed = 0;
let failed = 0;

function pass(msg) {
  passed++;
  console.log('  [PASS]', msg);
}
function fail(msg) {
  failed++;
  console.error('  [FAIL]', msg);
}
function assert(cond, msg) {
  if (cond) pass(msg);
  else fail(msg);
}

function walkFiles(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

console.log('\n=== 1. HTML / JS 语法与图标完整性校验 ===');
const htmlFiles = walkFiles(PUBLIC_DIR).filter(f => f.endsWith('.html'));
assert(htmlFiles.length >= 5, `检测到 ${htmlFiles.length} 个 HTML 页面`);

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  // Favicon & apple-touch-icon
  assert(html.includes('favicon.svg') && html.includes('apple-touch-icon'), `${rel} 包含 favicon.svg 与 apple-touch-icon`);
  // Inline script syntax check
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  let scriptOk = true;
  scripts.forEach((m, i) => {
    try {
      new vm.Script(m[1], { filename: `${rel}#script${i}` });
    } catch (e) {
      scriptOk = false;
      fail(`${rel}#script${i} 语法错误: ${e.message}`);
    }
  });
  if (scriptOk) pass(`${rel} 内联脚本语法检查通过 (${scripts.length} 段)`);
}

// Worker example syntax check (strip export default for vm.Script check)
const workerSrc = fs.readFileSync(path.join(PUBLIC_DIR, '_worker.example.js'), 'utf8');
try {
  new vm.Script(workerSrc.replace(/export\s+default\s+/, 'const __worker = '), { filename: '_worker.example.js' });
  pass('public/_worker.example.js 语法与结构校验通过');
} catch (e) {
  fail('public/_worker.example.js 语法错误: ' + e.message);
}
assert(
  workerSrc.includes('FORBIDDEN_KEYS') && workerSrc.includes('MAX_BODY_BYTES') && workerSrc.includes('REPLACE_'),
  'public/_worker.example.js 具备原型污染防护、请求体限流与未配置 Fail-Closed 守卫'
);

console.log('\n=== 2. 互动题库 Schema / 公式 / 一致性校验 ===');
const quizCtx = { window: { QUIZ_PAPERS: [], QUIZ_BIG_APPEND: {} } };
vm.createContext(quizCtx);
const demoQuizPath = path.join(PUBLIC_DIR, 'files/quiz/data/demo_quiz.js');
vm.runInContext(fs.readFileSync(demoQuizPath, 'utf8'), quizCtx, { filename: 'demo_quiz.js' });

const papers = quizCtx.window.QUIZ_PAPERS;
const bigMap = quizCtx.window.QUIZ_BIG_APPEND;
assert(papers.length >= 4, `示例题库包含 ${papers.length} 套试卷`);

const seenTypes = new Set();
let totalQ = 0;
let quizErrors = 0;
for (const p of papers) {
  const merged = [...p.questions, ...(bigMap[p.id] || [])];
  const ids = new Set();
  for (const q of merged) {
    totalQ++;
    seenTypes.add(q.type);
    if (ids.has(q.id)) { fail(`重复题号 ${p.id}::${q.id}`); quizErrors++; }
    ids.add(q.id);
    if (q.type === 'choice') {
      const keys = (q.options || []).map(o => o.key);
      if (!keys.includes(q.answer)) { fail(`选择题答案越界 ${p.id}::${q.id}`); quizErrors++; }
    }
    if (q.type === 'judge' && !['T', 'F'].includes(q.answer)) {
      fail(`判断题答案非法 ${p.id}::${q.id}`); quizErrors++;
    }
    for (const field of ['stem', 'answer', 'explain']) {
      const s = String(q[field] || '');
      if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(s)) { fail(`控制字符损坏 ${p.id}::${q.id}.${field}`); quizErrors++; }
      const noCode = s.replace(/<pre[\s\S]*?<\/pre>/gi, '').replace(/<code[\s\S]*?<\/code>/gi, '');
      const cleanMath = noCode.replace(/\\\$/g, '').replace(/\$\$/g, '');
      if (((cleanMath.match(/\$/g) || []).length) % 2 !== 0) { fail(`未闭合 $ 公式 ${p.id}::${q.id}.${field}`); quizErrors++; }
      const mathBlocks = [...noCode.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]+?)\$/g)];
      for (const mb of mathBlocks) {
        const expr = mb[1] !== undefined ? mb[1] : mb[2];
        if (/<[a-zA-Z]/.test(expr)) { fail(`公式内裸 <字母 ${p.id}::${q.id}.${field}: ${expr}`); quizErrors++; }
      }
    }
  }
}
assert(quizErrors === 0, `示例题库全部 ${totalQ} 题内容与公式校验通过`);
assert(
  ['choice', 'judge', 'fill', 'self', 'essay'].every(t => seenTypes.has(t)),
  `题库完整覆盖全部 5 种题型: ${[...seenTypes].join(', ')}`
);

console.log('\n=== 3. 速通讲义 Schema / 链接可达性校验 ===');
const guideCtx = { window: { STUDY_GUIDES: [] } };
vm.createContext(guideCtx);
const demoGuidesPath = path.join(PUBLIC_DIR, 'files/guides/data/demo_guides.js');
vm.runInContext(fs.readFileSync(demoGuidesPath, 'utf8'), guideCtx, { filename: 'demo_guides.js' });
const guides = guideCtx.window.STUDY_GUIDES;
assert(guides.length >= 4, `速通讲义库包含 ${guides.length} 篇示例讲义`);

let guideLinkErrors = 0;
for (const g of guides) {
  for (const lk of (g.links || [])) {
    if (/^https:\/\//i.test(lk.url)) continue;
    if (/^javascript:/i.test(lk.url)) { fail(`发现危险 javascript: 链接 ${g.id}`); guideLinkErrors++; continue; }
    const cleanRel = lk.url.split('?')[0].split('#')[0];
    const resolved = path.resolve(path.join(PUBLIC_DIR, 'files/guides'), cleanRel);
    if (!fs.existsSync(resolved)) { fail(`讲义断链 ${g.id} -> ${lk.url}`); guideLinkErrors++; }
  }
  const blob = JSON.stringify(g);
  const noCode = blob.replace(/<pre[\s\S]*?<\/pre>/gi, '').replace(/<code[\s\S]*?<\/code>/gi, '');
  const mathBlocks = [...noCode.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]+?)\$/g)];
  for (const mb of mathBlocks) {
    const expr = mb[1] !== undefined ? mb[1] : mb[2];
    if (/<[a-zA-Z]/.test(expr)) { fail(`讲义公式内裸 <字母 ${g.id}: ${expr}`); guideLinkErrors++; }
  }
}
assert(guideLinkErrors === 0, '全部讲义相对链接存在且公式无 HTML 吞字隐患');

console.log('\n=== 4. 安全与脱敏红线全仓扫描 ===');
const allRepoFiles = walkFiles(ROOT);
const forbiddenExt = /\.(pdf|mp3|dat|env)$/i;
const sensitivePatterns = [
  { name: '学校简称 JNU', re: /\bJNU\b|JNSEC/i },
  { name: '学校中文名', re: /暨南|暨大|番禺校区|石牌校区/ },
  { name: '个人域名', re: /plan\.lycat475\.com/i },
  { name: '真实 QQ 邮箱', re: /@qq\.com/i },
  { name: '真实加密考场密文', re: /NZ1JXnBfkS769rgNR3ej|65B22inAVSRV2mFG2vv7IA==/ },
  { name: '危险 javascript: 协议', re: /href\s*=\s*["']\s*javascript:/i }
];

let privacyViolations = 0;
for (const file of allRepoFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel === 'tests/verify.mjs') continue; // 跳过测试脚本自身的规则定义
  if (forbiddenExt.test(rel)) {
    fail(`禁止提交敏感/二进制文件: ${rel}`);
    privacyViolations++;
    continue;
  }
  if (rel === 'public/_worker.js') {
    fail('禁止提交真实 public/_worker.js（仅允许 _worker.example.js）');
    privacyViolations++;
    continue;
  }
  if (/\.(png|jpg|jpeg|gif|ico|woff2?)$/i.test(rel)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const rule of sensitivePatterns) {
    if (rule.re.test(text)) {
      fail(`隐私/安全红线命中 [${rule.name}] 于 ${rel}`);
      privacyViolations++;
    }
  }
}
assert(privacyViolations === 0, `全仓 ${allRepoFiles.length} 个文件零隐私泄露、零私密 PDF/密文`);

// Verify _headers security directives
const headersTxt = fs.readFileSync(path.join(PUBLIC_DIR, '_headers'), 'utf8');
assert(
  headersTxt.includes('Content-Security-Policy') &&
  headersTxt.includes('X-Frame-Options: DENY') &&
  headersTxt.includes('X-Content-Type-Options: nosniff') &&
  headersTxt.includes('Cache-Control: no-cache'),
  'public/_headers 包含完整 CSP、防点击劫持、防 MIME 嗅探与防缓存头'
);

console.log('\n=== 5. 本地静态服务器端到端路由冒烟测试 ===');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8'
};
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const target = path.resolve(PUBLIC_DIR, rel);
  if (!target.startsWith(PUBLIC_DIR) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const routes = [
  '/',
  '/index.html',
  '/404.html',
  '/favicon.svg',
  '/apple-touch-icon.png',
  '/files/quiz/index.html',
  '/files/quiz/data/demo_quiz.js',
  '/files/guides/index.html',
  '/files/guides/data/demo_guides.js',
  '/files/tutor/demo_solution.html'
];

try {
  for (const r of routes) {
    const resp = await fetch(`http://127.0.0.1:${port}${r}`);
    assert(resp.status === 200, `GET ${r} -> 200 OK`);
  }
} finally {
  server.close();
}

console.log(`\n========================================`);
console.log(`测试完成：${passed} PASSED, ${failed} FAILED`);
console.log(`========================================`);
if (failed > 0) process.exit(1);
