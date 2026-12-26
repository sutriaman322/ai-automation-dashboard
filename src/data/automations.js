import {
  UserPlus,
  Inbox,
  Receipt,
  Newspaper,
  BellRing,
  GitPullRequest,
  TrendingDown,
} from 'lucide-react'

// Seed automations. Names line up with the `automation` field in
// data/runs.js so Overview can join the two without a lookup table.
export const automations = [
  {
    id: 'auto_lead_enrichment',
    name: 'Lead enrichment',
    description:
      'Enrich inbound leads with company data and push them to your CRM.',
    trigger: 'Webhook',
    status: 'active',
    icon: UserPlus,
  },
  {
    id: 'auto_ticket_triage',
    name: 'Inbound ticket triage',
    description:
      'Classify support tickets and route them to the right channel.',
    trigger: 'Webhook',
    status: 'active',
    icon: Inbox,
  },
  {
    id: 'auto_refund_detector',
    name: 'Refund detector',
    description: 'Flag refund requests over $500 and notify finance.',
    trigger: 'Webhook',
    status: 'paused',
    icon: Receipt,
  },
  {
    id: 'auto_daily_digest',
    name: 'Daily digest',
    description:
      'Summarise yesterday’s runs and post the digest to Slack.',
    trigger: 'Schedule',
    status: 'active',
    icon: Newspaper,
  },
  {
    id: 'auto_invoice_reminders',
    name: 'Invoice reminders',
    description: 'Email customers with overdue invoices every Monday.',
    trigger: 'Schedule',
    status: 'active',
    icon: BellRing,
  },
  {
    id: 'auto_pr_review',
    name: 'PR review bot',
    description:
      'Comment on pull requests with a summary of the changed files.',
    trigger: 'Event',
    status: 'active',
    icon: GitPullRequest,
  },
  {
    id: 'auto_churn_scan',
    name: 'Churn signal scan',
    description: 'Score workspaces for churn risk and update the CRM.',
    trigger: 'Schedule',
    status: 'paused',
    icon: TrendingDown,
  },
]
