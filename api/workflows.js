// GET /api/workflows — proxy baca-saja ke n8n publik.
// Env yang dibutuhkan di Vercel: N8N_BASE_URL (mis. tunnel cloudflared), N8N_API_KEY.
const BASE = (process.env.N8N_BASE_URL || '').replace(/\/+$/, '')
const KEY = process.env.N8N_API_KEY || ''

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (!BASE || !KEY) {
    return res.status(503).json({
      error: 'n8n belum dikonfigurasi di Vercel: set N8N_BASE_URL dan N8N_API_KEY di Project Settings → Environment Variables.',
    })
  }

  const query = new URL(req.url, 'http://localhost').search || ''

  try {
    const upstream = await fetch(`${BASE}/api/v1/workflows${query}`, {
      headers: { 'X-N8N-API-KEY': KEY, accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
    })
    const text = await upstream.text()

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: `n8n menolak permintaan (HTTP ${upstream.status}). Cek N8N_API_KEY / N8N_BASE_URL.`,
        upstream: text.slice(0, 300),
      })
    }

    res.status(200).setHeader('Content-Type', 'application/json')
    return res.end(text)
  } catch (error) {
    return res.status(502).json({
      error: `Tidak bisa menjangkau n8n: ${error.message}. Tunnel cloudflared kemungkinan sudah berganti URL.`,
    })
  }
}
