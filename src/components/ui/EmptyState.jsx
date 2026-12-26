import { CARD } from './styles.js'

export default function EmptyState({ children }) {
  return (
    <div className={`${CARD} p-xl text-center text-body-sm text-body`}>
      {children}
    </div>
  )
}
