// Satu tempat untuk alamat backend.
// Di lokal: http://127.0.0.1:3001 (server.js).
// Di Vercel: isi env VITE_API_BASE bila backend punya URL publik.
export const API_BASE = (import.meta.env.VITE_API_BASE || 'http://127.0.0.1:3001').replace(/\/+\$/, '')
