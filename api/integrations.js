// /api/integrations — status nyata dari Vercel, tanpa penyimpanan berkas
// (filesystem serverless read-only). Kredensial dibaca dari Environment
// Variables dan diuji langsung ke layanan aslinya, jadi status "connected"
// berarti benar-benar tersambung, bukan sekadar env terisi.
//
// GET     → daftar status telegram + aivokey
// POST    → 501 (tidak ada penyimpanan di Vercel; ubah env lalu redeploy)
// DELETE  → 501 (idem)

const TIMEOUT = 20000

async function jsonFetch(url, options = {}, timeoutMs = TIMEOUT) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) })
  const text = await response.text()
  let body
  try {
    body = JSON.parse(text)
  } catch {
    body = { raw: text.slice(0, 200) }
  }
  return { ok: response.ok, status: response.status, body }
}

const hint = (v) => (v ? `••••${v.slice(-6)}` : '')

async function telegramStatus() {
  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim()
  if (!token) {
    return { id: 'telegram', status: 'needs_setup', connected: false, detail: '', hint: '', lastError: '' }
  }
  try {
    const me = await jsonFetch(`https://api.telegram.org/bot${token}/getMe`)
    if (!me.ok || !me.body.ok) throw new Error(me.body.description || `Telegram HTTP ${me.status}`)
    const hook = await jsonFetch(`https://api.telegram.org/bot${token}/getWebhookInfo`)
    const info = (hook.body && hook.body.result) || {}
    const pending = info.pending_update_count ?? 0
    return {
      id: 'telegram',
      status: 'connected',
      connected: true,
      detail: `@${me.body.result.username} · ${info.url ? 'webhook aktif' : 'webhook belum terdaftar'} · ${pending} pesan tertunda`,
      hint: hint(token),
      lastCheckedAt: new Date().toISOString(),
      lastError: '',
      extra: { username: me.body.result.username, webhookUrl: info.url || '', pendingUpdates: pending },
    }
  } catch (error) {
    return {
      id: 'telegram',
      status: 'error',
      connected: false,
      detail: error.message.slice(0, 200),
      hint: hint(token),
      lastCheckedAt: new Date().toISOString(),
      lastError: error.message.slice(0, 200),
    }
  }
}

async function aivokeyStatus() {
  const apiKey = (process.env.AIVOKEY_API_KEY || '').trim()
  const baseUrl = (process.env.AIVOKEY_BASE_URL || 'https://api.aivokey.dev/v1').replace(/\/+$/, '')
  const model = process.env.AIVOKEY_MODEL || 'deepseek-v4.1-flash'
  if (!apiKey) {
    return { id: 'aivokey', status: 'needs_setup', connected: false, detail: '', hint: '', lastError: '' }
  }
  const started = Date.now()
  try {
    const res = await jsonFetch(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: 'Balas satu kata: OK' }], max_tokens: 40 }),
      },
      60000,
    )
    if (!res.ok) throw new Error((res.body && res.body.error && (res.body.error.message || res.body.error)) || `HTTP ${res.status}`)
    const latency = Date.now() - started
    return {
      id: 'aivokey',
      status: 'connected',
      connected: true,
      detail: `${model} · ${baseUrl.replace(/^https?:\/\//, '')} · ${latency} ms · key ${hint(apiKey)}`,
      hint: hint(apiKey),
      lastCheckedAt: new Date().toISOString(),
      lastError: '',
      extra: { model, baseUrl, latencyMs: latency },
    }
  } catch (error) {
    return {
      id: 'aivokey',
      status: 'error',
      connected: false,
      detail: String(error.message).slice(0, 200),
      hint: hint(apiKey),
      lastCheckedAt: new Date().toISOString(),
      lastError: String(error.message).slice(0, 200),
    }
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method === 'GET') {
    const data = await Promise.all([telegramStatus(), aivokeyStatus()])
    return res.status(200).json({ data })
  }

  return res.status(501).json({
    error: 'Di Vercel tidak ada penyimpanan kredensial. Ubah TELEGRAM_BOT_TOKEN / AIVOKEY_API_KEY di Environment Variables lalu redeploy — atau jalankan server.js lokal di Termux untuk mode baca-tulis.',
  })
}
