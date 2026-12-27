import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

process.loadEnvFile('.env');

const N8N_BASE_URL = (process.env.N8N_BASE_URL || '').replace(/\/+$/, '');
const N8N_API_KEY = process.env.N8N_API_KEY;

if (!N8N_BASE_URL || !N8N_API_KEY) {
  console.error('Konfigurasi n8n belum lengkap. Periksa file .env.');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Kredensial integrasi
// Disimpan di server, bukan di browser: data/integrations.json mode 0600.
// Frontend hanya pernah menerima status + hint yang sudah dimasking.
// ---------------------------------------------------------------------------
const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'integrations.json');

async function readStore() {
  try {
    return JSON.parse(await readFile(STORE_FILE, 'utf8'));
  } catch {
    return {};
  }
}

async function writeStore(store) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(STORE_FILE, JSON.stringify(store, null, 2), { mode: 0o600 });
}

function hint(value) {
  if (!value) return '';
  const tail = value.slice(-6);
  return `••••${tail}`;
}

async function jsonFetch(url, options = {}, timeoutMs = 15000) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text.slice(0, 200) };
  }
  return { ok: response.ok, status: response.status, body };
}

// ---------------------------------------------------------------------------
// Provider: satu-satunya tempat yang tahu bentuk kredensial tiap layanan.
// check() dipakai baik untuk "connect" pertama maupun "test" berikutnya.
// ---------------------------------------------------------------------------
const PROVIDERS = {
  telegram: {
    label: 'Telegram Bot',
    normalize(input, previous) {
      const token = (input.token || '').trim() || (previous && previous.token) || '';
      if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(token)) {
        throw new Error('Token bot tidak valid. Formatnya seperti 123456:ABC-DEF...');
      }
      return { token };
    },
    async check(creds) {
      const me = await jsonFetch(`https://api.telegram.org/bot${creds.token}/getMe`);
      if (!me.ok || !me.body.ok) {
        throw new Error(me.body.description || `Telegram menolak token (HTTP ${me.status})`);
      }
      const hook = await jsonFetch(
        `https://api.telegram.org/bot${creds.token}/getWebhookInfo`,
      );
      const info = (hook.body && hook.body.result) || {};
      const pending = info.pending_update_count ?? 0;
      const webhook = info.url ? 'webhook aktif' : 'webhook belum terdaftar';
      return {
        id: me.body.result.id,
        detail: `@${me.body.result.username} · ${webhook} · ${pending} pesan tertunda`,
        hint: hint(creds.token),
        extra: {
          username: me.body.result.username,
          webhookUrl: info.url || '',
          pendingUpdates: pending,
          lastTelegramError: info.last_error_message || '',
        },
      };
    },
  },
  aivokey: {
    label: 'AivoKey',
    normalize(input, previous) {
      const apiKey = (input.apiKey || '').trim() || (previous && previous.apiKey) || '';
      if (!apiKey) throw new Error('API key AivoKey kosong.');
      const baseUrl = ((input.baseUrl || '').trim() || (previous && previous.baseUrl) || 'https://api.aivokey.dev/v1')
        .replace(/\/+$/, '');
      if (!/^https?:\/\//.test(baseUrl)) throw new Error('Base URL harus dimulai http:// atau https://');
      const model = (input.model || '').trim() || (previous && previous.model) || 'deepseek-v4.1-flash';
      return { apiKey, baseUrl, model };
    },
    async check(creds) {
      const started = Date.now();
      const res = await jsonFetch(
        `${creds.baseUrl}/chat/completions`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${creds.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: creds.model,
            messages: [{ role: 'user', content: 'Balas satu kata: OK' }],
            max_tokens: 40,
          }),
        },
        60000,
      );
      if (!res.ok) {
        const message =
          (res.body && res.body.error && (res.body.error.message || res.body.error)) ||
          `HTTP ${res.status}`;
        throw new Error(String(message).slice(0, 200));
      }
      const choice = res.body && res.body.choices && res.body.choices[0];
      if (!choice) throw new Error('AivoKey membalas tanpa choices');
      const latency = Date.now() - started;
      return {
        detail: `${creds.model} · ${creds.baseUrl.replace(/^https?:\/\//, '')} · ${latency} ms · key ${hint(creds.apiKey)}`,
        hint: hint(creds.apiKey),
        extra: { model: creds.model, baseUrl: creds.baseUrl, latencyMs: latency },
      };
    },
  },
};

async function connect(id, input) {
  const provider = PROVIDERS[id];
  if (!provider) {
    const error = new Error('Integrasi tidak dikenal');
    error.statusCode = 404;
    throw error;
  }

  const store = await readStore();
  const creds = provider.normalize(input || {}, store[id]);

  const result = await provider.check(creds);
  store[id] = { ...creds, ...result.extra, lastCheckedAt: new Date().toISOString() };
  await writeStore(store);

  return {
    id,
    status: 'connected',
    connected: true,
    detail: result.detail,
    hint: result.hint,
    lastCheckedAt: store[id].lastCheckedAt,
    lastError: '',
  };
}

async function test(id) {
  const provider = PROVIDERS[id];
  const store = await readStore();
  if (!provider || !store[id]) {
    const error = new Error('Integrasi belum tersambung');
    error.statusCode = 409;
    throw error;
  }
  try {
    const result = await provider.check(store[id]);
    store[id] = { ...store[id], ...result.extra, lastCheckedAt: new Date().toISOString(), lastError: '' };
    await writeStore(store);
    return {
      id,
      status: 'connected',
      connected: true,
      detail: result.detail,
      hint: result.hint,
      lastCheckedAt: store[id].lastCheckedAt,
      lastError: '',
    };
  } catch (error) {
    store[id] = { ...store[id], lastCheckedAt: new Date().toISOString(), lastError: error.message };
    await writeStore(store);
    return {
      id,
      status: 'error',
      connected: false,
      detail: error.message,
      hint: hint(store[id].token || store[id].apiKey),
      lastCheckedAt: store[id].lastCheckedAt,
      lastError: error.message,
    };
  }
}

async function disconnect(id) {
  const store = await readStore();
  delete store[id];
  await writeStore(store);
  return { id, status: 'needs_setup', connected: false, detail: '', hint: '', lastCheckedAt: '', lastError: '' };
}

async function list() {
  const store = await readStore();
  const out = [];
  for (const id of Object.keys(PROVIDERS)) {
    const saved = store[id];
    if (!saved) {
      out.push({ id, status: 'needs_setup', connected: false, detail: '', hint: '', lastCheckedAt: '', lastError: '' });
      continue;
    }
    out.push({
      id,
      status: saved.lastError ? 'error' : 'connected',
      connected: !saved.lastError,
      detail: saved.lastError || '',
      hint: hint(saved.token || saved.apiKey),
      lastCheckedAt: saved.lastCheckedAt || '',
      lastError: saved.lastError || '',
      extra: {
        username: saved.username,
        webhookUrl: saved.webhookUrl,
        pendingUpdates: saved.pendingUpdates,
        model: saved.model,
        baseUrl: saved.baseUrl,
      },
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
const allowedOrigins = new Set(['http://localhost:5173', 'http://127.0.0.1:5173']);

function readBody(req, limit = 8192) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error('Body terlalu besar'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Body harus JSON'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function send(res, code, payload) {
  res.writeHead(code);
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.writeHead(204).end();
    return;
  }

  const url = new URL(req.url, 'http://127.0.0.1:3001');

  // --- Integrations -------------------------------------------------------
  const integrationMatch = url.pathname.match(/^\/api\/integrations\/([a-z0-9-]+)(?:\/(connect|test))?$/);

  if (url.pathname === '/api/integrations' && req.method === 'GET') {
    try {
      send(res, 200, { data: await list() });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (integrationMatch) {
    const [, id, action] = integrationMatch;

    if (!PROVIDERS[id]) {
      send(res, 404, { error: 'Integrasi tidak dikenal' });
      return;
    }

    try {
      if (req.method === 'POST' && action === 'connect') {
        send(res, 200, { data: await connect(id, await readBody(req)) });
        return;
      }
      if (req.method === 'POST' && action === 'test') {
        send(res, 200, { data: await test(id) });
        return;
      }
      if (req.method === 'DELETE' && !action) {
        send(res, 200, { data: await disconnect(id) });
        return;
      }
      send(res, 405, { error: 'Method not allowed' });
    } catch (error) {
      send(res, error.statusCode || 400, { error: error.message });
    }
    return;
  }

  // --- n8n proxy (tetap seperti semula, hanya GET) -------------------------
  if (req.method !== 'GET') {
    send(res, 405, { error: 'Method not allowed' });
    return;
  }

  if (url.pathname !== '/api/health' && url.pathname !== '/api/workflows') {
    send(res, 404, { error: 'Not found' });
    return;
  }

  const endpoint = url.pathname === '/api/health'
    ? '/api/v1/workflows?limit=1'
    : '/api/v1/workflows' + url.search;

  try {
    const response = await fetch(N8N_BASE_URL + endpoint, {
      headers: {
        'X-N8N-API-KEY': N8N_API_KEY,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(15000),
    });

    const body = await response.text();

    if (url.pathname === '/api/health') {
      send(res, response.ok ? 200 : response.status, {
        ok: response.ok,
        n8nStatus: response.status,
        message: response.ok
          ? 'Koneksi n8n berhasil'
          : 'Autentikasi atau koneksi n8n gagal',
      });
      return;
    }

    res.writeHead(response.status);
    res.end(body);
  } catch (error) {
    send(res, 502, {
      error: 'Tidak dapat menghubungi n8n',
      detail: error.name === 'TimeoutError' ? 'Request timeout' : 'Connection failed',
    });
  }
});

server.listen(3001, '127.0.0.1', () => {
  console.log('Dashboard backend berjalan di http://127.0.0.1:3001');
});
