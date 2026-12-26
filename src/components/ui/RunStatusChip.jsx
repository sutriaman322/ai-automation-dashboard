import { Check, X, Loader } from 'lucide-react'
import StatusChip from './StatusChip.jsx'

const STATUS = {
  success: { label: 'Succeeded', tone: 'success', icon: Check },
  failed: { label: 'Failed', tone: 'danger', icon: X },
  running: { label: 'Running', tone: 'warning', icon: Loader, spin: true },
}

// Shared by the Runs table and the Overview activity list.
export default function RunStatusChip({ status }) {
  const cfg = STATUS[status] ?? STATUS.running
  return (
    <StatusChip tone={cfg.tone} icon={cfg.icon} spin={cfg.spin}>
      {cfg.label}
    </StatusChip>
  )
}
