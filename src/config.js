// Satu tempat untuk alamat backend.
// Lokal (npm run dev)  : http://127.0.0.1:3001 (server.js di Termux)
// Vercel (build prod)  : '' → panggilan relatif ke /api/* (serverless function di folder api/)
// Override manual      : isi env VITE_API_BASE (mis. URL tunnel/VPS sendiri)
const explicit = import.meta.env.VITE_API_BASE

export const API_BASE = (
  explicit !== undefined && explicit !== null && explicit !== ''
    ? explicit
    : import.meta.env.PROD
      ? ''
      : 'http://127.0.0.1:3001'
).replace(/\/+$/, '')
