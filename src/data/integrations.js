import {
  MessageSquare,
  Github,
  Mail,
  Database,
  CreditCard,
  Sparkles,
  Table2,
  FileText,
  Webhook,
  Send,
} from 'lucide-react'

// `provider` menandai integrasi yang benar-benar tersambung ke backend
// (server.js: PROVIDERS). Kartu tanpa `provider` masih demo — tombolnya
// sengaja dinonaktifkan supaya tidak terlihat seperti koneksi nyata.
export const integrations = [
  {
    id: 'telegram',
    name: 'Telegram Bot',
    description: 'Balas pesan pelanggan dan teruskan ke admin lewat bot.',
    category: 'Messaging',
    provider: 'telegram',
    icon: Send,
  },
  {
    id: 'aivokey',
    name: 'AivoKey (DeepSeek)',
    description: 'Model DeepSeek lewat endpoint OpenAI-compatible AivoKey.',
    category: 'AI',
    provider: 'aivokey',
    icon: Sparkles,
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send messages, alerts, and daily digests to any channel.',
    category: 'Messaging',
    icon: MessageSquare,
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'React to issues, pull requests, and deployment events.',
    category: 'Developer',
    icon: Github,
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    description: 'Read and write rows in any Postgres database.',
    category: 'Data',
    icon: Database,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Trigger automations on payments, refunds, and disputes.',
    category: 'Payments',
    icon: CreditCard,
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Parse inbound email and send replies from a shared inbox.',
    category: 'Messaging',
    icon: Mail,
  },
  {
    id: 'airtable',
    name: 'Airtable',
    description: 'Sync records between Airtable bases and your workflows.',
    category: 'Productivity',
    icon: Table2,
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Read and update Notion pages as part of a run.',
    category: 'Productivity',
    icon: FileText,
  },
  {
    id: 'webhook',
    name: 'Webhook',
    description: 'Send a signed HTTP request to any endpoint.',
    category: 'Developer',
    icon: Webhook,
  },
]

// Bentuk form + label tombol untuk integrasi yang hidup.
export const PROVIDER_FORMS = {
  telegram: {
    fields: [
      {
        key: 'token',
        label: 'Bot token',
        placeholder: '123456:ABC-DEF...',
        type: 'password',
        hint: 'Dari @BotFather. Disimpan di server, tidak pernah dikirim balik ke browser.',
      },
    ],
    title: 'Hubungkan Telegram',
  },
  aivokey: {
    fields: [
      {
        key: 'apiKey',
        label: 'API key',
        placeholder: 'avk-...',
        type: 'password',
        hint: 'Hanya ditampilkan sebagian setelah tersimpan.',
      },
      {
        key: 'baseUrl',
        label: 'Base URL',
        placeholder: 'https://api.aivokey.dev/v1',
        type: 'text',
      },
      {
        key: 'model',
        label: 'Model',
        placeholder: 'deepseek-v4.1-flash',
        type: 'text',
      },
    ],
    title: 'Hubungkan AivoKey',
  },
}
