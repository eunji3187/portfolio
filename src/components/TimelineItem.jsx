export default function TimelineItem({ item }) {
  return (
    <li className="timeline-item">
      <p className="timeline-period">{item.period}</p>
      <article className="record-card">
        <p className="record-context">{item.context}</p>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </article>
    </li>
  )
}
