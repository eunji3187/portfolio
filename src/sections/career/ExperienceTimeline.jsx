import EmptyState from '../../components/EmptyState'
import TimelineItem from '../../components/TimelineItem'

export default function ExperienceTimeline({ items, empty }) {
  if (items.length === 0) return <EmptyState title={empty} />

  const newestFirst = [...items].sort((first, second) => second.date.localeCompare(first.date))

  return (
    <ol className="timeline">
      {newestFirst.map(item => <TimelineItem key={item.id} item={item} />)}
    </ol>
  )
}
