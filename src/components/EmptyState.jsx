export default function EmptyState({ title, children }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true"><i /><i /><i /></span>
      <h2>{title}</h2>
      {children}
    </div>
  )
}
