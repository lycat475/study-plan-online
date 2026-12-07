// Cloudflare Pages Worker: KV 云端同步 + 服务端口令鉴权（基于 AES-256-GCM 认证标签校验）
const KV_STATE_KEY = 'state_v1';
const MAX_BODY_BYTES = 65536;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

// 与前端共享的考场密文，仅持有正确 256-bit 派生密钥的请求才能通过 GCM 完整性认证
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

const VAULT_IV = b64ToBytes(EXAM_VAULT.iv);
const VAULT_CT = b64ToBytes(EXAM_VAULT.ct);

async function verifyAuthHeader(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token || token.length > 128) return false;
  try {
    const rawKey = b64ToBytes(token);
    if (rawKey.length !== 32) return false;
    const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['decrypt']);
    await crypto.subtle.decrypt({ name: 'AES-GCM', iv: VAULT_IV }, key, VAULT_CT);
    return true;
  } catch (e) {
    return false;
  }
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function createEmptyState() {
  return { checkedTasks: {}, checkedBlogs: {}, blogUrls: {}, checkedClub: {}, notes: {} };
}

function sanitizeState(raw) {
  if (!isPlainObject(raw)) return null;
  const out = createEmptyState();
  const keys = ['checkedTasks', 'checkedBlogs', 'blogUrls', 'checkedClub', 'notes'];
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
  copyBools(raw.checkedBlogs, out.checkedBlogs, /^b\d{1,2}$/, 30);
  copyBools(raw.checkedClub, out.checkedClub, /^c\d{1,2}$/, 30);
  copyStrings(raw.blogUrls, out.blogUrls, /^b\d{1,2}$/, 30, 1000);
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/api/state') {
      if (!env.STUDY_KV) {
        return jsonResp({ ok: false, error: 'KV binding unavailable' }, 500);
      }

      if (request.method === 'GET') {
        const authed = await verifyAuthHeader(request.headers.get('Authorization'));
        const raw = await env.STUDY_KV.get(KV_STATE_KEY, { type: 'json' });
        const storedState = (raw && raw.state) ? (sanitizeState(raw.state) || createEmptyState()) : createEmptyState();
        const updatedAt = raw?.updatedAt || null;

        // 未鉴权访客仅可见打卡进度，不可见个人随手记与博客链接
        const visibleState = authed
          ? storedState
          : {
              checkedTasks: storedState.checkedTasks,
              checkedBlogs: storedState.checkedBlogs,
              checkedClub: storedState.checkedClub,
              blogUrls: {},
              notes: {}
            };

        return jsonResp({ ok: true, authed, updatedAt, state: visibleState });
      }

      if (request.method === 'PUT') {
        const authed = await verifyAuthHeader(request.headers.get('Authorization'));
        if (!authed) {
          return jsonResp({ ok: false, error: 'Unauthorized' }, 401);
        }

        const contentLen = Number(request.headers.get('Content-Length') || 0);
        if (contentLen > MAX_BODY_BYTES) {
          return jsonResp({ ok: false, error: 'Payload too large' }, 413);
        }

        const text = await request.text();
        if (text.length > MAX_BODY_BYTES) {
          return jsonResp({ ok: false, error: 'Payload too large' }, 413);
        }

        let parsed;
        try {
          parsed = JSON.parse(text);
        } catch (e) {
          return jsonResp({ ok: false, error: 'Invalid JSON' }, 400);
        }

        const clean = sanitizeState(parsed);
        if (!clean) {
          return jsonResp({ ok: false, error: 'Invalid state schema' }, 400);
        }

        const updatedAt = new Date().toISOString();
        await env.STUDY_KV.put(KV_STATE_KEY, JSON.stringify({ state: clean, updatedAt }));
        return jsonResp({ ok: true, updatedAt });
      }

      return jsonResp({ ok: false, error: 'Method not allowed' }, 405);
    }

    if (pathname.startsWith('/api/')) {
      return jsonResp({ ok: false, error: 'Not found' }, 404);
    }

    const assetResp = await env.ASSETS.fetch(request);
    return withSecurityHeaders(assetResp, pathname);
  }
};
