import EmptyState from '../../components/EmptyState'

export default function ActivityList({ items, empty }) {
  if (items.length === 0) return <EmptyState title={empty} />

  return (
    <ul className="activity-list">
      {items.map(item => (
        <li key={item.id}>
          <article className="content-card">
            <div className="card-title-row">
              <p className="record-context">{item.period}</p>
              {item.isExample && <span className="example-tag">예시</span>}
            </div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <dl className="detail-facts">
              <div><dt>역할</dt><dd>{item.role}</dd></div>
              <div><dt>결과 또는 배운 점</dt><dd>{item.outcome}</dd></div>
            </dl>
          </article>
        </li>
      ))}
    </ul>
  )
}
