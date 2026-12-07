// Cloudflare Pages Worker (示例模板): KV 云端同步 + 服务端口令鉴权（基于 AES-256-GCM 认证标签校验）
// 使用方法：
// 1. 将本文件复制为 public/_worker.js（已在 .gitignore 中忽略，切勿将真实密文提交至公开仓库）
// 2. 用 PBKDF2 + AES-256-GCM 生成你的密文，替换下方 EXAM_VAULT 中的占位符
// 3. 在 Cloudflare Pages 项目设置中绑定名为 STUDY_KV 的 KV Namespace

const KV_STATE_KEY = 'state_v1';
const MAX_BODY_BYTES = 65536;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

// 与前端共享的 AES-256-GCM 密文：仅持有正确 256-bit 派生密钥的请求才能通过 GCM 完整性认证
const EXAM_VAULT = {
  iv: 'REPLACE_WITH_YOUR_BASE64_IV',
  ct: 'REPLACE_WITH_YOUR_BASE64_AES_GCM_CIPHERTEXT'
};

function b64ToBytes(b64) {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
}

let cachedVault = null;
function getVaultBytes() {
  if (cachedVault) return cachedVault;
  if (!EXAM_VAULT.iv || !EXAM_VAULT.ct || EXAM_VAULT.iv.startsWith('REPLACE_') || EXAM_VAULT.ct.startsWith('REPLACE_')) {
    return null; // 未配置时默认拒绝写入（Fail-Closed）
  }
  try {
    const iv = b64ToBytes(EXAM_VAULT.iv);
    const ct = b64ToBytes(EXAM_VAULT.ct);
    if (iv.length !== 12 || ct.length < 16) return null;
    cachedVault = { iv, ct };
    return cachedVault;
  } catch (e) {
    return null;
  }
}

async function verifyAuthHeader(authHeader) {
  const vault = getVaultBytes();
  if (!vault) return false;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token || token.length > 128) return false;
  try {
    const rawKey = b64ToBytes(token);
    if (rawKey.length !== 32) return false;
    const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['decrypt']);
    await crypto.subtle.decrypt({ name: 'AES-GCM', iv: vault.iv }, key, vault.ct);
    return true;
  } catch (e) {
    return false;
  }
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function createEmptyState() {
  return { checkedTasks: {}, checkedClub: {}, notes: {} };
}

function sanitizeState(raw) {
  if (!isPlainObject(raw)) return null;
  const out = createEmptyState();
  const keys = ['checkedTasks', 'checkedClub', 'notes'];
  if (!keys.some(k => Object.prototype.hasOwnProperty.call(raw, k))) return null;
  for (const k of keys) {
    if (Object.prototype.hasOwnProperty.call(raw, k) && !isPlainObject(raw[k])) return null;
  }

  const copyBools = (src, dst, re, maxEntries) => {
    if (!isPlainObject(src)) return;
    let count = 0;
    for (const [k, v] of Object.entries(src)) {
      if (count >= maxEntries) break;
      if (FORBIDDEN_KEYS.has(k) || !re.test(k)) continue;
      if (typeof v === 'boolean') {
        dst[k] = v;
        count++;
      }
    }
  };

  const copyStrings = (src, dst, re, maxEntries, maxLen) => {
    if (!isPlainObject(src)) return;
    let count = 0;
    for (const [k, v] of Object.entries(src)) {
      if (count >= maxEntries) break;
      if (FORBIDDEN_KEYS.has(k) || !re.test(k)) continue;
      if (typeof v === 'string') {
        dst[k] = v.slice(0, maxLen);
        count++;
      }
    }
  };

  copyBools(raw.checkedTasks, out.checkedTasks, /^\d{4}-\d{2}-\d{2}-\d{1,2}$/, 200);
  copyBools(raw.checkedClub, out.checkedClub, /^c\d{1,2}$/, 30);
  copyStrings(raw.notes, out.notes, /^\d{4}-\d{2}-\d{2}$/, 60, 10000);
  return out;
}

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow, noarchive'
    }
  });
}

function withSecurityHeaders(resp, pathname) {
  const headers = new Headers(resp.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');

  if (pathname.startsWith('/files/')) {
    headers.set('X-Frame-Options', 'SAMEORIGIN');
    headers.set('Content-Security-Policy', "frame-ancestors 'self'");
    if (pathname.startsWith('/files/quiz/') || pathname.startsWith('/files/guides/')) {
      headers.set('Cache-Control', 'no-cache');
    }
  } else if (pathname === '/' || pathname === '/index.html' || resp.status === 404) {
    headers.set('X-Frame-Options', 'DENY');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    headers.set(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; font-src 'self' https://cdn.jsdelivr.net data:; img-src 'self' data:; frame-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
    );
  }
  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers
  });
}

async function handleApiState(request, env) {
  if (!env || !env.STUDY_KV) {
    return jsonResp({ ok: false, error: 'kv_not_bound' }, 503);
  }

  if (request.method === 'GET') {
    const authed = await verifyAuthHeader(request.headers.get('Authorization'));
    const raw = await env.STUDY_KV.get(KV_STATE_KEY, 'json');
    const savedState = raw && raw.state ? sanitizeState(raw.state) : null;
    const stateOut = savedState || createEmptyState();
    // 未鉴权访客隐藏私密随手记内容
    if (!authed) {
      stateOut.notes = {};
    }
    return jsonResp({
      ok: true,
      authed,
      updatedAt: raw && raw.updatedAt ? raw.updatedAt : null,
      state: stateOut
    });
  }

  if (request.method === 'PUT') {
    const authed = await verifyAuthHeader(request.headers.get('Authorization'));
    if (!authed) {
      return jsonResp({ ok: false, error: 'unauthorized' }, 401);
    }
    const len = Number(request.headers.get('Content-Length') || 0);
    if (len > MAX_BODY_BYTES) {
      return jsonResp({ ok: false, error: 'payload_too_large' }, 413);
    }
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return jsonResp({ ok: false, error: 'payload_too_large' }, 413);
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return jsonResp({ ok: false, error: 'invalid_json' }, 400);
    }
    const clean = sanitizeState(parsed);
    if (!clean) {
      return jsonResp({ ok: false, error: 'invalid_schema' }, 400);
    }
    const updatedAt = new Date().toISOString();
    await env.STUDY_KV.put(KV_STATE_KEY, JSON.stringify({ updatedAt, state: clean }));
    return jsonResp({ ok: true, updatedAt });
  }

  return jsonResp({ ok: false, error: 'method_not_allowed' }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/state') {
      return handleApiState(request, env);
    }
    const resp = await env.ASSETS.fetch(request);
    return withSecurityHeaders(resp, url.pathname);
  }
};
